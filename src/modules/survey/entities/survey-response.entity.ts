import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity("survey_responses")
export class SurveyResponse {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // هر کاربر فقط یک بار می‌تواند پاسخ بدهد
  @Column({ type: "uuid", unique: true })
  userId: string;

  @OneToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  // { [questionId]: optionValue }
  @Column({ type: "jsonb" })
  answers: Record<string, string>;

  @Column({ type: "varchar", length: 500, nullable: true })
  comment: string | null;

  @Column({ type: "int", default: 1 })
  version: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
