import { IsEmail, IsString, MaxLength, MinLength, Validate } from 'class-validator';
import { Match } from '../validators/match.validator';
// modelo de datos para la creación de un usuario
export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  name: string;
  @IsString()
  @IsEmail()
  @MaxLength(100)
  email: string;
  @IsString()
  @MinLength(6)
  password: string;
  @IsString()
  @MinLength(6)
  @Validate(Match, ['password'], { message: 'Passwords do not match' })
  passwordConfirmation: string;
}
