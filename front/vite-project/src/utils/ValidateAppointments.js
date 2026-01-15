export const ValidateAppointments = (values) => {
  const errors = {};

  if (!values.date) {
    errors.date = 'La fecha es obligatoria';
  } else {
    const [year, month, day] = values.date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Validación de fecha pasada
    if (dateObj < today) {
      errors.date = '❌ No se pueden realizar pedidos para fechas pasadas';
    }

    // Validación de fines de semana (0 = Domingo, 6 = Sábado)
    const dayOfWeek = dateObj.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      errors.date = '❌ El sanatorio no atiende sábados ni domingos';
    }
  }

  if (!values.time) errors.time = 'Selecciona un horario';
  if (!values.specialty) errors.specialty = 'Selecciona una especialidad';

  return errors;
};