import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventosModule } from './eventos/eventos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '', // ajusta si tu Laragon tiene contraseña
      database: 'eventos_db',
      autoLoadEntities: true,
      synchronize: true, // solo en desarrollo
    }),
    EventosModule,
  ],
})
export class AppModule {}