import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { AuthModule } from '../auth/auth.module';
import { CloudinaryModule } from '../common/cloudinary/cloudinary.module';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';
import { EmailModule } from '../common/email/email.module';
import { EmailService } from '../common/email/email.service';

@Module({
  imports: [AuthModule, CloudinaryModule, EmailModule],
  providers: [UserService, CloudinaryService, EmailService],
  controllers: [UserController],
})
export class UserModule {}
