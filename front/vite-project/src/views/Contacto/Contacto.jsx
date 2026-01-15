import { useState } from 'react';
import styles from './Contacto.module.css';
import Swal from 'sweetalert2';

const Contacto = () => {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });
  const [touched, setTouched] = useState({}); // Para saber qué campo ya visitó el usuario

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  // Objeto de errores calculado en tiempo real
  const errors = {
    nombre: formData.nombre.trim().length < 3 ? 'El nombre debe tener al menos 3 caracteres.' : '',
    email: !emailRegex.test(formData.email) ? 'Ingrese un correo electrónico válido.' : '',
    mensaje: formData.mensaje.trim().length < 10 ? 'El mensaje debe tener al menos 10 caracteres.' : ''
  };

  const isFormValid = !errors.nombre && !errors.email && !errors.mensaje;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    Swal.fire({
      title: '¡Mensaje Enviado!',
      text: `Gracias ${formData.nombre}, nos contactaremos pronto.`,
      icon: 'success',
      confirmButtonColor: '#00a896', // Color teal institucional
      confirmButtonText: 'Aceptar', // Color verde/teal del Sanatorio
      background: '#f8f9fa',
      customClass: {
        title: styles.swalTitle,
        confirmButton: styles.swalButton
      }
    });

    setFormData({ nombre: '', email: '', mensaje: '' });
     setTouched({});
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Contacto Sanatorio</h2>
        <p className={styles.subtitle}>Por favor, complete todos los campos para enviar su consulta.</p>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.group}>
            <label>Nombre Completo</label>
            <input 
              type="text" 
              name="nombre" 
              placeholder="Mínimo 3 caracteres"
              value={formData.nombre}
              onChange={handleChange} 
              onBlur={handleBlur}
            />
            {touched.nombre && errors.nombre && <span className={styles.errorText}>{errors.nombre}</span>}

          </div>

          <div className={styles.group}>
            <label>Correo Electrónico</label>
            <input 
              type="email" 
              name="email" 
              className={touched.email && errors.email ? styles.errorInput : ''}
              placeholder="ejemplo@correo.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            /> 
            {touched.email && errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          <div className={styles.group}>
            <label>Mensaje o Consulta</label>
            <textarea 
              name="mensaje" 
              className={touched.mensaje && errors.mensaje ? styles.errorInput : ''}
              value={formData.mensaje}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.mensaje && errors.mensaje && <span className={styles.errorText}>{errors.mensaje}</span>}
          </div>

          <button 
            type="submit" 
            className={isFormValid ? styles.button : styles.buttonDisabled}
            disabled={!isFormValid}
          >
            {isFormValid ? 'Enviar Consulta' : 'Complete los campos'}
          </button>
     </form>
      </div>
    </div>
  );
};

export default Contacto;