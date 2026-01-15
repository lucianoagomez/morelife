import { Request, Response } from "express"
import { ScheduleAppDTO } from "../DTO/appointmentsDTO"
import { cancelAppService, getAppByIdService, getAppService, scheduleAppService, getAppByUserIdService } from "../services/Appointments.service"

// 1. Obtener todas las citas
export const getAppointmentsController = async (req: Request, res: Response) => { // ✅ Hacemos la función ASÍNCRONA
    try {
        const appointments = await getAppService(); // ✅ Usamos AWAIT para esperar la respuesta de la DB
        res.status(200).json({
            data: appointments,
            msg: "Obtener el listado de todos los turnos de todos los usuarios."
        })
    } catch (error) {
         // 500 es el código estándar para errores de servidor inesperados (DB, etc.)
        res.status(404).json({ 
            msg: error instanceof Error ? error.message : "Error interno del servidor",    
        })
    }
}

// 2. Obtener cita por ID
export const getAppointmentByIdController = async (req: Request<{ id: string }>, res: Response) => { // ✅ Hacemos la función ASÍNCRONA
    try { 
        const id = +req.params.id;
        const appointment = await getAppByIdService(id); // ✅ Usamos AWAIT
        
        res.status(200).json({
            data: appointment,
            msg: "Obtener el detalle de un turno específico."
        })
    } catch (error) {
        // 404 es más apropiado si la cita no fue encontrada por su ID
        const status = error instanceof Error && error.message.includes("no fue encontrada") ? 404 : 400;
        res.status(status).json( {
            msg: error instanceof Error ? error.message : "Error desconocido",     
        })
    } 
}

// 2.1 Obtener citas por usuario (userId)
export const getAppointmentsByUserController = async (req: Request<{ userId: string }>, res: Response) => {
    try {
        const userId = +req.params.userId;
        const appointments = await getAppByUserIdService(userId);
        
        res.status(200).json({
            data: appointments,
            msg: "Obtener el listado de turnos del usuario."
        })
    } catch (error) {
        res.status(400).json( {
            msg: error instanceof Error ? error.message : "Error desconocido",     
        })
    }
}
         
// 3. Agendar una cita (Create)
export const scheduleAppointmentController = async (req: Request<unknown, unknown, ScheduleAppDTO>, res: Response) => { // ✅ Hacemos la función ASÍNCRONA
    try { 
        const newAppointment = await scheduleAppService(req.body); // ✅ Usamos AWAIT
        
        res.status(201).json({ // ✅ Cambiamos a 201 Created para indicar éxito en la creación
            data: newAppointment,
            msg: "Agendar un nuevo turno."
        })
        
    } catch (error) {
        // 400 es adecuado para errores de datos (usuario no existe, datos incorrectos)
        res.status(400).json( {
            msg: error instanceof Error ? error.message : "Error desconocido",     
        })
    } 
}

// 4. Cancelar una cita (Update)
export const cancelAppointmentController = async (req: Request<{ id: string }>, res: Response) => { // ✅ Hacemos la función ASÍNCRONA
    try {
        const cancelledAppointment = await cancelAppService(+req.params.id); // ✅ Usamos AWAIT
        
        res.status(200).json({
            data: cancelledAppointment,
            msg: "Estatus de turno cambiado a ¨cancelled¨."
        })
    } catch (error) {
         // Usamos 404 si la cita no existe o 400 si ya estaba cancelada.
        const status = error instanceof Error && error.message.includes("no fue encontrada") ? 404 : 400;
        res.status(status).json( {
            msg: error instanceof Error ? error.message : "Error desconocido",      
        })
    }
}


