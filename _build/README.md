# Gerador das páginas de anúncio (/simular-protecao…)

Fica fora do deploy (`.vercelignore`). Só serve para gerar os `.html` da raiz.

```
node _build/lp.mjs .
```

- `lp.mjs` — conteúdo e marcação. Cada página é uma entrada em `PAGES` (slug = nome do arquivo e da rota). Comentários marcam a origem de cada texto (V3, Copy §x, NOVO, pedido do time).
- `data.mjs` — textos da página principal (V3), reaproveitados aqui. `build.mjs` — só lido como texto, para pegar os ícones (dicionário `P`); não é executado.
- `parceiros.json` — logos da REDE AV. `lp-art.mjs` — vetores antigos dos veículos do simulador (guardados; hoje o simulador usa as fotos `assets/img/veiculo-*`).
- CSS e JS das páginas de anúncio: `css/lp.css` e `js/lp.js` (editados direto). A página principal não carrega nenhum dos dois.
- Origem: cópia de `prototipo-02/variacao-v3/_build/` (pasta local), com o `lp.mjs` e o `lp-art.mjs` atualizados até 09/12/2026.
- Páginas: `simular-protecao` (genérica) e `simular-protecao-pesado` (só pesados, 10/12/2026: deriva da genérica; faixa de riscos própria com orçamento de exemplo e números com fonte; imagens novas `foto-miniaturas-pesados` e `risco-*`, geradas por IA, sem pessoas e sem marcas).
