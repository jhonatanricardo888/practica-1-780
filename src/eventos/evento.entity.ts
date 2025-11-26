import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('eventos')
export class Evento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  // Fecha YYYY-MM-DD
  @Column({ type: 'date' })
  fecha: string;

  // Hora HH:mm o HH:mm:ss
  @Column({ type: 'time' })
  hora: string;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updatedAt: Date;
}