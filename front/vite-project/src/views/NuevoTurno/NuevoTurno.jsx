import { Formik, Form, Field, ErrorMessage } from 'formik';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import styles from './NuevoTurno.module.css';
import { useContext } from 'react';
import { UsersContext } from '../../Context/UsersContext.jsx';
import { ValidateAppointments } from '../../utils/ValidateAppointments.js'
import { generateTimeSlots, getTodayString } from '../../utils/DateHelpers.js';

function NuevoTurno() {
  const navigate = useNavigate();
  const { user, createAppointment } = useContext(UsersContext);
 
  const today = getTodayString();
  const timeSlots = generateTimeSlots();
  const initialValues = { date: '', time: '', specialty: '', description: '' };

  const handleSubmit = async (values) => {
    try {
      const appointmentData = {
        date: values.date,
        time: values.time,
        description: values.description || values.specialty,
        userId: user.id,
        status: 'active'
      };

      await createAppointment(appointmentData);
      
      await Swal.fire({
        icon: 'success',
        title: 'Turno Confirmado',
        text: `Cita de ${values.specialty} agendada con éxito.`,
        confirmButtonColor: '#00b4d8'
      });
      navigate('/mis-turnos');
    } catch (error) {
      Swal.fire('Error', error.response?.data?.message || 'Error al conectar con el servidor', 'error');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Agendar Nueva Cita</h2>
        <Formik 
          initialValues={initialValues} 
          validate={ValidateAppointments} 
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className={styles.form}>
              
              <div className={styles.inputGroup}>
                <label>Fecha de Atención</label>
                <Field 
                  name="date" 
                  type="date" 
                  min={today} 
                  className={errors.date && touched.date ? styles.inputError : ''} 
                />
                <ErrorMessage name="date" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Horario Disponible (8hs a 18hs)</label>
                <Field name="time" as="select">
                  <option value="">Selecciona un horario</option>
                  {generateTimeSlots().map(slot => (
                    <option key={slot} value={slot}>{slot} hs</option>
                  ))}
                </Field>
                <ErrorMessage name="time" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.inputGroup}>
                <label>Especialidad</label>
                <Field name="specialty" as="select">
                  <option value="">Selecciona Especialidad</option>
                  <option value="Cardiología">Cardiología</option>
                  <option value="Pediatría">Pediatría</option>
                  <option value="Guardía 24hs">Guardía 24hs</option>
                  <option value="Traumatología">Traumatología</option>
                  <option value="Ginecología">Ginecología</option>
                  <option value="Diagnóstico">Diagnóstico</option>
                  <option value="Oftamología">Oftamología</option>
                  <option value="Nutrición">Nutrición</option>
                  <option value="Dermatología">Dermatología</option>
                </Field>
                <ErrorMessage name="specialty" component="div" className={styles.errorMsg} />
              </div>

              <div className={styles.buttons}>
                <button type="submit" className={styles.btnConfirm}>Confirmar Turno</button>
                <button type="button" onClick={() => navigate('/mis-turnos')} className={styles.btnCancel}>Volver</button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
export default NuevoTurno;