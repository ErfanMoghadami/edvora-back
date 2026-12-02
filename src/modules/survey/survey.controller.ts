import { Body, Controller, Get, Put, UseGuards } from "@nestjs/common";

import { SurveyService } from "./survey.service";
import { SubmitSurveyDto } from "./dto/submit-survey.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AdminGuard } from "../admin/guards/admin.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { User } from "../users/entities/user.entity";

@UseGuards(JwtAuthGuard)
@Controller("survey")
export class SurveyController {
  constructor(private readonly surveyService: SurveyService) {}

  @Get()
  get(@CurrentUser() user: User) {
    return this.surveyService.getForUser(user.id);
  }

  @Put()
  submit(@CurrentUser() user: User, @Body() dto: SubmitSurveyDto) {
    return this.surveyService.submit(user.id, dto);
  }

  // مسیر ثابت قبل از هر مسیر پارامتری تعریف شده؛ فقط ادمین
  @UseGuards(AdminGuard)
  @Get("results")
  results() {
    return this.surveyService.getResults();
  }
}
