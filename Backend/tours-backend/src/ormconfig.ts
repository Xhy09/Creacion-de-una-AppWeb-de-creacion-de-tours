// src/ormconfig.ts
import { DataSource } from 'typeorm';
import { Tour } from './tours/entities/tour.entity';
import { User } from './users/entities/user.entity'; // ← Añade esta importación

export const AppDataSource = new DataSource({
  type: 'postgres', // ← Cambiado de 'sqlite' a 'postgres'
  host: 'localhost', // ← Servidor de PostgreSQL
  port: 5432, // ← Puerto por defecto de PostgreSQL
  username: 'postgres', // ← Tu usuario de PostgreSQL
  password: 'password', // ← Tu contraseña de PostgreSQL (cámbiala)
  database: 'tours_db', // ← Nombre de la base de datos a crear
  synchronize: true, // ¡CUIDADO! Esto borra y recrea tablas en desarrollo
  logging: true, // ← Puedes dejarlo en true para ver las queries
  entities: [Tour, User], // ← Añade todas tus entidades aquí
  migrations: [],
});