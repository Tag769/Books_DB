import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { PrismaService } from '../prisma/prisma.service'; 

@Injectable()
export class BooksService {

  constructor(private prisma: PrismaService) {}

  create(createBookDto: CreateBookDto) {
    // inserisce dati
    return this.prisma.book.create({
      data: createBookDto,
    });
  }

  findAll() {
    //mostra tutti i libri
    return this.prisma.book.findMany();
  }

  findOne(id: number) {
    // cerca un libro tramite id
    return this.prisma.book.findUnique({
      where: { id: Number(id) }, 
    });
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    // modofica il record
    return this.prisma.book.update({
      where: { id: Number(id) },
      data: updateBookDto,
    });
  }

  remove(id: number) {
    // elimina libro
    return this.prisma.book.delete({
      where: { id: Number(id) },
    });
  }
}