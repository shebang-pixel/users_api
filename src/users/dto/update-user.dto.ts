import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// PartialType copies every field from create userDto
export class UpdateUserDto extends PartialType(CreateUserDto) { }
