export interface userRegisterDTO {
    name: string, 
    email: string,
    birthdate: Date, 
    nDni: number,
    username: string,
    password: string
}

export interface userLoginDTO {
    username: string,
    password: string
}

export interface getUsersDTO {
    name: string
    email: string
}