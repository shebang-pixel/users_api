import { IsEmail, IsNotEmpty, IsString, isEmail, isNotEmpty } from "class-validator";

export class CreateUserDto {
    @IsString() //must be a text
    @IsNotEmpty() //cannot be empty
    firstName!: string;

    @IsString()
    @IsNotEmpty()
    lastName!: string;

    @IsEmail()
    email!: string;
}
