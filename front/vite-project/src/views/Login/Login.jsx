import { Formik, Form, Field, ErrorMessage } from 'formik';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import { useState } from 'react'; 
import { useContext } from 'react';
import { UsersContext } from '../../Context/UsersContext.jsx';



function Login() {
  const { loginUser } = useContext(UsersContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const initialValues = { username: '', password: '' };

  const validate = (values) => {
    const errors = {};
    if (!values.username) errors.username = 'El usuario es requerido';
    if (!values.password) errors.password = 'La contraseña es requerida';
    return errors;
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try { 
       const response = await loginUser(values);
      
      Swal.fire({
        icon: 'success',
        title: '¡Bienvenido!',
        text: `Hola ${response.data.user.name}, ingreso exitoso.`,
        confirmButtonColor: '#00b4d8'
      });
      navigate('/mis-turnos'); 
    
    }
      
     catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error de acceso',
        text: error.response?.data?.message || 'Usuario o contraseña incorrectos',
        confirmButtonColor: '#e63946'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <h2>Iniciar Sesión</h2>
        <p>Ingresa tus credenciales para gestionar tus turnos.</p>

        <Formik initialValues={initialValues} validate={validate} onSubmit={handleSubmit}>
          {({ isSubmitting, errors, touched }) => (
            <Form className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Nombre de Usuario</label>
                <Field name="username" type="text" className={errors.username && touched.username ? styles.inputError : ''} />
                <ErrorMessage name="username" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Contraseña</label>
                <div className={styles.passwordWrapper}>
                <Field 
                    name="password" 
                    type={showPassword ? "text" : "password"} // 4. Cambia dinámicamente
                    className={errors.password && touched.password ? styles.inputError : ''} 
                  />
                  <button 
                    type="button" 
                    className={styles.eyeButton} 
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "OCULTAR" : "MOSTRAR"}
                  </button>
                </div>
                <ErrorMessage name="password" component="div" className={styles.errorMsg} />
              </div>

              <button type="submit" disabled={isSubmitting} className={styles.btnSubmit}>
                {isSubmitting ? 'Ingresando...' : 'Entrar'}
              </button>
            </Form>
          )}
        </Formik>
        <div className={styles.registerLink}>
          ¿No tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
        </div>
        <br />
        <div className={styles.forgotPassword}>
        <a href="#" onClick={(e) => {
         e.preventDefault();
          Swal.fire({
         title: 'Restablecer Contraseña',
        text: 'Por favor, contacte a soporte técnico o diríjase a la administración del sanatorio para restablecer su clave.',
        icon: 'info',
        confirmButtonColor: '#00b4d8'
      });
      }}>¿Olvidó su contraseña?</a>
        </div>
      </div>
    </div>
  );
}

export default Login;