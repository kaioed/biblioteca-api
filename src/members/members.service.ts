import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { DbService } from '../db/db.service';
import { members } from '../db/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class MembersService {
  constructor(private dbService: DbService) {}

  async create(createMemberDto: CreateMemberDto) {
    const existingMember = await this.dbService.db
      .select()
      .from(members)
      .where(eq(members.email, createMemberDto.email));

    if (existingMember.length > 0) {
      throw new BadRequestException(
        'Já existe um membro registado com este e-mail.',
      );
    }

    const [newMember] = await this.dbService.db
      .insert(members)
      .values(createMemberDto)
      .returning();
    return newMember;
  }

  async findAll() {
    return this.dbService.db.select().from(members);
  }

  async findOne(id: number) {
    const [member] = await this.dbService.db
      .select()
      .from(members)
      .where(eq(members.id, id));

    if (!member) {
      throw new NotFoundException(`Membro com o ID ${id} não encontrado.`);
    }
    return member;
  }

  async update(id: number, updateMemberDto: UpdateMemberDto) {
    await this.findOne(id);

    if (updateMemberDto.email) {
      const existingMember = await this.dbService.db
        .select()
        .from(members)
        .where(eq(members.email, updateMemberDto.email));

      if (existingMember.length > 0 && existingMember[0].id !== id) {
        throw new BadRequestException(
          'Este e-mail já está a ser utilizado por outro membro.',
        );
      }
    }

    const [updatedMember] = await this.dbService.db
      .update(members)
      .set(updateMemberDto)
      .where(eq(members.id, id))
      .returning();

    return updatedMember;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.dbService.db.delete(members).where(eq(members.id, id));
  }
}
