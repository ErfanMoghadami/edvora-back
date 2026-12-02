import { IsObject, IsOptional, IsString, MaxLength } from "class-validator";

export class SubmitSurveyDto {
  @IsObject()
  answers: Record<string, string>;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  comment?: string;
}
