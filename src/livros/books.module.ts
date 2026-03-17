import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';

@Module({
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService], // Exporta caso outro módulo (como o Loans) precise de aceder aos livros
})
export class BooksModule {}
