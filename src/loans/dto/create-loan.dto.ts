import { IsInt, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateLoanDto {
  @IsInt()
  @IsNotEmpty()
  bookId: number;

  @IsInt()
  @IsNotEmpty()
  memberId: number;

  @IsDateString()
  @IsNotEmpty()
  dueDate: string;
}
