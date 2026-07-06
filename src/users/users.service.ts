import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class UsersService {
  // Nest hands us a ready made repository for theuser entity
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }


  async create(dto: CreateUserDto) {
    // #1. bs rule: Block duplicate emails
    const existing = await this.userRepo.findOne({
      where: { email: dto.email },
    })

    if (existing) {
      throw new ConflictException('Email already exists');
    }

    // #2. Build user object in memory
    const user = this.userRepo.create(dto);

    // #3.write it to db and return the saved row
    return this.userRepo.save(user);
  }

  // async !needed - return repos promise
  findAll(): Promise<User[]> {
    return this.userRepo.find() //SELECT * FROM user
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    // If nothing found, return a clean 404 instead of null
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    //1. get user to update
    const user = await this.findOne(id);

    // 2.mergeprovided fieldonlyto existing one
    Object.assign(user, dto);

    // 3.return saved object
    return this.userRepo.save(user);
  }

  async remove(id: string): Promise<User> {
    const user = await this.findOne(id)
    return this.userRepo.remove(user);
  }
}
