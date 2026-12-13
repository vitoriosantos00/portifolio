# Portfólio — Antônio Vitório Silva dos Santos

Portfólio profissional de **Antônio Vitório**, estudante de Engenharia de Computação na Universidade Federal de Sergipe (UFS), com experiência em desenvolvimento de software, engenharia, arquitetura e análise de dados, automação e gestão.

## Objetivo

Apresentar a trajetória profissional, acadêmica, técnica e de liderança em uma página única, leve e acessível, que mostra não só as tecnologias utilizadas, mas também como o profissional organiza processos, desenvolve soluções e trabalha com pessoas.

Conceito central: **tecnologia, dados e gestão orientados à construção de soluções.**

## Tecnologias utilizadas

- HTML5 semântico
- CSS3 (Grid, Flexbox, `clamp()`, variáveis CSS)
- JavaScript puro, sem bibliotecas
- SVG (monograma, ícones e elementos gráficos)
- Hospedagem estática na Vercel (compatível com GitHub Pages, Netlify e outras)

Não há backend, banco de dados, APIs externas, cookies, analytics nem frameworks. As fontes são auto-hospedadas, então nenhuma requisição sai para serviços de terceiros.

## Identidade visual

**Conceito:** *Engineering meets strategy*: a conexão entre engenharia, dados e gestão, traduzida em linhas de grade, nós e conexões sutis.

| Papel | Cor | Uso |
|---|---|---|
| Azul-marinho | `#14243A` | Identidade, seções de destaque, footer |
| Azul intermediário | `#243B55` | Superfícies secundárias |
| Verde-azulado | `#35A6A0` | Detalhes, nós, marcadores (decorativo) |
| Verde-azulado escuro | `#1F7A75` | Textos e links em verde sobre fundo claro (contraste acessível) |
| Verde suave | `#A8D6D0` | Realces sobre fundo escuro |
| Off-white | `#F5F6F4` | Fundo geral |
| Grafite | `#1D2936` | Texto principal |

- **Tipografia:** Space Grotesk (títulos) e Inter (textos), ambas sob licença SIL OFL e servidas a partir de `assets/fonts/`.
- **Monograma AV:** um traço contínuo que forma o Λ e o V compartilhando a diagonal central, com nós verde-azulados nos vértices (referência a redes e fluxos de dados).

Arquivos da marca em `assets/logo/`:

| Arquivo | Uso |
|---|---|
| `monograma-fundo-claro.svg` | Monograma para fundos claros |
| `monograma-fundo-escuro.svg` | Monograma para fundos escuros |
| `assinatura.svg` / `assinatura-fundo-escuro.svg` | Assinatura completa (monograma + nome + identificação) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Ícones do navegador e de atalho no celular |

## Arquitetura

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura semântica, conteúdo, sprite de ícones SVG |
| `css/identidade-visual.css` | Cores, fontes, espaçamentos, bordas, sombras, movimento (**único lugar para mudar a aparência**) |
| `css/style.css` | Layout e componentes, mobile-first |
| `css/responsive.css` | Media queries (tablet, notebook, desktop, monitores grandes, impressão) |
| `js/script.js` | Menu mobile, seção ativa, placeholders de imagem, galeria ampliada, filtros e modal de projetos, links configuráveis |
| `vercel.json` | Headers de segurança e cache |
| `robots.txt`, `sitemap.xml` | SEO |

## Estrutura de pastas

```text
antonio-vitorio-portfolio/
├── index.html
├── README.md
├── vercel.json
├── robots.txt
├── sitemap.xml
├── css/
│   ├── identidade-visual.css
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
├── assets/
│   ├── og-image.png          (imagem de compartilhamento em redes)
│   ├── fonts/                (Space Grotesk e Inter + licenças)
│   ├── logo/                 (monograma, assinatura, favicons)
│   ├── icons/
│   └── images/
│       ├── profile/
│       ├── projects/
│       ├── softeam/
│       ├── academic/
│       └── gallery/
└── docs/
    └── modelos-de-componentes.md
```

## Como executar localmente

O site é estático. Basta servir a pasta com qualquer servidor local:

```bash
# Python (já vem instalado na maioria dos sistemas)
cd antonio-vitorio-portfolio
python3 -m http.server 8000
# abra http://localhost:8000
```

Também funciona com a extensão *Live Server* do VS Code. Abrir o `index.html` direto (duplo clique) funciona na maior parte, mas um servidor local reproduz melhor o ambiente publicado.

## Como inserir fotografias

Os espaços de imagem já existem e mostram um placeholder com o nome do arquivo esperado. **Se você salvar a foto exatamente com o nome e na pasta indicados, ela aparece sozinha**, sem mexer no código.

1. Converta a imagem para **WebP** (ou AVIF). Ferramentas gratuitas: [Squoosh](https://squoosh.app).
2. Salve na pasta correspondente com o nome indicado no placeholder, por exemplo `assets/images/profile/foto-principal.webp`.
3. Abra o `index.html`, localize o `<img>` correspondente e ajuste o texto do atributo `alt` para descrever a foto real.

Se quiser usar outro nome de arquivo, altere também o `src` do `<img>`.

| Espaço | Arquivo esperado | Proporção recomendada |
|---|---|---|
| Foto principal (hero) | `profile/foto-principal.webp` | Vertical 4:5 (ex.: 800×1000) |
| Foto complementar (Sobre) | `profile/foto-secundaria.webp` | Vertical 4:5 |
| Foto institucional (TRE-SE) | `profile/foto-profissional.webp` | Horizontal 3:2 (ex.: 1200×800) |
| Painel e sistema (TRE-SE) | `projects/tre-dashboard-01.webp`, `projects/tre-sistema-01.webp` | Quadrada |
| Projetos | `projects/projeto-01.webp` … `projeto-07.webp` | Horizontal 3:2 |
| SofTeam | `softeam/evento-01.webp`, `equipe-01.webp`, `atividade-01.webp` | Livre |
| Formação | `academic/universidade-01.webp` | Horizontal 3:2 |
| Galeria | `gallery/imagem-01.webp` … `imagem-05.webp`, `academic/evento-academico-01.webp` | Livre |

Dicas:
- As imagens são recortadas com `object-fit: cover` e centralizadas um pouco acima do meio (`30%`) para preservar rostos. Prefira retratos com o rosto no terço superior.
- Mantenha cada arquivo abaixo de ~300 KB (largura máxima de 1600 px).
- **Galeria:** use `gallery__item--wide` (horizontal), `gallery__item--tall` (vertical), ambas (destaque grande) ou nenhuma (quadrada). As imagens só ficam clicáveis para ampliar depois que o arquivo existe.
- **TRE-SE:** publique apenas imagens autorizadas, sem dados internos ou pessoais.
- Não use fotos de banco de imagens como se fossem registros pessoais.

## Como adicionar projetos

Cada projeto é um `<article class="project-card">` dentro de `<div class="projects">` no `index.html`. Para adicionar:

1. Copie o modelo de `docs/modelos-de-componentes.md`, ou duplique um card existente.
2. Ajuste:
   - `data-category`: uma ou mais categorias separadas por espaço: `web`, `banco`, `dados`, `automacao`, `bi`, `seguranca`, `gestao`;
   - `data-demo` e `data-repo`: endereços `https://` da demonstração e do repositório. Se ficarem vazios, os botões não aparecem;
   - imagem, contexto, título, descrição e tecnologias (`<ul class="tags">`);
   - o conteúdo do `<template data-project-details>`, que aparece no modal "Ver detalhes" (problema abordado, solução implementada etc.).
3. Para remover um projeto, apague o `<article>` inteiro.

Comportamentos automáticos:
- O primeiro projeto visível ganha destaque em telas grandes.
- Filtros de categorias sem projetos são escondidos.
- O modal permite navegar entre os projetos visíveis (setas do teclado também funcionam).
- Quando houver projetos públicos suficientes, remova o card "Espaço para novos projetos".

## Como atualizar experiências

- **TRE-SE:** bloco `<article class="feature-exp">` na seção `#experiencia`.
- **Banco do Nordeste:** itens `<li class="exp-item">` em `<ol class="exp-list">`.
- **SofTeam:** itens `<li class="timeline__item">` em `<ol class="timeline">`. Acrescente `timeline__item--major` para destacar um cargo de maior responsabilidade. A linha do tempo alterna os lados automaticamente no desktop.
- **Resumo do topo:** a lista "Atualmente / SofTeam / Formação" logo abaixo da hero (`<dl class="hero__now">`).
- **Formação:** seção `#formacao`; para novo curso, copie um `<li class="cert">`.

Ao mudar de período (ex.: 10º → 11º), atualize em dois lugares: `hero__now` e o card de formação.

## Como atualizar tecnologias

Na seção `#tecnologias`, cada categoria é um `<section class="stack-group">` com itens:

```html
<li><strong>Nome</strong><span>Descrição curta e contextualizada.</span></li>
```

Por decisão de conteúdo, o site não usa barras, porcentagens nem níveis de proficiência.

## Como alterar os links

**LinkedIn e GitHub:** edite o objeto no início de `js/script.js`:

```js
const PERFIL = {
    linkedin: 'https://www.linkedin.com/in/seu-usuario/',
    github: 'https://github.com/seu-usuario'
};
```

Os links são aplicados automaticamente no contato e no rodapé. Enquanto estiverem vazios, o contato mostra "Em breve" e o rodapé omite o item. Apenas endereços `https://` são aceitos.

**E-mail, telefone e Instagram:** estão diretamente no `index.html` (seção `#contato` e rodapé), nos atributos `href` (`mailto:`, `tel:+55…` e `https://www.instagram.com/…`).

**Domínio:** se o endereço final for diferente de `https://antonio-vitorio-portfolio.vercel.app`, substitua-o em `index.html` (tags `canonical` e `og:*`), `robots.txt` e `sitemap.xml`.

## Como modificar a identidade visual

Edite somente `css/identidade-visual.css`:

- **Cores:** variáveis `--color-*`. Se trocar `--color-accent`, ajuste também `--color-accent-strong` (versão mais escura, usada em textos) e confira o contraste (mínimo 4.5:1) em [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).
- **Fontes:** coloque os arquivos `.woff2` em `assets/fonts/`, atualize os blocos `@font-face`, as variáveis `--font-heading` / `--font-body` e as tags `<link rel="preload">` no `index.html`.
- **Bordas, sombras, espaçamentos e animações:** variáveis `--radius-*`, `--shadow-*`, `--space-*`, `--duration-*`.

O monograma do site está no `<symbol id="av-mark">` no início do `index.html`; os arquivos em `assets/logo/` são versões avulsas.

## Como publicar na Vercel

1. **Crie um repositório no GitHub** (ex.: `antonio-vitorio-portfolio`), público ou privado.
2. **Envie os arquivos:**
   ```bash
   cd antonio-vitorio-portfolio
   git init
   git add .
   git commit -m "Portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/antonio-vitorio-portfolio.git
   git push -u origin main
   ```
   Alternativa sem terminal: no GitHub, use "Add file → Upload files" e arraste o conteúdo da pasta.
3. **Conecte à Vercel:** acesse [vercel.com](https://vercel.com), entre com a conta do GitHub, clique em **Add New → Project** e importe o repositório.
4. **Publique:** em *Framework Preset*, escolha **Other**. Deixe *Build Command* e *Output Directory* vazios e clique em **Deploy**. Em instantes o site estará em `https://NOME-DO-PROJETO.vercel.app`, já com HTTPS.
5. **Domínio personalizado (opcional):** em *Project → Settings → Domains*, adicione o domínio e siga as instruções de DNS. Depois, atualize o domínio no `index.html`, `robots.txt` e `sitemap.xml`.

A partir daí, todo `git push` na branch `main` publica uma nova versão automaticamente.

## Cuidados de segurança

- **Headers HTTP** (em `vercel.json`): Content-Security-Policy restritiva (somente recursos do próprio domínio, `frame-ancestors 'none'` contra clickjacking, `form-action 'none'`, `object-src 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (câmera, microfone, geolocalização desativados), HSTS e `Cross-Origin-Opener-Policy`.
- **CSP de reserva** via `<meta>` no `index.html` para hospedagens sem suporte a headers.
- **JavaScript:** sem `eval`, `new Function` ou `innerHTML`. Conteúdo dinâmico usa `textContent` e clonagem de nós do próprio HTML. URLs configuráveis são validadas (apenas `https://`).
- **Links externos** com `target="_blank" rel="noopener noreferrer"`.
- **Privacidade:** sem cookies, rastreamento, analytics ou fontes de terceiros. Endereço residencial não é publicado.
- **Ao adicionar conteúdo:**
  - não adicione `<script>` inline nem atributos `style="…"` ou `onclick="…"`: a CSP os bloqueia de propósito. Coloque estilos no CSS e comportamentos no `script.js`;
  - se precisar carregar algo de outro domínio (ex.: um vídeo), inclua o domínio na diretiva correspondente da CSP, tanto no `vercel.json` quanto no `<meta>`;
  - nunca publique tokens, senhas ou capturas com dados institucionais ou pessoais.

## Licenças

- Código e conteúdo: © Antônio Vitório Silva dos Santos.
- Fontes Space Grotesk e Inter: SIL Open Font License 1.1 (ver `assets/fonts/`).
