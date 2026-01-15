import { EntityManager } from "typeorm";
import { AppDataSource, UserModel } from "../config/data-source"; // ✅ Importamos el repositorio
import { userRegisterDTO } from "../DTO/usersDTO";
import { User } from "../entities/User.entity";
import { getCredentialService, checkCredentials } from "./Credentials.service";

// ❌ Ya no necesitamos esta línea: const userRepository = AppDataSource.getRepository(User);


export const getUserService = async (): Promise<User[]> => { 
    return await UserModel.find({ // ✅ Usamos UserModel
        relations: { credentials: true }
    });
};

export const getUserByIdService = async (id: number): Promise<User> => {
    const userFound = await UserModel.findOne({ // ✅ Usamos UserModel
        where: { id },
        relations: ["appointments"]
    });

    if (!userFound) throw new Error(`El usuario con id ${id} no fue encontrado`);
    return userFound;
};

export const registerUserService = async (user: userRegisterDTO): Promise<User> => {

    const result = await AppDataSource.transaction( async (entityManager) =>{
        const credential = await getCredentialService(entityManager, user.username, user.password);
        const newUser: User = entityManager.create(User, { // ✅ Usamos UserModel
            name: user.name,
            email: user.email,
            birthdate: user.birthdate, 
            ndni: user.nDni,
            credentials: credential
        });
    
        return await entityManager.save(newUser); // ✅ Usamos UserModel

    });
    return result
};


export const loginUserService = async (username: string, password: string) => {
    const credential = await checkCredentials(username, password);

    // Buscar el usuario que tiene asociada esa credencial
    const userFound = await UserModel.findOne({ // ✅ Usamos UserModel
   where: { 
            credentials: { id: credential.id } // Usamos .id en minúscula
        }
    });

    if (!userFound) throw new Error("No se encontró un usuario asociado a estas credenciales");

    return {
        login: true,
        user: userFound
    };
};