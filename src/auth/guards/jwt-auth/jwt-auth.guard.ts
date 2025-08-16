import { AuthGuard } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { JwtSignOptions } from '@nestjs/jwt';
import { config } from 'dotenv';
config();
@Injectable()

export class JwtAuthGuard extends AuthGuard('jwt') {}
