import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { AdminRole, AdminStatus } from "../../enums/admin.enums";

@Entity()
export class AdminUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: true, unique: true })
  password: string;

  @Column({
    type: "enum",
    enum: AdminRole
  })
  role: string;

  @Column({
    type: "enum",
    enum: AdminStatus
  })
  status: string;
}
