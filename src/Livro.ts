export default class Livro {
  constructor(
    private _isbn: string,
    private _titulo: string,
    private _autor: string,
    private _anoPublicacao: number,
    private _status: string,
    public id: string | null = null
  ) {}
  get isbn(): string {
    return this._isbn;
  }

  get titulo(): string {
    return this._titulo;
  }

  get autor(): string {
    return this._autor;
  }

  get anoPublicacao(): number {
    return this._anoPublicacao;
  }

  get status(): string {
    return this._status;
  }

  public async salvarLivro(): Promise<Livro> {
    try {
      const resposta = await fetch("http://localhost:3000/livro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isbn: this._isbn,
          titulo: this._titulo,
          autor: this._autor,
          anoPublicacao: this._anoPublicacao,
          status: this._status,
        }),
      });

      if (!resposta.ok) {
        throw new Error("Erro ao salvar livro.");
      }

      return await resposta.json();
    } catch {
      throw new Error("Erro ao salvar livro.");
    }
  }

  public static async listarLivro(): Promise<Livro[]> {
    try {
      const resposta = await fetch("http://localhost:3000/livro", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!resposta.ok) {
        throw new Error("Erro ao listar livros.");
      }

      const dados = await resposta.json();

      return dados.map(
        (l: any) =>
          new Livro(l.isbn, l.titulo, l.autor, l.anoPublicacao, l.status, l.id)
      );
    } catch (error: unknown) {
      if (error instanceof Error) throw new Error(error.message);
      throw new Error("Erro ao listar livros.");
    }
  }

  public static async atualizarLivro(
    id: string,
    dadosAtualizados: {
      isbn?: string;
      titulo?: string;
      autor?: string;
      anoPublicacao?: number;
      status?: string;
    }
  ): Promise<void> {
    try {
      const resposta = await fetch(`http://localhost:3000/livro/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosAtualizados),
      });
      if (!resposta.ok) {
        throw new Error(`Erro ao atualizar livro. Status: ${resposta.status}`);
      }
    } catch (error: unknown) {
      if (error instanceof Error) throw new Error(error.message);
      throw new Error("Erro ao atualizar livro.");
    }
  }

  public static async removerLivro(id: string): Promise<void> {
    try {
      const resposta = await fetch(`http://localhost:3000/livro/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!resposta.ok) {
        throw new Error(`Erro ao remover livro. Status: ${resposta.status}`);
      }
    } catch (error: unknown) {
      if (error instanceof Error) throw new Error(error.message);
      throw new Error("Erro ao remover livro.");
    }
  }
}
