import { PartialType } from '@nestjs/mapped-types';
import { CreateEventoDto } from './create-evento.dto';
import { IsOptional, IsString, Length, Matches } from 'class-validator';

export class UpdateEventoDto extends PartialType(CreateEventoDto) {
  @IsOptional()
  @IsString()
  @Length(3, 120, { message: 'El título debe tener entre 3 y 120 caracteres.' })
  titulo?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener formato YYYY-MM-DD.' })
  fecha?: string;

  @IsOptional()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, { message: 'La hora debe tener formato HH:mm o HH:mm:ss.' })
  hora?: string;
}