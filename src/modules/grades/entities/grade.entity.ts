import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";
import { Student } from "../../students/entities/student.entity";

@Entity("grades")
@Index(["userId"])
@Index(["studentId"])
export class Grade {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  userId: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @Column({ type: "uuid" })
  studentId: string;

  @ManyToOne(() => Student, { onDelete: "CASCADE" })
  @JoinColumn({ name: "studentId" })
  student: Student;

  @Column({ type: "varchar", length: 100 })
  title: string;

  // numeric در pg به‌صورت string برمی‌گردد؛ فرانت با Number() نرمال می‌کند
  @Column({ type: "numeric", precision: 6, scale: 2 })
  score: number;

  @Column({ type: "numeric", precision: 6, scale: 2 })
  maxScore: number;

  @Column({ type: "date" })
  date: string;

  @Column({ type: "text", nullable: true })
  note: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
