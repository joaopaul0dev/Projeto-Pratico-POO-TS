import { Livro } from "../models/livro";
import { Livros } from "../models/livros";
import { LivrosView } from "../views/livrosview";

export class LivroController {

    private _inputTitulo: HTMLInputElement;
    private _inputAutor: HTMLInputElement;
    private _inputEditora: HTMLInputElement;
    private _inputAno: HTMLInputElement;
    private _form: HTMLFormElement;
    private _botaoSubmit: HTMLButtonElement;
    private _botaoCancelar: HTMLButtonElement;
    private _busca: HTMLInputElement;
    private _mensagem: HTMLElement;
    private _contador: HTMLElement;
    private _livroEmEdicaoId: number = null;
    private _livros: Livros;
    private _livrosView: LivrosView;
    private _chaveArmazenamento: string = "minha-biblioteca-livros";

    constructor() {
        this._form = <HTMLFormElement>document.querySelector(".form");
        this._inputTitulo = <HTMLInputElement>document.querySelector("#titulo");
        this._inputAutor = <HTMLInputElement>document.querySelector("#autor");
        this._inputEditora = <HTMLInputElement>document.querySelector("#editora");
        this._inputAno = <HTMLInputElement>document.querySelector("#ano");
        this._botaoSubmit = <HTMLButtonElement>document.querySelector("#botao-submit");
        this._botaoCancelar = <HTMLButtonElement>document.querySelector("#cancelar-edicao");
        this._busca = <HTMLInputElement>document.querySelector("#busca");
        this._mensagem = <HTMLElement>document.querySelector("#mensagem");
        this._contador = <HTMLElement>document.querySelector("#contador");

        this._inputAno.max = String(new Date().getFullYear());
        this._livros = new Livros(this.carregarLivros());
        this._livrosView = new LivrosView("#livrosview");
        this.atualizarVisualizacao();

        this._form.addEventListener("submit", this.cadastrar.bind(this));
        this._form.addEventListener("input", this.limparErroCampo.bind(this));
        this._botaoCancelar.addEventListener("click", this.cancelarEdicao.bind(this));
        this._busca.addEventListener("input", this.atualizarVisualizacao.bind(this));
        document.querySelector("#livrosview").addEventListener("click", this.tratarAcaoLivro.bind(this));
    }

    public cadastrar(event: Event): void {
        event.preventDefault();
        if (!this.validarFormulario()) {
            return;
        }

        const livro = new Livro(
            this._inputTitulo.value.trim(),
            this._inputAutor.value.trim(),
            this._inputEditora.value.trim(),
            Number(this._inputAno.value)
        );

        if (this._livroEmEdicaoId === null) {
            this._livros.adicionar(livro);
        } else {
            this._livros.atualizar(this._livroEmEdicaoId, livro);
        }

        const estavaEditando = this._livroEmEdicaoId !== null;
        this.limparFormulario();
        this.atualizarVisualizacao();

        if (this.persistir()) {
            this.mostrarMensagem(estavaEditando ? "Livro atualizado com sucesso." : "Livro adicionado à sua biblioteca.");
        }
    }

    private validarFormulario(): boolean {
        const camposTexto = [this._inputTitulo, this._inputAutor, this._inputEditora];
        camposTexto.forEach(campo => {
            campo.setCustomValidity(campo.value.trim() ? "" : "Preencha este campo.");
        });

        const ano = Number(this._inputAno.value);
        const anoValido = Number.isInteger(ano) && ano >= 1 && ano <= new Date().getFullYear();
        this._inputAno.setCustomValidity(anoValido ? "" : "Informe um ano válido, entre 1 e o ano atual.");

        const valido = this._form.reportValidity();
        camposTexto.forEach(campo => campo.setCustomValidity(""));
        this._inputAno.setCustomValidity("");
        return valido;
    }

    private limparErroCampo(event: Event): void {
        const campo = <HTMLInputElement>event.target;
        if (campo && typeof campo.setCustomValidity === "function") {
            campo.setCustomValidity("");
        }
    }

    private tratarAcaoLivro(event: Event): void {
        const alvo = <HTMLElement>event.target;
        if (!alvo || typeof alvo.closest !== "function") {
            return;
        }

        const botao = <HTMLButtonElement>alvo.closest("button[data-action]");
        if (!botao) {
            return;
        }

        const id = Number(botao.getAttribute("data-id"));
        if (!Number.isInteger(id) || id < 1) {
            return;
        }

        if (botao.getAttribute("data-action") === "editar") {
            this.iniciarEdicao(id);
        } else if (botao.getAttribute("data-action") === "remover") {
            this.removerLivro(id);
        }
    }

    private iniciarEdicao(id: number): void {
        const livro = this._livros.encontrar(id);
        if (!livro) {
            this.mostrarMensagem("Não foi possível encontrar esse livro.");
            return;
        }

        this._livroEmEdicaoId = id;
        this._inputTitulo.value = livro.titulo;
        this._inputAutor.value = livro.autor;
        this._inputEditora.value = livro.editora;
        this._inputAno.value = String(livro.ano);
        this._botaoSubmit.textContent = "Salvar alterações";
        this._botaoCancelar.hidden = false;
        this._form.scrollIntoView({ behavior: "smooth", block: "start" });
        this._inputTitulo.focus();
        this.mostrarMensagem("Editando “" + livro.titulo + "”.");
    }

    private removerLivro(id: number): void {
        const livro = this._livros.encontrar(id);
        if (!livro || !window.confirm("Excluir “" + livro.titulo + "” da sua biblioteca?")) {
            return;
        }

        this._livros.remover(id);
        if (this._livroEmEdicaoId === id) {
            this.limparFormulario();
        }
        this.atualizarVisualizacao();

        if (this.persistir()) {
            this.mostrarMensagem("Livro removido da sua biblioteca.");
        }
    }

    private cancelarEdicao(): void {
        this.limparFormulario();
        this.mostrarMensagem("Edição cancelada.");
    }

    private limparFormulario(): void {
        this._form.reset();
        this._livroEmEdicaoId = null;
        this._botaoSubmit.textContent = "Cadastrar";
        this._botaoCancelar.hidden = true;
    }

    private atualizarVisualizacao(): void {
        const total = this._livros.exibirLivros().length;
        this._contador.textContent = total + (total === 1 ? " livro" : " livros");
        this._livrosView.update(this._livros, this._busca.value);
    }

    private mostrarMensagem(mensagem: string): void {
        this._mensagem.textContent = mensagem;
    }

    private carregarLivros(): Livro[] {
        let conteudo: string;
        try {
            conteudo = localStorage.getItem(this._chaveArmazenamento);
        } catch (erro) {
            this.mostrarMensagem("O armazenamento local está indisponível. Seus livros não serão mantidos após fechar a página.");
            return [];
        }

        if (!conteudo) {
            return [];
        }

        let registros: any;
        try {
            registros = JSON.parse(conteudo);
        } catch (erro) {
            this.mostrarMensagem("Os dados salvos estão inválidos. Cadastre novamente seus livros para criar um novo acervo.");
            return [];
        }

        if (!Array.isArray(registros)) {
            this.mostrarMensagem("Os dados salvos estão em um formato inválido. Um novo acervo será iniciado.");
            return [];
        }

        const ids: number[] = [];
        const livros: Livro[] = [];
        registros.forEach((registro: any) => {
            const registroValido = registro
                && typeof registro.titulo === "string"
                && typeof registro.autor === "string"
                && typeof registro.editora === "string"
                && Number.isInteger(registro.ano)
                && registro.ano >= 1
                && registro.ano <= new Date().getFullYear()
                && Number.isInteger(registro.id)
                && registro.id > 0
                && ids.indexOf(registro.id) < 0;

            if (registroValido) {
                ids.push(registro.id);
                livros.push(new Livro(registro.titulo, registro.autor, registro.editora, registro.ano, registro.id));
            }
        });

        if (livros.length !== registros.length) {
            this.mostrarMensagem("Alguns dados salvos estavam inválidos e não foram carregados.");
        }
        return livros;
    }

    private persistir(): boolean {
        const registros = this._livros.exibirLivros().map(livro => ({
            id: livro.id,
            titulo: livro.titulo,
            autor: livro.autor,
            editora: livro.editora,
            ano: livro.ano
        }));

        try {
            localStorage.setItem(this._chaveArmazenamento, JSON.stringify(registros));
            return true;
        } catch (erro) {
            this.mostrarMensagem("Não foi possível salvar neste navegador. As alterações ficarão disponíveis somente enquanto esta página estiver aberta.");
            return false;
        }
    }
}
