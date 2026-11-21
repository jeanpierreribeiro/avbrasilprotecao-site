# AV Brasil Proteção — site (V3)

Site estático (HTML, CSS e JS clássicos, sem build), publicado na Vercel sem código de acesso. Conteúdo: a V3 do protótipo 02 (reunião de 10/11/2026), aberta na raiz do endereço.

- `index.html` · `css/` · `js/` (`config.js` guarda os dados pendentes `{{…}}`: WhatsApp, links de login, rastreamento, app etc.) · `assets/` · `design-system/` (tokens e componentes usados pela página).
- Origem: `prototipo-02/variacao-v3/` na pasta do projeto (o `index.html` lá é gerado por `node _build/build.mjs`). Ao copiar uma versão nova para cá, troque `../../design-system/` por `design-system/` no `index.html`.

## Buscadores
Por enquanto o site está **fora do Google**: `robots.txt` (Disallow), `X-Robots-Tag` em `vercel.json` e `<meta name="robots">` no `index.html`. Para liberar quando o domínio próprio estiver ligado: apagar o `robots.txt` (ou trocar por `Allow: /`), tirar o `X-Robots-Tag` do `vercel.json` e a meta `robots` do `index.html`.

## Publicar
Projeto Vercel ligado a este repositório (Framework Preset: Other, sem build). Cada push na `main` publica em produção.
