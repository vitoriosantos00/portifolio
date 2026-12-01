# Modelos de componentes

Trechos prontos para copiar e colar no `index.html`. Substitua os textos entre colchetes.

## Card de projeto

Cole dentro de `<div class="projects" data-projects>`, antes do card "Espaço para novos projetos".

Categorias aceitas em `data-category` (pode combinar várias, separadas por espaço):
`web` · `banco` · `dados` · `automacao` · `bi` · `seguranca` · `gestao`

```html
<article class="project-card reveal" data-category="web dados"
         data-demo="https://[endereco-da-demonstracao]"
         data-repo="https://github.com/[usuario]/[repositorio]">
    <figure class="media media--landscape project-card__media">
        <img src="assets/images/projects/[nome-do-arquivo].webp" alt="[Descrição da imagem]"
             width="1200" height="800" loading="lazy" decoding="async">
        <span class="media__placeholder" aria-hidden="true">
            <svg class="media__icon"><use href="#i-web"/></svg>
            <span class="media__label">Imagem do projeto</span>
            <span class="media__path">projects/[nome-do-arquivo].webp</span>
        </span>
    </figure>
    <div class="project-card__body">
        <p class="project-card__context">[Organização ou contexto]</p>
        <h3 class="project-card__title">[Nome do projeto]</h3>
        <p class="project-card__desc">[Descrição curta, em uma ou duas frases.]</p>
        <ul class="tags" aria-label="Tecnologias">
            <li>[Tecnologia 1]</li><li>[Tecnologia 2]</li>
        </ul>
        <div class="project-card__actions" data-project-actions>
            <button class="text-button" type="button" data-project-open>
                Ver detalhes <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>
            </button>
        </div>
    </div>
    <template data-project-details>
        <dl class="project-detail">
            <div><dt>Contexto</dt><dd>[Onde e quando o projeto foi feito.]</dd></div>
            <div><dt>Problema abordado</dt><dd>[Qual problema o projeto resolve.]</dd></div>
            <div><dt>Solução implementada</dt><dd>[Como foi resolvido.]</dd></div>
        </dl>
    </template>
</article>
```

- Deixe `data-demo=""` ou `data-repo=""` vazios para não exibir esses botões.
- Ícones disponíveis para o placeholder: `#i-web`, `#i-code`, `#i-database`, `#i-flow`, `#i-chart`, `#i-loop`, `#i-shield`, `#i-kanban`, `#i-layers`, `#i-image`.

## Item da galeria

Cole dentro de `<div class="gallery" data-gallery="principal">` (ou `data-gallery="softeam"`).

```html
<figure class="gallery__item gallery__item--wide">
    <button class="media gallery__trigger" type="button" disabled>
        <img src="assets/images/gallery/[arquivo].webp" alt="[Descrição da foto]"
             width="1200" height="800" loading="lazy" decoding="async">
        <span class="media__placeholder" aria-hidden="true">
            <svg class="media__icon"><use href="#i-image"/></svg>
            <span class="media__label">[Rótulo]</span>
            <span class="media__path">gallery/[arquivo].webp</span>
        </span>
    </button>
    <figcaption class="gallery__caption">[Legenda exibida na visualização ampliada]</figcaption>
</figure>
```

Modificadores de formato: `gallery__item--wide` (horizontal), `gallery__item--tall` (vertical), os dois juntos (destaque grande) ou nenhum (quadrado). O atributo `disabled` é removido automaticamente quando a imagem carrega.

## Etapa na linha do tempo da SofTeam

Cole dentro de `<ol class="timeline">`, na ordem cronológica.

```html
<li class="timeline__item reveal">
    <div class="timeline__marker" aria-hidden="true"></div>
    <div class="timeline__card">
        <p class="timeline__chapter">[Área]</p>
        <p class="timeline__period"><time datetime="AAAA-MM">[Mês. AAAA]</time> — atual</p>
        <h3 class="timeline__role">[Cargo]</h3>
        <ul class="timeline__tasks">
            <li>[Atividade]</li>
        </ul>
    </div>
</li>
```

Acrescente `timeline__item--major` à classe do `<li>` para destacar cargos de maior responsabilidade.

## Curso ou certificação

Cole dentro do `<ul class="certs">` de "Cursos e qualificações".

```html
<li class="cert">
    <p class="cert__title">[Nome do curso]</p>
    <p class="cert__meta">[Instituição] · <time datetime="AAAA-MM">[Mês. AAAA]</time></p>
</li>
```
