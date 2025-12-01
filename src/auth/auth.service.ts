import { HttpStatus, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';

import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService extends PrismaClient implements OnModuleInit {
  constructor(
    private jwtService: JwtService
  ) {super()}

  private readonly logger = new Logger('AuthService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Database connected');
  }
  async create(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.user.findFirst({ where: { email, active: true } });
    if(!user) {
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: 'Invalid credentials //email'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: 'Invalid credentials //password'
      })
    }

    const payload = { id: user.id, name: user.name };

    return {
      access_token: await this.jwtService.signAsync(payload),
    }
  }
}
