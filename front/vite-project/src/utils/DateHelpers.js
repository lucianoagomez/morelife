/**
 * Genera un arreglo de horarios desde las 08:00 hasta las 18:00 cada 30 min.
 */
export const generateTimeSlots = () => {
  const slots = [];
  for (let h = 8; h <= 18; h++) {
    const hour = h < 10 ? `0${h}` : h;
    slots.push(`${hour}:00`);
    if (h < 18) {
      slots.push(`${hour}:30`);
    }
  }
  return slots;
};

/**
 * Retorna la fecha de hoy en formato YYYY-MM-DD para el atributo 'min' de los inputs.
 */
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};