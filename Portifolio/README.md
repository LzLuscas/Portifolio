# Portfólio - Lucas Oliveira

Meu portfólio pessoal como Desenvolvedor Full Stack e Fundador do **Konbimo**, desenvolvido em HTML5, Tailwind CSS e JavaScript modular (ES Modules), sem necessidade de bundler ou dependências externas.

## O que você encontra no portfólio

- **Início (`#inicio`)**: minha apresentação, disponibilidade atual, acesso direto ao meu GitHub, ao Konbimo e download do meu currículo (`assets/docs/Curriculo_Lucas_Oliveira.docx`), além de um card de perfil com três marcos da minha trajetória (HUB Startup RJ/FAPERJ, pipeline LGPD e minha experiência na FAB).
- **Case Principal — Konbimo (`#konbimo`)**: estudo de caso completo da plataforma social e de rastreamento para fãs de anime, mangá e manhwa que fundei e desenvolvo:
  - Visão de **problema, solução e da minha atuação** como fundador, coordenador e desenvolvedor full stack;
  - **Demo interativa anti-spoiler**, onde dá para testar na prática o desbloqueio de texto e imagem com efeito blur;
  - Detalhes da **arquitetura** que utilizo (React 19, TypeScript, Vite, TanStack Query, FastAPI, Python 3.12, SQLModel, Alembic, Docker, Railway + Supabase e migração para AWS com S3, Lambda, SQS e Rekognition);
  - **Marcos e validação** (FAPERJ/HUB Startup RJ, registro de marca no INPI, Rio Innovation Week 2025/2026, HUB RJ Inova 2026 e métricas orgânicas no TikTok e Instagram);
  - **Galeria de telas** com visualização ampliada (lightbox) e **modal com resumo técnico** da evolução *BookNook → Konbimo*.
- **Outros Projetos (`#projetos`)**:
  - **Automação LGPD com OCR + LLM (Alerj)**: pipeline em Python que desenvolvi para identificação e tarjamento de dados pessoais em documento com mais de 600 páginas;
  - **BookNook**: estante virtual compartilhada de livros digitais que criei e que avançou pelas Fases 1 e 2 do HUB Startup RJ (FAPERJ) antes do pivot para o Konbimo.
- **Stack Técnica (`#stack`)**: lista interativa com as tecnologias que utilizo, filtráveis por categoria (*Todas*, *Backend & APIs*, *Frontend*, *Cloud & Dados* e *IA & Automação*).
- **Trajetória (`#trajetoria`)**: minha linha do tempo profissional (Konbimo, Alerj e Força Aérea Brasileira) ao lado da minha formação acadêmica (ADS na UNISUAM) e certificações (Senac Rio e AWS).
- **Contato (`#contato`)**: cópia rápida do meu e-mail com feedback em toast e links para o meu GitHub, Konbimo, LinkedIn, Instagram e TikTok.

## Funcionalidades da interface

- Alternância entre tema escuro e claro salva em `localStorage`;
- Menu mobile responsivo com fechamento por clique ou tecla `Esc`;
- Animações de revelação no scroll com `IntersectionObserver`;
- Lightbox na galeria com navegação por botões, clique fora ou setas do teclado (`←` / `→` / `Esc`).

## Estrutura de pastas

```text
Portifolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── tailwind-config.js
│   ├── main.js
│   ├── data/
│   │   └── stack.js
│   └── modules/
│       ├── clipboard.js
│       ├── gallery.js
│       ├── modal.js
│       ├── navigation.js
│       ├── reveal.js
│       ├── spoiler-demo.js
│       ├── stack.js
│       └── theme.js
├── assets/
│   ├── docs/
│   └── images/
├── server.js
└── package.json
```

## Como rodar localmente

Como o JavaScript utiliza ES Modules (`type="module"`), o projeto precisa ser servido via HTTP (e não aberto diretamente por `file://`).

Com **Node.js** instalado, entre na pasta `Portifolio` e rode:

```bash
npm run dev
```

Depois, acesse no navegador:

```text
http://localhost:3000
```

O servidor local em `server.js` já inclui **Live Reload**: qualquer alteração salva em `index.html`, `css/`, `js/` ou `assets/` atualiza a página automaticamente.

> Alternativa sem `npm`: `node server.js` ou `python -m http.server 3000`.
