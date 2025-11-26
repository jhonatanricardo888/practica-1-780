import { IsString, Length, IsOptional, Matches } from 'class-validator';

export class CreateEventoDto {
  @IsString()
  @Length(3, 120, { message: 'El título debe tener entre 3 y 120 caracteres.' })
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener formato YYYY-MM-DD.' })
  fecha: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, { message: 'La hora debe tener formato HH:mm o HH:mm:ss.' })
  hora: string;
}