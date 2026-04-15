import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAvistamientoDto } from './dto/create-avistamiento.dto';

@Injectable()
export class AvistamientoService {
  constructor(private readonly prisma: PrismaService) {}

  create(createAvistamientoDto: CreateAvistamientoDto) {
    return this.prisma.avistamiento.create({
      data: {
        fecha: new Date(createAvistamientoDto.fecha),
        ubicacion: createAvistamientoDto.ubicacion,
        usuario: {
          connect: {
            id: createAvistamientoDto.usuarioId,
          },
        },
        especie: {
          connect: {
            id: createAvistamientoDto.especieId,
          },
        },
      },
      include: {
        usuario: true,
        especie: true,
      },
    });
  }

  findAll() {
    return this.prisma.avistamiento.findMany({
      include: {
        usuario: true,
        especie: true,
      },
    });
  }
}
