import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { Usuario } from "./entity/Usuario";
import express from "express";

const app = express();
app.use(express.json());

// Rota para criar um novo usuário (Create)
app.post("/usuarios", async (req, res) => {
  try {
    const { nome, idade, email, dataDeAniversario } = req.body;

    const usuario = new Usuario();
    usuario.nome = nome;
    usuario.idade = idade;
    usuario.email = email;
    usuario.dataDeAniversario = new Date(dataDeAniversario);

    await AppDataSource.manager.save(usuario);

    console.log("Usuário criado:", usuario);
    res.status(201).json(usuario);
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
});

// Rota para listar todos os usuários (Read - todos)
app.get("/usuarios", async (req, res) => {
  try {
    const usuarios = await AppDataSource.manager.find(Usuario);
    console.log("Lista de usuários:", usuarios);
    res.json(usuarios);
  } catch (error) {
    console.error("Erro ao listar usuários:", error);
    res.status(500).json({ error: "Erro ao listar usuários" });
  }
});

// Rota para buscar um usuário específico (Read - individual)
app.get("/usuarios/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const usuario = await AppDataSource.manager.findOne(Usuario, {
      where: { id },
    });

    if (!usuario) {
      console.log("Usuário não encontrado:", id);
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    console.log("Usuário encontrado:", usuario);
    res.json(usuario);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ error: "Erro ao buscar usuário" });
  }
});

// Rota para atualizar um usuário (Update)
app.put("/usuarios/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const usuario = await AppDataSource.manager.findOne(Usuario, {
      where: { id },
    });

    if (!usuario) {
      console.log("Usuário não encontrado para atualização:", id);
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    AppDataSource.manager.merge(Usuario, usuario, req.body);
    const resultado = await AppDataSource.manager.save(usuario);

    console.log("Usuário atualizado:", resultado);
    res.json(resultado);
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
});

// Rota para deletar um usuário (Delete)
app.delete("/usuarios/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const resultado = await AppDataSource.manager.delete(Usuario, id);

    if (resultado.affected === 0) {
      console.log("Usuário não encontrado para deleção:", id);
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    console.log("Usuário deletado:", id);
    res.status(204).send();
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
    res.status(500).json({ error: "Erro ao deletar usuário" });
  }
});

// Inicialização do banco de dados e servidor
AppDataSource.initialize()
  .then(() => {
    console.log("Conexão com o banco de dados inicializada!");

    // Inicia o servidor na porta 3000
    app.listen(3000, () => {
      console.log("Servidor rodando em http://localhost:3000");
      console.log("Rotas disponíveis:");
      console.log("POST   /usuarios     - Criar usuário");
      console.log("GET    /usuarios     - Listar todos usuários");
      console.log("GET    /usuarios/:id - Buscar usuário por ID");
      console.log("PUT    /usuarios/:id - Atualizar usuário");
      console.log("DELETE /usuarios/:id - Deletar usuário");
    });
  })
  .catch((error) => {
    console.error("Erro ao inicializar conexão:", error);
  });
