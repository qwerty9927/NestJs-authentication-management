import { IsNotEmpty } from 'class-validator';

export default class RegisterRequest {
  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  name: string;
}
