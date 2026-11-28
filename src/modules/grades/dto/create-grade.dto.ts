import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";

export class CreateGradeDto {
  @IsUUID()
  studentId: string;

  @IsString()
  @MinLength(2)
  @MaxLength(100)
  title: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  score: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  maxScore: number;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: "تاریخ باید به فرمت YYYY-MM-DD باشد",
  })
  date: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}
