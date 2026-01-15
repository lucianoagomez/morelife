import { Request, Response, Router } from "express";
import { cancelAppointmentController, getAppointmentByIdController, getAppointmentsController, scheduleAppointmentController, getAppointmentsByUserController } from "../controllers/appointmentsControllers";
import { ScheduleAppDTO } from "../DTO/appointmentsDTO";

const appointmentsRouter: Router = Router()


appointmentsRouter.get("/", (req: Request, res: Response) => getAppointmentsController(req, res))
appointmentsRouter.get("/user/:userId", (req: Request<{ userId: string }>, res: Response) => getAppointmentsByUserController(req, res))
appointmentsRouter.get("/:id", (req: Request<{ id: string }>, res: Response) => getAppointmentByIdController(req, res))
appointmentsRouter.post("/schedule", (req: Request<unknown, unknown, ScheduleAppDTO>, res: Response) => scheduleAppointmentController(req, res))
appointmentsRouter.put("/cancel/:id", (req: Request<{ id: string }>, res: Response) => cancelAppointmentController(req, res))

export default appointmentsRouter



