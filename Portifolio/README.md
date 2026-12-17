# Portfólio — Lucas Oliveira

Site estático do portfólio pessoal com servidor local e **Live Reload** (sem dependências externas).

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

Requer **Node.js** instalado. No terminal, dentro da pasta `Portifolio`:

```bash
npm run dev
```

Depois, abra no navegador:

```text
http://localhost:3000
```

Qualquer alteração salva em `index.html`, `css/`, `js/` ou `assets/` recarrega a página automaticamente.

> Alternativa sem `npm`: `node server.js` (ou `python -m http.server 3000`).
