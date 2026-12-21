import { Livro } from "./livro";

export class Livros{

    private _proximoId: number;

    constructor(private _livros: Array<Livro> = []) {
        this._proximoId = this._livros.reduce((maiorId, livro) => Math.max(maiorId, livro.id), 0) + 1;
    }

    public adicionar(livro: Livro): Livro {
        const novoLivro = new Livro(livro.titulo, livro.autor, livro.editora, livro.ano, this._proximoId++);
        this._livros.push(novoLivro);
        return novoLivro;
    }

    public atualizar(id: number, livro: Livro): boolean {
        const indice = this._livros.findIndex(item => item.id === id);
        if (indice < 0) {
            return false;
        }

        this._livros[indice] = new Livro(livro.titulo, livro.autor, livro.editora, livro.ano, id);
        return true;
    }

    public remover(id: number): boolean {
        const indice = this._livros.findIndex(livro => livro.id === id);
        if (indice < 0) {
            return false;
        }

        this._livros.splice(indice, 1);
        return true;
    }

    public encontrar(id: number): Livro {
        return this._livros.find(livro => livro.id === id);
    }

    public exibirLivros(): Livro[] {
        return this._livros.slice();
    }
}