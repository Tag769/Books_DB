import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@ApiTags('books') 
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @ApiOperation({ summary: 'Crea un nuovo libro' })
  @ApiResponse({ status: 201, description: 'Libro creato con successo.' })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  @ApiOperation({ summary: `Recupera l'intero catalogo dei libri` })
  @ApiResponse({ status: 200, description: 'Lista dei libri restituita con successo.' })
  findAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Recupera un singolo libro tramite ID' })
  @ApiResponse({ status: 200, description: 'Libro trovato.' })
  @ApiResponse({ status: 404, description: 'Libro non trovato.' })
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Aggiorna i dati di un libro esistente' })
  @ApiResponse({ status: 200, description: 'Libro aggiornato con successo.' })
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(+id, updateBookDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Elimina un libro dal catalogo' })
  @ApiResponse({ status: 200, description: 'Libro eliminato con successo.' })
  remove(@Param('id') id: string) {
    return this.booksService.remove(+id);
  }
}