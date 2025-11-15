import { Pessoa } from "../Pessoa";

export  interface PessoaDAO {

    salvarMembro(pessoa : Pessoa): Pessoa;

    listarMembros(): Pessoa[];

    atualizarMembro(pessoa: Pessoa): Pessoa;
    
    removerMembro(idPessoa: number): Pessoa;
}