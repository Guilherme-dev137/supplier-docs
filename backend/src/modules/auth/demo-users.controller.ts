
import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Usuários de demonstração')

@Controller('demo/users')
export class DemoUsersController {
  constructor(
    private readonly prisma: PrismaService,
  ) { }

  @Get()
  @ApiOperation({
    summary: 'Listar perfis de demonstração',
  })
  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        role: true,
        supplier: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        id: 'asc',
      },
    });
  }
}
