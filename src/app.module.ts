import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DbModule } from './db/db.module';
import { BooksModule } from './livros/books.module';
// import { MembersModule } from './members/members.module';
// import { LoansModule } from './loans/loans.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DbModule,
    BooksModule,
    // MembersModule,
    // LoansModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
