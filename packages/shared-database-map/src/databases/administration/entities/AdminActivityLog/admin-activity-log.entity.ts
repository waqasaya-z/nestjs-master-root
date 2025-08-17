import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from "typeorm";
import { AdminUser } from "../AdminUser/admin-user.entity";
import { AdminAction } from "../../enums/admin.enums";

@Entity({ schema: 'administration', name: 'activity_logs' })
export class AdminActivityLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => AdminUser)
  @JoinColumn({ name: "admin_id" })
  adminId: AdminUser;

  @Column({
    type: "enum",
    enum: AdminAction
  })
  action: AdminAction;

  @Column({ name: "target_entity", nullable: true })
  targetEntity: string;

  @Column({ name: "target_entity_id", nullable: true })
  targetEntityId: number;

  @Column("text", { nullable: true })
  details: string;

  @CreateDateColumn()
  timestamp: Date;
}
