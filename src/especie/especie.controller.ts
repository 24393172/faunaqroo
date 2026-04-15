import { Body, Controller, Get, Post } from '@nestjs/common';
import { EspecieService } from './especie.service';
import { CreateEspecieDto } from './dto/create-especie.dto';

@Controller('especies')
export class EspecieController {
  constructor(private readonly especieService: EspecieService) {}

  @Post()
  create(@Body() createEspecieDto: CreateEspecieDto) {
    return this.especieService.create(createEspecieDto);
  }

  @Get()
  findAll() {
    return this.especieService.findAll();
  }
}
