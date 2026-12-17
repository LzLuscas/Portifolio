const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const ENTRY_FILE = 'index.html';
const BASE_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

const LIVE_RELOAD_SCRIPT = `
<script>
  (function () {
    const source = new EventSource('/__live-reload');
    source.addEventListener('reload', function () {
      window.location.reload();
    });
  })();
</script>
`;

const sseClients = new Set();

function broadcastReload() {
  for (const res of sseClients) {
    res.write('event: reload\ndata: now\n\n');
  }
}

let reloadTimer = null;
function scheduleReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(broadcastReload, 120);
}

function watchDirectory(dirPath) {
  try {
    fs.watch(dirPath, { recursive: true }, () => scheduleReload());
    return;
  } catch {
    // Fallback for platforms without recursive fs.watch support
  }

  try {
    fs.watch(dirPath, { recursive: false }, () => scheduleReload());
    for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        watchDirectory(path.join(dirPath, entry.name));
      }
    }
  } catch (err) {
    console.warn(`Aviso: não foi possível observar ${dirPath}: ${err.message}`);
  }
}

function setupWatchers() {
  const entryTarget = path.join(ROOT_DIR, ENTRY_FILE);
  if (fs.existsSync(entryTarget)) {
    try {
      fs.watch(entryTarget, { recursive: false }, () => scheduleReload());
    } catch (err) {
      console.warn(`Aviso: não foi possível observar ${entryTarget}: ${err.message}`);
    }
  }

  const watchedDirs = ['css', 'js', 'assets'];
  for (const dirName of watchedDirs) {
    const dirTarget = path.join(ROOT_DIR, dirName);
    if (fs.existsSync(dirTarget)) {
      watchDirectory(dirTarget);
    }
  }
}

function resolveSafePath(urlPathname) {
  const isEntryAlias =
    urlPathname === '/' ||
    urlPathname === '/index.html' ||
    urlPathname === '/portf_lio_lucas_oliveira.html';
  const cleanPath = isEntryAlias ? `/${ENTRY_FILE}` : urlPathname;

  let decoded;
  try {
    decoded = decodeURIComponent(cleanPath);
  } catch {
    return null;
  }

  const resolved = path.resolve(ROOT_DIR, '.' + decoded);
  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', 'http://localhost');

  if (reqUrl.pathname === '/__live-reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    res.write(': connected\n\n');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  const filePath = resolveSafePath(reqUrl.pathname);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Acesso negado.');
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado.');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Erro ao ler arquivo.');
        return;
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-store',
      });

      if (ext === '.html') {
        const html = data.toString('utf8');
        const injected = html.includes('</body>')
          ? html.replace('</body>', `${LIVE_RELOAD_SCRIPT}</body>`)
          : html + LIVE_RELOAD_SCRIPT;
        res.end(injected, 'utf8');
      } else {
        res.end(data);
      }
    });
  });
});

function startListening(port, retriesLeft = 10) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && retriesLeft > 0) {
      startListening(port + 1, retriesLeft - 1);
      return;
    }
    console.error('Erro ao iniciar servidor:', err.message);
    process.exit(1);
  });

  server.listen(port, '127.0.0.1', () => {
    setupWatchers();
    console.log('');
    console.log('  Portfólio rodando localmente com Live Reload:');
    console.log(`  > http://localhost:${port}`);
    console.log('');
    console.log('  Qualquer alteração em index.html, css/, js/ ou assets/ atualiza a página automaticamente.');
    console.log('  Pressione Ctrl+C para encerrar.');
    console.log('');
  });
}

process.on('SIGINT', () => {
  for (const res of sseClients) res.end();
  server.close(() => process.exit(0));
});

startListening(BASE_PORT);
