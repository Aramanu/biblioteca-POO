import { Membro } from "./Membro";

export abstract class Pessoa  {
  constructor(
    protected _nome: string,
    protected _endereço: string,
    protected _telefone: number,
    public id: string | null = null
  ) {}
    get nome(): string {
      return this._nome;
    }   
    
    get endereço(): string {
      return this._endereço;
    }
    
    get telefone(): number {
      return this._telefone;
    }
    


    public abstract salvarMembro(): void;

    // public abstract atualizarMembro(id : string, dadosAtualizados:{ nome?: string; endereço?: string; telefone?: number; nrMatricula?: string; }): Promise<void>;
   
    //public static abstract removerMembro(idPessoa: string): Promise<void>;

}
