// src/entities/Appointment.entity.ts

import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User.entity";
// 💡 Importamos el Enum que ya definiste en tu carpeta interfaces
import { Status } from "../interfaces/Appointments.interface"; 

@Entity({ name: "appointments" })
export class Appointment {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "date", nullable: false })
    date: Date; 
    
    @Column({ type: "varchar", length: 10, nullable: false })
    time: string;

    @Column({ type: "varchar", length: 100, nullable: false })
    description: string;

    // ✅ Usamos el Enum 'Status' que nos proporcionaste
    @Column({ 
        type: "enum",
        nullable: false,
        enum: Status,
        default: Status.active 
    })
    status: Status;

    // 🔑 RELACIÓN: Muchas Citas a Un Usuario (Many-to-One)
    @ManyToOne(() => User, (user) => user.appointments, {nullable: false }) 
    @JoinColumn({ name: 'userId' })
    user: User;

    // Columna para guardar la FK (Foreign Key)
    //@Column({ type: "integer" })
    //userId: number; 

    @CreateDateColumn()
    createAt?: Date;

    @UpdateDateColumn()
    updateAt?: Date;
}