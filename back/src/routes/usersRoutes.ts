import { request, Request, Response, Router } from "express";
import { getUserByIdController, getUsersController, loginUserController, registerUserController } from "../controllers/usersContollers";
import { userLoginDTO, userRegisterDTO } from "../DTO/usersDTO";

const usersRouter: Router = Router()

usersRouter.get("/", (req: Request, res: Response) => getUsersController (req, res))
usersRouter.get("/:id", (req: Request<{ id: string}>, res: Response) => getUserByIdController (req, res))
usersRouter.post("/register", (req: Request<unknown, unknown, userRegisterDTO>, res: Response) => registerUserController(req, res))
usersRouter.post("/login", (req: Request<unknown, unknown,userLoginDTO>, res: Response) => loginUserController(req, res)) 
export default usersRouter


