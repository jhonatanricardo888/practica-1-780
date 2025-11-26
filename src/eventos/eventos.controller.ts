import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';

@Controller('eventos')
export class EventosController {
  constructor(private readonly service: EventosService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(@Body() dto: CreateEventoDto) {
    const creado = await this.service.create(dto);
    return {
      statusCode: HttpStatus.CREATED,
      data: creado,
    };
  }

  @Get()
  async findAll() {
    const lista = await this.service.findAll();
    return {
      statusCode: HttpStatus.OK,
      data: lista,
    };
  }

  @Get('proximos')
  async findUpcoming() {
    const lista = await this.service.findUpcoming();
    return {
      statusCode: HttpStatus.OK,
      data: lista,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const ev = await this.service.findOne(id);
    return {
      statusCode: HttpStatus.OK,
      data: ev,
    };
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEventoDto,
  ) {
    const actualizado = await this.service.update(id, dto);
    return {
      statusCode: HttpStatus.OK,
      data: actualizado,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}