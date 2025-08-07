import { Module, forwardRef } from '@nestjs/common';
import { AdminsModule } from '../admins/admins.module';
import { AuthService } from './services/auth.service';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { AuthGuard } from './guard/auth.guard';
import { AuthController } from './controllers/auth.controller';

@Module({
  imports: [
    forwardRef(() => AdminsModule),
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '60000000000s' },
    }),
  ],
  controllers : [AuthController] ,
  providers: [AuthService, AuthGuard],
  exports: [AuthService, AuthGuard],
})
export class AuthModule {}
