import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Tour {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column()
  destino: string;

  @Column()
  descripcion: string;

  @Column('float')
  precio: number;

  @Column('date')
  fecha_inicio: string;
}
