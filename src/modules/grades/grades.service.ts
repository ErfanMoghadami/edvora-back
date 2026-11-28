import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Grade } from "./entities/grade.entity";
import { Student } from "../students/entities/student.entity";
import { CreateGradeDto } from "./dto/create-grade.dto";
import { UpdateGradeDto } from "./dto/update-grade.dto";

@Injectable()
export class GradesService {
  constructor(
    @InjectRepository(Grade)
    private readonly gradesRepo: Repository<Grade>,
    @InjectRepository(Student)
    private readonly studentsRepo: Repository<Student>,
  ) {}

  findAll(userId: string): Promise<Grade[]> {
    return this.gradesRepo.find({
      where: { userId },
      order: { date: "DESC", createdAt: "DESC" },
    });
  }

  findByStudent(userId: string, studentId: string): Promise<Grade[]> {
    return this.gradesRepo.find({
      where: { userId, studentId },
      order: { date: "DESC", createdAt: "DESC" },
    });
  }

  async findById(userId: string, id: string): Promise<Grade> {
    const grade = await this.gradesRepo.findOne({ where: { id, userId } });
    if (!grade) throw new NotFoundException("نمره یافت نشد");
    return grade;
  }

  async create(userId: string, dto: CreateGradeDto): Promise<Grade> {
    const student = await this.studentsRepo.findOne({
      where: { id: dto.studentId, userId },
    });
    if (!student) throw new NotFoundException("شاگرد یافت نشد");

    this.assertScoreWithinMax(dto.score, dto.maxScore);

    const grade = this.gradesRepo.create({
      userId,
      studentId: dto.studentId,
      title: dto.title.trim(),
      score: dto.score,
      maxScore: dto.maxScore,
      date: dto.date,
      note: dto.note ?? null,
    });

    return this.gradesRepo.save(grade);
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateGradeDto,
  ): Promise<Grade> {
    const grade = await this.findById(userId, id);

    if (dto.title !== undefined) grade.title = dto.title.trim();
    if (dto.score !== undefined) grade.score = dto.score;
    if (dto.maxScore !== undefined) grade.maxScore = dto.maxScore;
    if (dto.date !== undefined) grade.date = dto.date;
    if (dto.note !== undefined) grade.note = dto.note ?? null;

    // مقادیر numeric از دیتابیس string هستند؛ قبل از مقایسه Number می‌کنیم
    this.assertScoreWithinMax(Number(grade.score), Number(grade.maxScore));

    return this.gradesRepo.save(grade);
  }

  async remove(userId: string, id: string): Promise<void> {
    const grade = await this.findById(userId, id);
    await this.gradesRepo.remove(grade);
  }

  private assertScoreWithinMax(score: number, maxScore: number) {
    if (score > maxScore) {
      throw new BadRequestException(
        "نمره نمی‌تواند از حداکثر نمره بیشتر باشد",
      );
    }
  }
}
