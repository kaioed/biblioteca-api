import { Injectable } from '@nestjs/common';
import { Sign } from 'crypto';
import { signupDTO, signinDTO } from './dtos/auth';

@Injectable()
export class AuthService {
  async signup(data: signupDTO) {
    console.log({ data });
    return 'signup';
  }

  async signin(data: signinDTO) {
    console.log({ data });
    return 'signin';
  }
}
