import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
// import { ConfigType } from '@nestjs/config';
import { Inject } from '@nestjs/common';
import refreshJwtConfig from './config/refresh-jwt.config';
import type { ConfigType } from '@nestjs/config';  // oddiy import qisam config type xatoli bervoti


@Injectable()

export class RefreshJwtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor(
    @Inject(refreshJwtConfig.KEY)
    
    private refreshConfig: ConfigType<typeof refreshJwtConfig>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: refreshConfig.secret,  // ⚡ endi secret to‘g‘ri keladi
      passReqToCallback: true,
    });
  }

  async validate(req: any, payload: any) {
    const refreshToken = req.get('Authorization').replace('Bearer', '').trim();
    return { ...payload, refreshToken };
  }
}

import { Module } from '@nestjs/common';
// @Module({
//   imports: [
//     TypeOrmModule.forFeature([User]),
//     JwtModule.registerAsync(jwtConfig.asProvider()),
//     ConfigModule.forFeature(jwtConfig),
//     ConfigModule.forFeature(refreshJwtConfig), 
//     UsersModule,
//   ],
//   controllers: [AuthController],
//   providers: [AuthService, LocalStrategy, JwtStrategy, RefreshJwtStrategy],
// })
export class AuthModule {}
