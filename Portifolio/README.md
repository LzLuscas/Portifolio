# Portfólio — Lucas Oliveira

Site estático do portfólio pessoal organizado por tecnologia, com servidor local e **Live Reload** (sem dependências externas).

## Estrutura do Projeto

```text
Portifolio/
├── index.html                  # Estrutura semântica HTML5
├── css/
│   └── styles.css              # Estilos customizados, grid, animações e scrollbar
├── js/
│   ├── tailwind-config.js      # Configuração de tema e fontes do Tailwind CDN
│   ├── main.js                 # Ponto de entrada (ES Modules)
│   ├── data/
│   │   └── stack.js            # Catálogo de tecnologias exibidas na seção Stack
│   └── modules/
│       ├── clipboard.js        # Cópia de e-mail e toast de feedback
│       ├── gallery.js          # Lightbox da galeria de telas
│       ├── modal.js            # Modal de resumo técnico do case Konbimo
│       ├── navigation.js       # Menu mobile (hambúrguer)
│       ├── reveal.js           # Animações de revelação no scroll
│       ├── spoiler-demo.js     # Demo interativa de proteção anti-spoiler
│       ├── stack.js            # Renderização e filtros da Stack técnica
│       └── theme.js            # Alternância e persistência do tema claro/escuro
├── assets/
│   ├── docs/                   # Documentos (currículo)
│   └── images/                 # Imagens de perfil, demos e galeria
├── server.js                   # Servidor HTTP local com Live Reload
└── package.json
```

## Como rodar localmente

Requer **Node.js** instalado. No terminal, dentro da pasta `Portifolio`:

```bash
npm run dev
```

Depois, abra no navegador:

```text
http://localhost:3000
```

Qualquer alteração salva em `index.html`, `css/`, `js/` ou `assets/` recarrega a página automaticamente no navegador.

> Alternativa sem `npm`: `node server.js` (ou `python -m http.server 3000`).
