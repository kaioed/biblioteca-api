import { IsString, IsInt, IsOptional, Min } from 'class-validator';

export class UpdateBookDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  author?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsInt()
  @IsOptional()
  publishedYear?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  totalCopies?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  availableCopies?: number;
}
