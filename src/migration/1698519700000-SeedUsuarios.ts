import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedUsuarios1698519700000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Inserindo múltiplos usuários de uma vez
    await queryRunner.query(`
            INSERT INTO usuario (nome, idade, email, dataDeAniversario) VALUES 
            ('João Silva', 25, 'joao@email.com', '1998-05-15'),
            ('Maria Santos', 30, 'maria@email.com', '1993-08-22'),
            ('Pedro Oliveira', 28, 'pedro@email.com', '1995-12-10'),
            ('Ana Costa', 22, 'ana@email.com', '2001-03-25'),
            ('Lucas Souza', 35, 'lucas@email.com', '1988-11-30')
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove todos os usuários inseridos pela seed
    await queryRunner.query(`
            DELETE FROM usuario 
            WHERE email IN (
                'joao@email.com',
                'maria@email.com',
                'pedro@email.com',
                'ana@email.com',
                'lucas@email.com'
            )
        `);
  }
}
