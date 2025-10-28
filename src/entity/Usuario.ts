import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  idade!: number;

  @Column()
  email!: string;

  @Column({ type: "date" })
  dataDeAniversario!: Date;
}
