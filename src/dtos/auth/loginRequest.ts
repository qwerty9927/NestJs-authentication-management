import { IsNotEmpty } from 'class-validator';

export default class LoginRequest {
  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  password: string;
}
