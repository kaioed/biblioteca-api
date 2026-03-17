import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CreateLoanDto } from './dto/create-loan.dto';
import { DbService } from '../db/db.service';
import { books, members, loans } from '../db/schema';
import { eq, isNull } from 'drizzle-orm';

@Injectable()
export class LoansService {
  constructor(private dbService: DbService) {}

  async create(createLoanDto: CreateLoanDto) {
    return await this.dbService.db.transaction(async (tx) => {
      const [book] = await tx
        .select()
        .from(books)
        .where(eq(books.id, createLoanDto.bookId));
      if (!book) throw new NotFoundException('Livro não encontrado.');

      if (book.availableCopies <= 0) {
        throw new BadRequestException(
          'Não há cópias disponíveis deste livro para empréstimo.',
        );
      }

      const [member] = await tx
        .select()
        .from(members)
        .where(eq(members.id, createLoanDto.memberId));
      if (!member) throw new NotFoundException('Membro não encontrado.');

      const [newLoan] = await tx
        .insert(loans)
        .values({
          bookId: createLoanDto.bookId,
          memberId: createLoanDto.memberId,
          dueDate: new Date(createLoanDto.dueDate),
        })
        .returning();

      await tx
        .update(books)
        .set({ availableCopies: book.availableCopies - 1 })
        .where(eq(books.id, book.id));

      return newLoan;
    });
  }

  async returnLoan(id: number) {
    return await this.dbService.db.transaction(async (tx) => {
      const [loan] = await tx.select().from(loans).where(eq(loans.id, id));
      if (!loan) throw new NotFoundException('Empréstimo não encontrado.');

      if (loan.returnedAt !== null) {
        throw new BadRequestException(
          'Este empréstimo já foi devolvido anteriormente.',
        );
      }

      const [updatedLoan] = await tx
        .update(loans)
        .set({ returnedAt: new Date() })
        .where(eq(loans.id, id))
        .returning();

      const [book] = await tx
        .select()
        .from(books)
        .where(eq(books.id, loan.bookId));
      await tx
        .update(books)
        .set({ availableCopies: book.availableCopies + 1 })
        .where(eq(books.id, book.id));

      return updatedLoan;
    });
  }

  async findOpenLoans() {
    return await this.dbService.db.query.loans.findMany({
      where: isNull(loans.returnedAt),
      with: {
        book: true,
        member: true,
      },
    });
  }
}
