# Portfólio — Marcus Natrielli

Repositório do site pessoal e portfólio desenvolvido com Next.js, React e TypeScript por [@InfiniteMarcus](https://github.com/InfiniteMarcus).

Acesse em produção: [marcusnatrielli.com](https://marcusnatrielli.com) (deploy na Vercel).

## Tecnologias

- **Next.js 16** (App Router + Turbopack)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **next-intl** (internacionalização PT-BR / EN-US)
- **react-icons**

## Pré-requisitos

- **Node.js** (v20+ recomendado)
- **Yarn**

## Como executar localmente

```bash
# Clonar o repositório
git clone https://github.com/InfiniteMarcus/my-portfolio-nextjs.git
cd my-portfolio-nextjs

# Instalar as dependências
yarn install

# Iniciar o servidor de desenvolvimento
yarn dev
```

Depois, abra [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `yarn dev` | Inicia o servidor de desenvolvimento com Turbopack |
| `yarn build` | Gera o build otimizado de produção |
| `yarn start` | Executa o servidor de produção após o build |
| `yarn lint` | Executa a verificação de lint com ESLint |

## Estrutura principal

- `src/app/[locale]/` — rotas e páginas (`/` home, `/projetos`, `/eventos`)
- `src/sections/` — seções da página inicial
- `src/components/` — componentes de interface reutilizáveis
- `src/data/` — dados de perfil, projetos, experiência, eventos e habilidades
- `texts/` — arquivos de tradução (`pt-BR.json` e `en-US.json`)
