import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { DbService } from '../db/db.service';
import { books } from '../db/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class BooksService {
  constructor(private dbService: DbService) {}

  async create(createBookDto: CreateBookDto) {
    const [newBook] = await this.dbService.db
      .insert(books)
      .values(createBookDto)
      .returning();
    return newBook;
  }

  async findAll() {
    return this.dbService.db.select().from(books);
  }

  async findOne(id: number) {
    const [book] = await this.dbService.db
      .select()
      .from(books)
      .where(eq(books.id, id));

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    // Verifica se o livro existe primeiro
    await this.findOne(id);

    const [updatedBook] = await this.dbService.db
      .update(books)
      .set(updateBookDto)
      .where(eq(books.id, id))
      .returning();

    return updatedBook;
  }

  async remove(id: number) {
    // Verifica se o livro existe primeiro
    await this.findOne(id);

    await this.dbService.db.delete(books).where(eq(books.id, id));
  }
}
