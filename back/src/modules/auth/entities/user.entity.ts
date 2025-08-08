import { Exclude } from 'class-transformer';
import { IsUUID } from 'class-validator';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', { default: '', unique: true })
  email: string;

  @Column('text', { default: '', select: false })
  @Exclude()
  password: string;

  @Column('bool', { default: true })
  isActive: boolean;

  @Column('text', { array: true, default: ['user'] })
  roles: string[];

  @Column('text')
  name: string;

  @Column('text')
  lastName: string;

  @Column('text')
  secondLastName: string;

  @Column('uuid', { array: true, default: [], nullable: true })
  @IsUUID('4', { each: true })
  managedCondominiums: string[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @BeforeInsert()
  checkFieldsBeforeInsert() {
    this.name = this.name.toUpperCase().trim();
    this.lastName = this.lastName.toUpperCase().trim();
    this.secondLastName = this.secondLastName.toUpperCase().trim();
  }
  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.checkFieldsBeforeInsert();
  }
}
