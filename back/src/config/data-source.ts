import { DataSource } from "typeorm";
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_SYNC, DB_USERNAME } from "./envs";
import { User } from "../entities/User.entity";
import { Credential } from "../entities/Credential.entity";
import { Appointment } from "../entities/Appointment.entity";

export const AppDataSource = new DataSource({
type: "postgres",
host: DB_HOST,
port: DB_PORT,
username: DB_USERNAME,
password: DB_PASSWORD,
database: DB_NAME,
synchronize: DB_SYNC,
dropSchema: DB_SYNC,
logging: ["error"],
entities: [User, Credential, Appointment], 
})

export const UserModel = AppDataSource.getRepository(User)
export const CredentialModel = AppDataSource.getRepository(Credential)


