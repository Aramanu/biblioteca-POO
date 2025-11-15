 import { Pessoa } from "./Pessoa";

export class Membro extends Pessoa {
  constructor(
    nome: string,
    endereço: string,
    telefone: number,
    private _nrMatricula: string,
    id: string | null = null
  ) {
    super(nome, endereço, telefone, id);
  }
  get nrMatricula(): string {
    return this._nrMatricula;
  }

  public salvarMembro(): void {
    try {
      const resposta = fetch("http://localhost:3000/membro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: this._nome,
          endereço: this._endereço,
          telefone: this._telefone,
          nrMatricula: this._nrMatricula,
        }),
      });
    } catch (error) {
      console.error("Erro ao salvar membro:", error);
    }
  }

  public static async listarMembros(): Promise<Membro[]> {
    try {
      const resposta = await fetch("http://localhost:3000/membro", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!resposta.ok) {
        throw new Error("Erro ao listar membros.");
      }

      const dados = await resposta.json();

      return dados.map(
        (m: any) =>
          new Membro(m.nome, m.endereço, m.telefone, m.nrMatricula, m.id)
      );
    } catch (error) {
      console.error("Erro ao listar membros:", error);
      return [];
    }
  }

  public static async atualizarMembro(
    id: string,
    dadosAtualizados: {
      nome?: string;
      endereço?: string;
      telefone?: number;
      nrMatricula?: string;
    }
  ): Promise<void> {
    try {
      const resposta = await fetch(`http://localhost:3000/membro/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosAtualizados),
      });
      if (!resposta.ok) {
        throw new Error(`Erro ao atualizar membro. ${resposta.status}`);
      }
    } catch (error: unknown) {
      if (error instanceof Error) throw new Error(error.message);
    }
  }
  
  public static async removerMembro(id: string): Promise<void> {
    try {
      const resposta = await fetch(`http://localhost:3000/membro/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!resposta.ok) {
        throw new Error(`Erro ao remover membro. Status: ${resposta.status}`);
      }
    } catch (error: unknown) {
      if (error instanceof Error) throw new Error(error.message);
      throw new Error("Erro ao remover membro.");
    }
  }
}
