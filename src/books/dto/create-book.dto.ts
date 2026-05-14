import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ 
    description: 'Il titolo del libro', 
    example: 'Il Signore degli Anelli' 
  })
  title: string;

  @ApiProperty({ 
    description: 'L\'autore del libro', 
    example: 'J.R.R. Tolkien' 
  })
  author: string;

  @ApiProperty({ 
    description: 'L\'anno di pubblicazione', 
    example: 1954 
  })
  year: number;
}