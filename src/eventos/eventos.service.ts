import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual } from 'typeorm';
import { Evento } from './evento.entity';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(Evento)
    private readonly repo: Repository<Evento>,
  ) {}

  // Combina fecha y hora en objeto Date local
  private toDate(fecha: string, hora: string): Date {
    const h = hora.length === 5 ? `${hora}:00` : hora; // normaliza HH:mm a HH:mm:ss
    const iso = `${fecha}T${h}`;
    const d = new Date(iso);
    if (isNaN(d.getTime())) {
      throw new BadRequestException('Fecha u hora inválidas.');
    }
    return d;
  }

  private assertNotPastOnCreate(fecha: string, hora: string) {
    const target = this.toDate(fecha, hora);
    const now = new Date();
    if (target.getTime() < now.getTime()) {
      throw new BadRequestException('No se permite crear eventos en el pasado.');
    }
  }

  // Opcional en actualización: solo si cambian fecha u hora
  private assertNotPastOnUpdate(fecha?: string, hora?: string) {
    if (fecha || hora) {
      if (!fecha || !hora) {
        throw new BadRequestException('Para actualizar fecha/hora, ambos deben estar presentes.');
      }
      const target = this.toDate(fecha, hora);
      const now = new Date();
      if (target.getTime() < now.getTime()) {
        throw new BadRequestException('No se permite actualizar a una fecha/hora en el pasado.');
      }
    }
  }

  async create(dto: CreateEventoDto): Promise<Evento> {
    this.assertNotPastOnCreate(dto.fecha, dto.hora);
    const entidad = this.repo.create(dto);
    return await this.repo.save(entidad);
  }

  // Listado general, orden por fecha asc y hora asc
  async findAll(): Promise<Evento[]> {
    return await this.repo.find({
      order: { fecha: 'ASC', hora: 'ASC' },
    });
  }

  // Próximos eventos a partir de "ahora"
  async findUpcoming(): Promise<Evento[]> {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    const today = `${y}-${m}-${d}`;
    const timeNow = `${hh}:${mm}:${ss}`;

    // Trae eventos de hoy con hora >= ahora y futuros
    const hoyYDespues = await this.repo.createQueryBuilder('e')
      .where('e.fecha > :today', { today })
      .orWhere('e.fecha = :today AND e.hora >= :timeNow', { today, timeNow })
      .orderBy('e.fecha', 'ASC')
      .addOrderBy('e.hora', 'ASC')
      .getMany();

    return hoyYDespues;
  }

  async findOne(id: number): Promise<Evento> {
    const ev = await this.repo.findOne({ where: { id } });
    if (!ev) throw new NotFoundException('Evento no encontrado.');
    return ev;
  }

  async update(id: number, dto: UpdateEventoDto): Promise<Evento> {
    const ev = await this.findOne(id);
    this.assertNotPastOnUpdate(dto.fecha, dto.hora);
    Object.assign(ev, dto);
    return await this.repo.save(ev);
  }

  async remove(id: number): Promise<void> {
    const ev = await this.findOne(id);
    await this.repo.remove(ev);
  }
}