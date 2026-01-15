import { EntityManager } from "typeorm";
import { CredentialModel } from "../config/data-source"; // ✅ Importamos el repositorio
import { Credential } from "../entities/Credential.entity";
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 8;
// ❌ Ya no necesitamos esta línea: const credentialRepository = AppDataSource.getRepository(Credential);

// ✅ Usamos CredentialModel directamente en la función auxiliar
const checkUserExist = async (username: string): Promise<void> => {
    const credentialsFound: Credential | null = await CredentialModel.findOne({
        where: { username }
    });
    if (credentialsFound) {
        throw new Error(`El username ${username} ya existe, intente con uno nuevo`);
    }
};

export const getCredentialService = async (entityManager: EntityManager, username: string, password: string): Promise<Credential> => {
    
    await checkUserExist(username); 
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    
    const newCredential: Credential = entityManager.create(Credential, { // ✅ Usamos CredentialModel
        username,
        password: hashedPassword 
    });
    
    return await entityManager.save(newCredential); // ✅ Usamos CredentialModel
};

export const checkCredentials = async (username: string, password: string): Promise<Credential> => {
    
    const credentialsFound = await CredentialModel.findOne({ // ✅ Usamos CredentialModel
        where: { username }
    });

    if (!credentialsFound) throw new Error("Credenciales incorrectas");

    const isMatch = await bcrypt.compare(password, credentialsFound.password);
    
    if (!isMatch) throw new Error("Credenciales incorrectas");

    return credentialsFound;
};