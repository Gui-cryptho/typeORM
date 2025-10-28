import { Usuario } from "./entity/Usuario";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "cc4lbd",
  database: "typeORM",
  synchronize: false, // Desabilitamos o synchronize para usar migrations
  logging: true,
  entities: [Usuario],
  subscribers: [],
  migrations: ["src/migration/*.ts"], // Pasta onde ficarão as migrations
  migrationsTableName: "migrations", // Nome da tabela que controlará as migrations
});
