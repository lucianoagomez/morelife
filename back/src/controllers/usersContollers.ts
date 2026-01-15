import { Request, Response } from "express"
import { userLoginDTO, userRegisterDTO } from "../DTO/usersDTO"
import { getUserByIdService, getUserService, registerUserService, loginUserService } from "../services/Users.services"
import { PostgresError } from "../interfaces/Error.interface"

export const getUsersController = async (req: Request, res: Response) => {
    
    res.status(200).json({
        data: await getUserService(),
        msg: "obtener el listado de los usuarios"
    })
}

export const getUserByIdController = async(req: Request<{ id: string}>, res: Response) => {
    try {
    res.status(200).json(await getUserByIdService(+req.params.id),)
} catch (error) {
    res.status(404).json({
msg: error instanceof Error ? error.message : 'Error Desconocido'
})
}
}


export const registerUserController = async (req: Request<unknown, unknown, userRegisterDTO>, res: Response) => {
    try {await registerUserService(req.body)
    res.status(201).json({
        msg: "registro de nuevo usuario exitoso"
        }) 
    } catch (error) {
        const err = error as PostgresError
    
        res.status(400).json({
            msg: err.code ? err.detail  : err instanceof Error ? err.message : 'error desconocido'
        }) 
    }
    }

export const loginUserController = async (req: Request<unknown, unknown, userLoginDTO>, res: Response) => {
    try {
        const authData = await loginUserService(req.body.username, req.body.password);
        res.status(200).json(authData);

    } catch (error) {
         res.status(401).json({ // 401 Unauthorized es el código estándar para fallos de autenticación
            msg: error instanceof Error ? error.message : 'Error de Autenticación'
        })  
    }
}
