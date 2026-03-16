import { IsNotEmpty, IsString } from 'class-validator';

export class ExpenseParamsDto {
  @IsString()
  @IsNotEmpty()
  id!: string;
}
