import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/Appointment.entity";
import { getDay, getHours, getMinutes, startOfDay } from "date-fns";

export const AppointmentModel = AppDataSource.getRepository(Appointment).extend({
    
    // 1. Validar que no sea fin de semana
     validatePastDate(date: Date): void {
        const today = startOfDay(new Date()); // Obtenemos las 00:00 de hoy
        
        if (date < today) {
            throw new Error("No se pueden agendar citas en fechas pasadas");
        }
    },

    validateWeekend(date: Date): void {
        const day = getDay(date);
        if (day === 0 || day === 6) {
            throw new Error("No se pueden solicitar turnos los fines de semana (Sábados o Domingos)");
        }
    },

    // 2. Validar horario (08:00 a 18:00) e intervalos de 30 min
    validateTime(date: Date): void {
        const hour = getHours(date);
        const minutes = getMinutes(date);

        if (hour < 8 || hour >= 18) {
            throw new Error("El horario permitido es entre las 08:00 y las 18:00hs");
        }

        if (minutes !== 0 && minutes !== 30) {
            throw new Error("Solo se permiten turnos en intervalos de 30 minutos (ej: 08:00 o 08:30)");
        }
    },


    // 3. Validar si ya tiene un turno activo ese mismo día y hora
  async validateExisting(userId: number, date: Date, time: string): Promise<void> {
    const existing = await this.findOne({
        where: {
            user: { id: userId },
            time: time,
            date: date, 
        }
    });

    if (existing) {
        throw new Error(`Ya tienes un turno activo programado para ese día a las ${time}hs`);
    }
}
});








