System.register(["./livro"], function (exports_1, context_1) {
    "use strict";
    var livro_1, Livros;
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [
            function (livro_1_1) {
                livro_1 = livro_1_1;
            }
        ],
        execute: function () {
            Livros = class Livros {
                constructor(_livros = []) {
                    this._livros = _livros;
                    this._proximoId = this._livros.reduce((maiorId, livro) => Math.max(maiorId, livro.id), 0) + 1;
                }
                adicionar(livro) {
                    const novoLivro = new livro_1.Livro(livro.titulo, livro.autor, livro.editora, livro.ano, this._proximoId++);
                    this._livros.push(novoLivro);
                    return novoLivro;
                }
                atualizar(id, livro) {
                    const indice = this._livros.findIndex(item => item.id === id);
                    if (indice < 0) {
                        return false;
                    }
                    this._livros[indice] = new livro_1.Livro(livro.titulo, livro.autor, livro.editora, livro.ano, id);
                    return true;
                }
                remover(id) {
                    const indice = this._livros.findIndex(livro => livro.id === id);
                    if (indice < 0) {
                        return false;
                    }
                    this._livros.splice(indice, 1);
                    return true;
                }
                encontrar(id) {
                    return this._livros.find(livro => livro.id === id);
                }
                exibirLivros() {
                    return this._livros.slice();
                }
            };
            exports_1("Livros", Livros);
        }
    };
});
