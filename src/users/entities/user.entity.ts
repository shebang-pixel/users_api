import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('user')
export class User {  //create table named user
    @PrimaryGeneratedColumn('uuid') //unique ID,auto-generated
    id!: String;

    @Column() // A normal text column
    firstName!: string;

    @Column()
    lastName!: string;

    @Column({ unique: true }) // DB rejects dup emails
    email!: string;

    @CreateDateColumn() //autofilled when row is created
    createdOn!: Date;

    @UpdateDateColumn()  //auto updated on every change
    updatedOn!: Date;


}
