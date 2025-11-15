export class Emprestimo {
    constructor(
        private _idEmprestimo: number,
        private _dataEmprestimo: Date,
        private _dataDevolucao: Date,
        private _idMembro: number,
        private _idLivro: number
    ) {}
    public salvar(emprestimo : Emprestimo): Emprestimo {
        return emprestimo;
    }
    public listar(): Emprestimo[] {
        return [];
    }
    public devolucao(emprestimo: Emprestimo): Emprestimo {
        return emprestimo;
    }
    public historico(idMembro: number): Emprestimo[] {
        return [];
    }
}