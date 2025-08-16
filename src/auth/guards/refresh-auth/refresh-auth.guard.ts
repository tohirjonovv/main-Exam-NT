import { AuthGuard } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { config } from 'dotenv';
config();
@Injectable()

export class RefreshAuthGuard extends AuthGuard('refresh-jwt') {}
