System.register([], function (exports_1, context_1) {
    "use strict";
    var LivrosView;
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [],
        execute: function () {
            LivrosView = class LivrosView {
                constructor(seletor) {
                    this._elemento = document.querySelector(seletor);
                }
                update(modelo, termoBusca = "") {
                    this._elemento.innerHTML = this.templateHTML(modelo, termoBusca);
                }
                templateHTML(modelo, termoBusca = "") {
                    const livros = modelo.exibirLivros();
                    const termo = termoBusca.trim().toLocaleLowerCase();
                    const encontrados = livros.filter(livro => [livro.titulo, livro.autor, livro.editora].some(valor => valor.toLocaleLowerCase().indexOf(termo) >= 0));
                    if (encontrados.length === 0) {
                        const titulo = livros.length === 0 ? "Sua estante está esperando" : "Nenhum livro encontrado";
                        const descricao = livros.length === 0
                            ? "Adicione seu primeiro título para começar sua coleção."
                            : "Tente buscar por outro título, autor ou editora.";
                        return `
                <div class="alert alert-light border mb-0" role="status">
                    <strong>${titulo}</strong>
                    <p class="mb-0 mt-1">${descricao}</p>
                </div>
            `;
                    }
                    return `
            <div class="table-responsive">
                <table class="table table-striped table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th scope="col">Título</th>
                            <th scope="col">Autor(a)</th>
                            <th scope="col">Editora</th>
                            <th scope="col">Ano</th>
                            <th scope="col"><span class="visually-hidden">Ações</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${encontrados.map(livro => `
                            <tr>
                                <td>${this.escaparHTML(livro.titulo)}</td>
                                <td>${this.escaparHTML(livro.autor)}</td>
                                <td>${this.escaparHTML(livro.editora)}</td>
                                <td>${livro.ano}</td>
                                <td>
                                    <div class="d-flex gap-1">
                                        <button class="btn btn-sm btn-outline-primary" type="button" data-action="editar" data-id="${livro.id}" aria-label="Editar ${this.escaparHTML(livro.titulo)}">Editar</button>
                                        <button class="btn btn-sm btn-outline-danger" type="button" data-action="remover" data-id="${livro.id}" aria-label="Excluir ${this.escaparHTML(livro.titulo)}">Excluir</button>
                                    </div>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
                }
                escaparHTML(valor) {
                    return valor.replace(/[&<>"']/g, caractere => {
                        const entidades = {
                            "&": "&amp;",
                            "<": "&lt;",
                            ">": "&gt;",
                            '"': "&quot;",
                            "'": "&#39;"
                        };
                        return entidades[caractere];
                    });
                }
            };
            exports_1("LivrosView", LivrosView);
        }
    };
});
