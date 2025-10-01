import { Entity, Column, DeleteDateColumn } from 'typeorm';
// Definición de la entidad User para la base de datos
@Entity('users')
export class User {
  @Column({ primary: true, generated: true })
  id: number;
  @Column({ length: 100 })
  name: string;
  @Column({ length: 100 })
  email: string;
  @Column()
  passwordHash: string;
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;
}
