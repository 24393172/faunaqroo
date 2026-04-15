import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsuarioModule } from './usuario/usuario.module';
import { EspecieModule } from './especie/especie.module';
import { AvistamientoModule } from './avistamiento/avistamiento.module';

@Module({
  imports: [PrismaModule, UsuarioModule, EspecieModule, AvistamientoModule],
})
export class AppModule {}
