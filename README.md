# Catálogo Pokémon — Tarefa 8

Aplicação React responsiva que consulta a [PokéAPI](https://pokeapi.co/) para mostrar informações de Pokémon por nome ou número. Este é o projeto final da sequência de atividades acadêmicas.

## Acessar online

- **Aplicação:** DEPLOY_URL
- **Código-fonte:** https://github.com/michel-aluno/tarefa-8

## Telas

### Desktop

![Página inicial em desktop](screenshots/desktop.png)

### Mobile

![Página inicial em celular](screenshots/mobile.png)

## Funcionalidades

- Três páginas: Início, Buscar e Sobre, com navegação pelo React Router.
- Busca de Pokémon por nome em inglês ou número, com imagem, tipos, altura e peso.
- Mensagens de carregamento, falha na conexão e resultado não encontrado.
- Alternância entre tema claro e escuro com preferência salva no navegador.
- Layout responsivo com Tailwind CSS.
- Redirecionamento de rotas da SPA configurado em `vercel.json`.

## Tecnologias

React, JavaScript, Vite, React Router DOM, Tailwind CSS e PokéAPI.

## Executar localmente

É necessário ter Node.js e npm instalados e acesso à internet para consultar a API.

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal. Para gerar e conferir a versão de produção:

```bash
npm run build
npm run preview
```

## Organização

- `src/pages`: páginas associadas às rotas.
- `src/components`: interface e layout reutilizáveis.
- `src/services`: consulta à API.
- `src/contexts`: estado compartilhado do tema.
- `src/hooks`: acesso ao contexto do tema.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado permite que outras pessoas usem a aplicação e vejam o resultado do trabalho. A documentação mostra o objetivo, as tecnologias, as funções e como executar o código. O README aparece logo na página principal do repositório; por isso, ajuda um recrutador a entender rapidamente o projeto e decidir se vale explorar o código e a aplicação.
