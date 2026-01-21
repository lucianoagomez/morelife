import { AppointmentModel } from "../repositories/Appointments.repository"; 
import { ScheduleAppDTO } from "../DTO/appointmentsDTO";
import { Status } from "../interfaces/Appointments.interface";
import { Appointment } from "../entities/Appointment.entity";
import { getUserByIdService } from "./Users.services";
import { parseISO } from "date-fns";


// ❌ Eliminamos arrays en memoria y contadores de ID.

// 1. Obtener todas las citas (Find All)
export const getAppService = async (): Promise<Appointment[]> => {
   const appointmentsFound = await AppointmentModel.find()
   if(appointmentsFound.length === 0)throw new Error('No hay citas registradas en el sistema')
    return appointmentsFound
}; 

// 2. Obtener cita por ID (Find One)
export const getAppByIdService = async (id: number): Promise<Appointment> => {
    const appFound = await AppointmentModel.findOne({
        where: { id },
    });

    if (!appFound) {
        throw new Error(`La cita con id ${id} no fue encontrada`);
    }
    return appFound;
};

// 2.1 Obtener citas por usuario (Find by UserId)
export const getAppByUserIdService = async (userId: number): Promise<Appointment[]> => {
    const appointmentsFound = await AppointmentModel.find({
        where: { user: { id: userId } },
        relations: ['user']
    });

    if (appointmentsFound.length === 0) {
        return []; // Retorna array vacío si no hay citas
    }
    return appointmentsFound;
};

// 3. Agendar una cita (Create)
export const scheduleAppService = async (appData: ScheduleAppDTO): Promise<Appointment> => {

    // 1. Verificar si el usuario existe (debe usar AWAIT porque el servicio de usuario es ASÍNCRONO)
    await getUserByIdService(appData.userId);

     const fullDate = parseISO(`${appData.date}T${appData.time}`);

    // C. EJECUTAR VALIDACIONES DESDE EL REPOSITORIO
    AppointmentModel.validatePastDate(fullDate);
    AppointmentModel.validateWeekend(fullDate);
    AppointmentModel.validateTime(fullDate);
    await AppointmentModel.validateExisting(appData.userId, fullDate, appData.time);

    // 2. Crear la instancia de la entidad
    const newApp = AppointmentModel.create({
        date: appData.date,
        time: appData.time,
        description: appData.description,
        status: Status.active,
        user: { id: appData.userId }
    });
    
    return await AppointmentModel.save(newApp);
};

// 4. Cancelar una cita (Update)
export const cancelAppService = async (id: number): Promise<Appointment> => {
    
    // 1. Buscar la cita por ID
    const appFound = await AppointmentModel.findOneBy({ id });
    
    if (!appFound) {
        throw new Error(`La cita con id ${id} no fue encontrada`);
    }
    
    // 2. Verificar estado actual
    if (appFound.status === Status.cancelled) {
        throw new Error(`La cita con id ${id} ya estaba cancelada.`);
    }
    
    // 3. Modificar y guardar en la base de datos
    appFound.status = Status.cancelled;
    return await AppointmentModel.save(appFound);
};


