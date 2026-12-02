import { BadRequestException, ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { SurveyResponse } from "./entities/survey-response.entity";
import { SubmitSurveyDto } from "./dto/submit-survey.dto";
import { SURVEY_QUESTIONS, SURVEY_VERSION } from "./survey.questions";

@Injectable()
export class SurveyService {
  constructor(
    @InjectRepository(SurveyResponse)
    private readonly repo: Repository<SurveyResponse>,
  ) {}

  async getForUser(userId: string) {
    const response = await this.repo.findOne({ where: { userId } });
    return {
      version: SURVEY_VERSION,
      questions: SURVEY_QUESTIONS,
      response: response
        ? {
            answers: response.answers,
            comment: response.comment,
            updatedAt: response.updatedAt,
          }
        : null,
    };
  }

  async submit(userId: string, dto: SubmitSurveyDto) {
    const answers: Record<string, string> = {};

    for (const q of SURVEY_QUESTIONS) {
      const value = dto.answers[q.id];
      if (typeof value !== "string") {
        throw new BadRequestException("لطفاً به همه‌ی سوال‌ها پاسخ بدهید");
      }
      if (!q.options.some((o) => o.value === value)) {
        throw new BadRequestException("پاسخ نامعتبر است");
      }
      answers[q.id] = value;
    }

    const existing = await this.repo.findOne({ where: { userId } });
    if (existing) {
      throw new ConflictException("شما قبلاً در نظرسنجی شرکت کرده‌اید");
    }

    await this.repo.save(
      this.repo.create({
        userId,
        answers,
        comment: dto.comment?.trim() || null,
        version: SURVEY_VERSION,
      }),
    );

    return { message: "ممنون از نظرتان 🙏" };
  }

  /** نتایج تجمیعی برای ادمین */
  async getResults() {
    const rows = await this.repo.find({
      relations: { user: true },
      order: { updatedAt: "DESC" },
    });
    const total = rows.length;

    const questions = SURVEY_QUESTIONS.map((q) => ({
      id: q.id,
      text: q.text,
      options: q.options.map((o) => {
        const count = rows.filter((r) => r.answers[q.id] === o.value).length;
        return {
          value: o.value,
          label: o.label,
          count,
          percent: total ? Math.round((count / total) * 100) : 0,
        };
      }),
    }));

    const comments = rows
      .filter((r) => r.comment)
      .map((r) => ({
        id: r.id,
        userName: r.user?.name ?? "—",
        comment: r.comment as string,
        updatedAt: r.updatedAt,
      }));

    return { total, questions, comments };
  }
}
