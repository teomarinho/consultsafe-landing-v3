# ConsultSafe — Landing Page

Página institucional do **ConsultSafe**, plataforma de gestão do atendimento para clínicas e consultórios (uma solução **Medsafe**).

## Estrutura

```text
consultsafe-landing-v3/
├── index.html          # Marcação semântica e meta tags de segurança (CSP)
├── css/
│   └── styles.css      # Estilos organizados por seção e breakpoints responsivos
├── js/
│   └── main.js         # Revelação por scroll e contagem animada (IntersectionObserver)
└── assets/             # Logo, favicon, fotos e telas reais do produto
```

## Como rodar localmente

```bash
python -m http.server 5192 --bind 127.0.0.1
```

Abra `http://127.0.0.1:5192/` no navegador.

## Publicação

Publicado via GitHub Pages na branch `main`:
- https://teomarinho.github.io/consultsafe-landing-v3/
