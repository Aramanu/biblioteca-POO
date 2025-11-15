import Livro from "./Livro";
import Prompt from "prompt-sync";
import { Membro } from "./Membro";

const teclado = Prompt();

// Funções LIVROS
async function listarLi() {
  const livros = await Livro.listarLivro();

  console.log(
    "\n+--------+----------+---------------------+---------------------------+--------+----------+"
  );
  console.log(
    "|  ID    |  ISBN    | Título              | Autor                      | Ano    | Status   |"
  );
  console.log(
    "+--------+----------+---------------------+---------------------------+--------+----------+"
  );

  livros.forEach((livro) => {
    console.log(
      `| ${(livro.id ?? "").padEnd(6)} | ${(livro.isbn ?? "").padEnd(8)} | ${(
        livro.titulo ?? ""
      ).padEnd(19)} | ${(livro.autor ?? "").padEnd(25)} | ${livro.anoPublicacao
        .toString()
        .padEnd(6)} | ${(livro.status ?? "").padEnd(8)} |`
    );
  });

  console.log(
    "+--------+----------+---------------------+---------------------------+--------+----------+"
  );
}

async function adicionarLi() {
  console.log("\n--- Cadastro de Livro ---");

  const isbn = teclado("ISBN: ").trim();
  const titulo = teclado("Título: ").trim();
  const autor = teclado("Autor: ").trim();
  const anoPublicacao = Number(teclado("Ano de Publicação: ").trim());
  const status = teclado("Status: ").trim();

  if (!isbn || !titulo || !autor || !anoPublicacao || !status) {
    console.log("Todos os campos devem ser preenchidos.");
    return;
  }

  const novoLivro = new Livro(isbn, titulo, autor, anoPublicacao, status);

  try {
    await novoLivro.salvarLivro();
    console.log("\nLivro salvo com sucesso!");
  } catch (error) {
    console.error("Erro ao salvar:", error);
  }
}

async function atualizarLi() {
  console.log("\n--- Atualizar Livro ---");

  const id = teclado("ID do livro: ").trim();
  if (!id) {
    console.log("ID inválido!");
    return;
  }

  const campo = teclado(
    "Campo (isbn, titulo, autor, anoPublicacao, status): "
  ).trim();

  const camposValidos = ["isbn", "titulo", "autor", "anoPublicacao", "status"];

  if (!camposValidos.includes(campo)) {
    console.log("Campo inválido!");
    return;
  }

  const valor = teclado("Novo valor: ").trim();

  const dados: any = {};
  dados[campo] = campo === "anoPublicacao" ? Number(valor) : valor;

  try {
    await Livro.atualizarLivro(id, dados);
    console.log("Livro atualizado com sucesso!");
  } catch (error) {
    console.error("Erro ao atualizar:", error);
  }
}

async function removerLi() {
  console.log("\n--- Remover Livro ---");

  const id = teclado("ID do livro: ").trim();
  if (!id) {
    console.log("ID inválido!");
    return;
  }

  try {
    await Livro.removerLivro(id);
    console.log("Livro removido com sucesso!");
  } catch (error) {
    console.error("Erro ao remover:", error);
  }
}

//Menu Livros

async function menuLi() {
  while (true) {
    console.log("\n+-------------------Menu Livros-------------------+");
    console.log("|1. Listar Livros                                 |");
    console.log("|2. Adicionar Livro                               |");
    console.log("|3. Atualizar Livro                               |");
    console.log("|4. Remover Livro                                 |");
    console.log("|0. Voltar                                        |");
    console.log("+-------------------------------------------------+");

    const opcao = teclado("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await listarLi();
        break;

      case "2":
        await adicionarLi();
        break;

      case "3":
        await atualizarLi();
        break;

      case "4":
        await removerLi();
        break;

      case "0":
        return;

      default:
        console.log("Opção inválida.");
    }
  }
}

//Funções Membros

async function adicionarMe() {
  console.log("\n--- Cadastro de Membro ---");

  const nome = teclado("Nome: ").trim();
  const endereco = teclado("Endereço: ").trim();
  const telefone = Number(teclado("Telefone: ").trim());
  const nrMatricula = teclado("Número de Matrícula: ").trim();

  if (!nome || !endereco || !telefone || !nrMatricula) {
    console.log("Todos os campos devem ser preenchidos.");
    return;
  }

  const novoMembro = new Membro(nome, endereco, telefone, nrMatricula);

  try {
    await novoMembro.salvarMembro();
    console.log("\nMembro salvo com sucesso!");
  } catch (error) {
    console.error("Erro ao salvar:", error);
  }
}

async function listarMe() {
  const membros = await Membro.listarMembros();

  console.log(
    "\n+--------+----------+---------------------+-----------------------+-----------+"
  );
  console.log(
    "|  ID    |  Nome    | Endereço            | Telefone              | Matrícula |"
  );
  console.log(
    "+--------+----------+---------------------+-----------------------+-----------+"
  );

  membros.forEach((membro) => {
    console.log(
      `| ${(membro.id ?? "").padEnd(6)} | ${(membro.nome ?? "").padEnd(8)} | ${(
        membro.endereço ?? ""
      ).padEnd(19)} | ${(membro.telefone ?? "").toString().padEnd(21)} | ${(
        membro.nrMatricula ?? ""
      ).padEnd(9)}|`
    );
  });

  console.log(
    "+--------+----------+---------------------+-----------------------+-----------+"
  );
}

async function atualizarMe() {
  console.log("\n--- Atualizar Membro ---");

  const id = teclado("ID do membro: ").trim();
  if (!id) {
    console.log("ID inválido!");
    return;
  }

  const campo = teclado(
    "Campo (nome, endereço, telefone, nrMatricula): "
  ).trim();

  const camposValidos = ["nome", "endereço", "telefone", "nrMatricula"];

  if (!camposValidos.includes(campo)) {
    console.log("Campo inválido!");
    return;
  }

  const valor = teclado("Novo valor: ").trim();

  const dados: any = {};
  dados[campo] = campo === "telefone" ? Number(valor) : valor;

  try {
    await Membro.atualizarMembro(id, dados);
    console.log("Membro atualizado com sucesso!");
  } catch (error) {
    console.error("Erro ao atualizar:", error);
  }
}

async function removerMe() {
  console.log("\n--- Remover Membro ---");

  const id = teclado("ID do membro: ").trim();
  if (!id) {
    console.log("ID inválido!");
    return;
  }

  try {
    await Membro.removerMembro(id);
    console.log("Membro removido com sucesso!");
  } catch (error) {
    console.error("Erro ao remover:", error);
  }
}
//Menu Membros
async function menuMe() {
  while (true) {
    console.log("\n+-------------------Menu Usuários------------------+");
    console.log("|1. Listar Membros                                |");
    console.log("|2. Adicionar Membro                              |");
    console.log("|3. Atualizar Membro                              |");
    console.log("|4. Remover Membro                                |");
    console.log("|0. Voltar                                        |");
    console.log("+--------------------------------------------------+");

    const opcao = teclado("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await listarMe();
        break;

      case "2":
        await adicionarMe();
        break;

      case "3":
        await atualizarMe();
        break;

      case "4":
        await removerMe();
        break;

      case "0":
        return;

      default:
        console.log("Opção inválida.");
    }
  }
}

async function main() {
  while (true) {
    console.log("\n+-------------------Biblioteca--------------------+");
    console.log("|1. Menu Livros                                   |");
    console.log("|2. Menu Membros                                  |");
    console.log("|0. Sair                                          |");
    console.log("+-------------------------------------------------+");

    const opcao = teclado("Escolha uma opção: ").trim();

    if (opcao === "0") {
      console.log("Saindo...");
      break;
    }

    switch (opcao) {
      case "1":
        await menuLi();
        break;
      case "2":
        await menuMe();
        break;
      default:
        console.log("Opção inválida. Tente novamente.");
    }
  }
}

main();
