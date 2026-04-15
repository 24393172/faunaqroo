import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEspecieDto } from './dto/create-especie.dto';

@Injectable()
export class EspecieService {
  constructor(private readonly prisma: PrismaService) {}

  create(createEspecieDto: CreateEspecieDto) {
    return this.prisma.especie.create({
      data: {
        nombre: createEspecieDto.nombre,
      },
    });
  }

  findAll() {
    return this.prisma.especie.findMany({
      include: {
        avistamientos: true,
      },
    });
  }
}
