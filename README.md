# Cadastro de livros

Aplicação web simples para cadastrar e organizar uma coleção pessoal de livros.

## Funcionalidades

- Cadastrar livros com título, autor(a), editora e ano de publicação.
- Validar os campos obrigatórios e o ano informado.
- Buscar livros por título, autor(a) ou editora.
- Editar e excluir livros cadastrados.
- Salvar os dados no `localStorage` do navegador, mantendo a coleção após recarregar a página.

Os dados ficam armazenados somente no navegador e dispositivo usados. Não há servidor ou sincronização entre dispositivos. O Bootstrap é carregado por CDN, então a página precisa de conexão com a internet para aplicar seus estilos.

![Tela do cadastro de livros](docs/site.png)

## Como executar

É necessário ter Node.js e npm instalados.

```bash
npm install
npm start
```

O comando compila o TypeScript e inicia o servidor local com recompilação automática. O navegador abrirá a aplicação em `app/`.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm start` | Compila o projeto e inicia o servidor com recompilação automática. |
| `npm run servidor` | Compila o projeto e inicia o servidor local. |
| `npm run build` | Compila o TypeScript uma vez para `app/js/`. |
| `npm run compilar` | Mantém o compilador observando alterações nos arquivos TypeScript. |

## Estrutura

```text
app/
├── index.html
├── styles.css
└── ts/
    ├── app.ts
    ├── controllers/
    ├── models/
    └── views/
docs/
└── site.png
```

O código TypeScript está organizado em modelos, controlador e visualização. A página usa Bootstrap 5 para o layout e SystemJS para carregar o JavaScript gerado pelo compilador.
