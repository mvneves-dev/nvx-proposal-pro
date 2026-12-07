# NVX Proposal Pro

Gerador estático de propostas comerciais e orçamentos em formato A4, com edição no navegador e exportação em PDF.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deploy-222?logo=githubpages&logoColor=white)](https://pages.github.com/)

**Demo:** [mvneves-dev.github.io/nvx-proposal-pro](https://mvneves-dev.github.io/nvx-proposal-pro/)

## Sobre o projeto

O NVX Proposal Pro facilita a criação de propostas comerciais e orçamentos com apresentação consistente em papel A4. O aplicativo funciona inteiramente no navegador, sem depender de Word, Canva ou backend pago. Os rascunhos e assinaturas ficam no armazenamento local do navegador; não há envio de dados para um servidor da aplicação.

## Funcionalidades

- Criação, seleção, duplicação e exclusão de múltiplos rascunhos armazenados localmente.
- Edição de dados do projeto, emissor, cliente, itens, condições financeiras e termos.
- Preview A4 ao vivo com os temas NVX Gold, Minimal Light e Executive Dark.
- Cálculo dinâmico de subtotal, desconto percentual ou fixo, impostos e parcelas.
- Assinatura desenhada no navegador com Canvas.
- Exportação para PDF pela impressão do navegador, com layout A4 dedicado.
- Importação e exportação de propostas em JSON para backup e transferência.

## Destaques de engenharia

- **Canvas nítido:** o pad dimensiona o buffer do canvas usando `devicePixelRatio`, captura eventos de ponteiro e salva o traço como PNG via `toDataURL`.
- **Impressão A4:** as regras `@page` e `@media print` removem a interface do editor e definem a página em A4. `print-color-adjust: exact` preserva as cores do tema na impressão compatível.
- **Estado local:** os rascunhos são mantidos juntos em uma estrutura persistida em `localStorage`, sob a chave `nvx-proposal-pro-v1`.
- **Cálculos previsíveis:** subtotal, desconto, imposto e parcelas são calculados em funções puras. Os valores são formatados em reais com `Intl.NumberFormat` e locale `pt-BR`.
- **Publicação sem backend:** Vite gera arquivos estáticos e o GitHub Actions publica o diretório `dist` no GitHub Pages.

## Estrutura do projeto

```text
src/
├── components/       # Barra superior, editor, pad e preview A4
├── data/             # Proposta inicial de exemplo
├── hooks/            # Estado e persistência dos rascunhos
├── types/            # Modelos TypeScript
├── utils/            # Cálculos e formatação monetária
├── App.tsx           # Composição e layout responsivo
└── index.css         # Interface, temas e impressão
```

## Como rodar localmente

Requer Node.js 20 ou superior e npm.

```bash
git clone https://github.com/mvneves-dev/nvx-proposal-pro.git
cd nvx-proposal-pro
npm install
npm run dev
```

Para gerar a versão de produção localmente:

```bash
npm run build
```

O Vite grava o site compilado no diretório `dist/`.

## Deploy e autoria

O workflow em `.github/workflows/deploy.yml` executa em pushes para `main` e também pode ser iniciado manualmente pela aba **Actions**. Ele instala as dependências, compila o projeto e publica `dist/` no GitHub Pages. O caminho-base do Vite está configurado para `/nvx-proposal-pro/`.

Desenvolvido por [Marcus Vinícius Neves](https://github.com/mvneves-dev).
