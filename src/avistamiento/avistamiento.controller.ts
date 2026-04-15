import { Body, Controller, Get, Post } from '@nestjs/common';
import { AvistamientoService } from './avistamiento.service';
import { CreateAvistamientoDto } from './dto/create-avistamiento.dto';

@Controller('avistamientos')
export class AvistamientoController {
  constructor(private readonly avistamientoService: AvistamientoService) {}

  @Post()
  create(@Body() createAvistamientoDto: CreateAvistamientoDto) {
    return this.avistamientoService.create(createAvistamientoDto);
  }

  @Get()
  findAll() {
    return this.avistamientoService.findAll();
  }
}
