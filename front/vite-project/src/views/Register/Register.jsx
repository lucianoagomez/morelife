import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ValidateRegister } from '../../utils/ValidateRegister.js';
import Swal from 'sweetalert2';
import styles from './Register.module.css';
import { useContext } from 'react'; 
import { UsersContext } from '../../Context/UsersContext.jsx';

function Register() {
  const { registerUser } = useContext(UsersContext); // Traer la función
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  

  // 1. Valores iniciales
  const initialValues = {
    name: '',
    email: '',
    birthdate: '',
    nDni: '',
    username: '',
    password: '',
    confirmPassword: ''
  };

  // 3. Función de envío (Submit)
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await registerUser(values);

      // Alerta Éxito y redirección al login
      await Swal.fire({
        icon: 'success',
        title: '¡Registro Exitoso!',
        text: 'Usuario registrado correctamente.',
        confirmButtonColor: '#00b4d8'
      });

      resetForm();
      navigate('/login');

    } catch (error) {
      // Alerta Error
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.msg || 'Error al registrar el usuario',
        confirmButtonColor: '#d33'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.registerContainer}>
      <div className={styles.registerCard}>
        <h2>Crear Cuenta</h2>
        <p>Completa el formulario para registrarte en Morelife</p>

        <Formik
          initialValues={initialValues}
          validate={ValidateRegister} 
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className={styles.form}>
              
              <div className={styles.inputGroup}>
                <label>Nombre y Apellido</label>
                <Field 
                  type="text" 
                  name="name" 
                  className={errors.name && touched.name ? styles.inputError : ''} 
                />
                <ErrorMessage name="name" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Correo Electrónico</label>
                <Field 
                  type="email" 
                  name="email" 
                  className={errors.email && touched.email ? styles.inputError : ''} 
                />
                <ErrorMessage name="email" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Fecha de Nacimiento</label>
                <Field 
                  type="date" 
                  name="birthdate" 
                  className={errors.birthdate && touched.birthdate ? styles.inputError : ''} 
                />
                <ErrorMessage name="birthdate" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>DNI</label>
                <Field 
                  type="text" 
                  name="nDni" 
                  placeholder="Ej: 30256894"
                  maxLength="8"           // Evita que escriban más de 8 caracteres
                  inputMode="numeric"     // En celulares abre el teclado numérico
                  className={errors.nDni && touched.nDni ? styles.inputError : ''} 
                />
                <ErrorMessage name="nDni" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Nombre de Usuario</label>
                <Field 
                  type="text" 
                  name="username" 
                  className={errors.username && touched.username ? styles.inputError : ''} 
                />
                <ErrorMessage name="username" component="div" className={styles.errorMsg} />
              </div>
            
              <div className={styles.inputGroup}>
                <label>Contraseña</label>
                <div className={styles.passwordWrapper}>
                  <Field 
                    type={showPassword ? 'text' : 'password'} 
                    name="password" 
                    placeholder="Min 8 car, Mayús, Minús, Num, Especial"
                    className={`${errors.password && touched.password ? styles.inputError : ''} ${styles.passwordInput}`} 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className={styles.eyeButton}
                  >
                    {showPassword ? 'Ocultar' : 'Mostrar'}
                  </button>
                </div>
                <ErrorMessage name="password" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Confirmar Contraseña</label>
                <div className={styles.passwordWrapper}>
                  <Field 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    name="confirmPassword" 
                    className={`${errors.confirmPassword && touched.confirmPassword ? styles.inputError : ''} ${styles.passwordInput}`} 
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(prev => !prev)}
                    aria-label={showConfirmPassword ? 'Ocultar confirmar contraseña' : 'Mostrar confirmar contraseña'}
                    className={styles.eyeButton}
                  >
                    {showConfirmPassword ? 'Ocultar' : 'Mostrar'}
                  </button>
                </div>
                <ErrorMessage name="confirmPassword" component="div" className={styles.errorMsg} />
              </div>

              <button type="submit" disabled={isSubmitting} className={styles.btnSubmit}>
                {isSubmitting ? 'Registrando...' : 'Registrarse'}
              </button>
            </Form>
          )}
        </Formik>
        <div className={styles.loginLink}>
            <br />
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;