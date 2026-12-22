# pedrolou.dev

## Portfólio bilíngue · 21 de dezembro de 2026

**Egeu** é o design das 28 páginas do portfólio, baseado no tema Egeu Grafite do T3 Code. Abra [a página inicial](index.html) ou [a versão em inglês](en/index.html) diretamente no navegador.

### Gerar e verificar

```powershell
npm.cmd run build
```

O comando gera a Egeu na raiz, com links relativos, e em `public/`, com URLs limpas para a Vercel. Valida idiomas, metadados, âncoras, imagens, documentos e links internos. O build usa os módulos nativos do Node.js e os arquivos de mídia já preparados.

- `npm.cmd run check` repete a validação da raiz e de `public/`.
- `npm.cmd run preview:build` atualiza a raiz e gera o comparador local em `versoes/index.html`. As versões Índice, Galeria e Retrato ficam disponíveis apenas nas prévias.
- Após o build, `npm.cmd run test:browser` atualiza as prévias e testa a raiz, as duas línguas, páginas de projeto, vídeo, comparador e o pacote local de publicação. Requer Playwright acessível ao Node e Chromium. A variável opcional `CHROME_PATH` escolhe um Chrome instalado. As capturas ficam em `.experience-build/editions/`.

### Onde editar

| Conteúdo | Fonte |
| --- | --- |
| Perfil, carreira, sites, repositórios e notas | `src/editions/content.mjs` |
| Textos e evidências dos estudos de caso | `src/editions/projects.mjs` |
| Caminhos, idioma, tamanhos e imagens | `src/editions/context.mjs` |
| Página inicial, cabeçalho, rodapé e interação | `src/editions/egeu/` |
| Arquivo, notas e estudos | Marcação em `src/editions/inner.mjs`, visual em `src/editions/egeu/style.css` |
| Prévia local | `src/editions/compare.html` |
| Metadados, rotas e sitemap | `scripts/generate.mjs` |
| Currículos e cartões de compartilhamento | `scripts/resume.mjs` e `scripts/social.mjs` |

Os dois últimos scripts são opcionais e usam Playwright. A variável `CV_PHONE` inclui o telefone no currículo ao regenerar. Os PDFs e cartões atuais estão prontos em `uploads/`. Consulte [a origem das imagens e evidências](docs/redesign-minimalista.md) antes de atualizar o conteúdo. Os documentos HTML das rotas finais são gerados e os HTML antigos em `src/` ficaram fora do gerador.

<details>
<summary>Histórico anterior a dezembro de 2026</summary>

## Redesign profissional (29/11/2026)

Portfólio bilíngue voltado a recrutadores, clientes e parceiros. A página inicial é HTML estático, com uma identidade em azul-marinho, azul-cobalto e branco, tipografia Space Grotesk, fotografia real, projetos com resumos concisos, contribuições individuais, trajetória profissional e contato. Os estudos de caso e o arquivo de projetos usam a mesma identidade. FiveM Optimizer, Kyber Copilot e Estúdio Motion têm cases próprios bilíngues, com capturas de desenvolvimento/demonstração e reel de exemplo.

- Fonte bilíngue: src/index.html, src/projetos/ e src/notas/.
- Estilos: assets/professional.css para a home, assets/casebook.css para os detalhes.
- Movimento: Lenis 1.3.26 local e assets/professional-motion.js; entradas discretas, profundidade nas imagens e progresso de leitura. Toque nativo e preferência de movimento reduzido respeitados.
- Gerar as 20 páginas e sitemap: powershell -NoProfile -ExecutionPolicy Bypass -File scripts/gerar-idiomas.ps1 (ou pwsh -File scripts/gerar-idiomas.ps1).
- Validar e montar a saída pública: npm run build (no Windows, npm.cmd run build).
- A experiência React/Three.js e a hero anterior foram substituídas; seu código permanece como histórico, sem ser carregado pela home. O build publica apenas os arquivos necessários à versão atual.

O conteúdo histórico abaixo documenta versões anteriores; não é a arquitetura da home atual.
## Estrutura

```
src/                        FONTE bilíngue, é aqui que se edita
  index.html
  projetos/index.html
  projetos/didata.html
  projetos/kyber-crm.html
  projetos/brava.html
  notas/index.html

index.html                  gerado, português
projetos/*.html             gerado, português
en/index.html               gerado, inglês
en/projetos/*.html          gerado, inglês

assets/styles.css           tokens, layout, motion, breakpoints
assets/main.js              nav fixa, e só
assets/fonts/               woff2 auto-hospedados
uploads/                    imagens e currículos em PDF
imagens/                    originais em alta, fora do que é publicado
scripts/                    geração de idiomas, imagens, fontes e card social
```

## Como editar

**Edite `src/`, nunca os arquivos gerados.** Depois rode:

```powershell
.\scripts\gerar-idiomas.ps1
```

Ele produz as sete páginas em cada idioma (14 no total). Um arquivo gerado que você editar à mão é
sobrescrito na próxima execução.

Cada fonte declara título, descrição e texto alternativo social nos dois
idiomas, em atributos do `<html>`:

```html
<html lang="pt" data-title-pt="…" data-title-en="…"
      data-desc-pt="…" data-desc-en="…"
      data-ogalt-pt="…" data-ogalt-en="…">
```

E cada trecho bilíngue vive em pares:

```html
<span data-i18n="pt">Texto</span><span data-i18n="en" lang="en">Text</span>
```

O gerador mantém um e descarta o outro, ajusta a profundidade dos caminhos
relativos (inclusive dentro de `srcset`), reescreve canonical, `hreflang`,
Open Graph e o idioma do JSON-LD, troca o seletor de idioma por links entre
as duas URLs e aponta o currículo para o PDF do idioma certo.

`src/` está em `Disallow` no `robots.txt`: é fonte, não página.

O `sitemap.xml` sai do mesmo script. Era escrito à mão e ficou defasado
três vezes seguidas, uma por página nova; agora não há como acrescentar
rota sem que ele acompanhe. O `lastmod` vem da data de alteração da
**fonte**, não do arquivo gerado, senão toda execução anunciaria que o
site inteiro mudou.

## Rodar localmente

```bash
npx serve -l 4321 .
```

## Sistema de design

**Direção: "prova de gravura".** Papel creme, tinta azul, Spectral para
títulos, IBM Plex Sans para texto, IBM Plex Mono para metadados. Fios de
1px em três pesos, nada de sombra pesada, nada de canto arredondado
exceto onde já existia.

**Escala tipográfica.** Oito degraus (`--t-micro` a `--t-hero`), e nada
fora deles. A versão anterior usava 24 combinações de tamanho/peso/família
ajustadas à mão, com passos imperceptíveis (14 e 14.5, 10.5 e 11).

**Espaçamento.** Base 4px, de `--s-1` a `--s-10`. Sem valores avulsos.

**Cor.** Todo token de texto passa WCAG AA no tamanho em que é usado.
Os dois cinzas mais claros do design original (`#6A6B7A` em 4.40:1 e
`#9A9AA8` em 2.32:1) foram removidos.

## Decisões que valem explicação

**Os algarismos romanos saíram do topo das seções.** Antes eram uma
etiqueta pequena repetida acima de cada título, cinco vezes, que é
exatamente o ritmo de template que este projeto não quer. Agora são
fólios: algarismo grande em Spectral itálico pendurado na margem
esquerda, alinhado à primeira linha do título. Cada seção ganhou um
`<h2>` de verdade, o que também conserta a hierarquia de headings, que
antes pulava de `h1` para `h3`.

**Véu de papel no hero.** A `hero.jpeg` é clara só no terço central
(luminância medida: 0.76 no centro contra 0.14-0.23 nas bordas). Sem
tratamento, o texto tinta ficava refém de onde a viewport corta a foto.
Um gradiente radial creme atrás do bloco do título resolve isso e deixa
o nome legível em qualquer recorte.

**`/notas` existe porque nada aqui mudava sem redesenhar o site.** Era o
padrão que os cinco portfólios do benchmark tinham e este não: um lugar
onde coisa nova aparece sozinha. As cinco primeiras notas não são texto
novo, são texto desenterrado: estavam dentro dos estudos de caso, que
alguém só lê se abrir a página inteira. Cada nota é uma coisa que quebrou
e a regra que sobrou dela, em menos de trezentas palavras, com a origem
citada. Se precisar de mais, vira estudo de caso, e a nota vira o resumo
dele.

As cinco são datadas do mesmo dia, e a página diz isso na abertura em vez
de fingir publicação espaçada.

**A home mostra quatro projetos, não todos.** Ela tinha doze telas de
rolagem em mobile, e os dois blocos que menos pesavam na primeira
impressão eram a carteira de clientes e o índice dos projetos menores.
Os dois foram para `/projetos/`, que ainda ganha o que a home não
comportava: as três chamadas de estudo de caso lado a lado, e o motivo
de o `gerador-curriculo` e o TCC não estarem na home, que é não terem
usuário além de mim. A home caiu para dez telas e sete.

**Três famílias de layout em Projetos.** Antes eram três grades de
células iguais em sequência (5 serviços, 3 cards, 3 minis), o que achata
tudo. Agora: placa em destaque para o Didata, faixa invertida de largura
total para o Kyber CRM com os números em display, dupla assimétrica para
Premium e Brava, e índice em linhas para os três menores. Serviços virou
lista editorial com nota à direita, em vez de células vazias.

**Listas de stack sem pontinho.** Os separadores `·` viraram fios de 1px
gerados em CSS. Uma linha com nove pontos do meio lê como ruído.

## Idioma

Cada idioma tem a própria URL, o próprio `canonical` e o próprio Open
Graph. `hreflang` cruzado entre os dois, com `x-default` no português.

| | português | inglês |
|---|---|---|
| home | `/` | `/en/` |
| projetos | `/projetos/` | `/en/projetos/` |
| notas | `/notas/` | `/en/notas/` |
| Didata | `/projetos/didata` | `/en/projetos/didata` |
| Kyber CRM | `/projetos/kyber-crm` | `/en/projetos/kyber-crm` |
| Brava | `/projetos/brava` | `/en/projetos/brava` |

Antes os dois idiomas viviam na mesma URL, escondidos por CSS. O Google
indexava texto misturado, o DOM tinha o dobro do necessário e não havia
link em inglês para mandar a um recrutador de fora. Cada página perdeu
cerca de 30% do peso na separação.

O seletor virou dois links, com `aria-current` no idioma ativo. Não
depende de JavaScript.

**Os dados estruturados também têm idioma.** JSON-LD não aceita
`<span data-i18n>` dentro, então a fonte traz um bloco por idioma, marcado
com `data-lang`, e o gerador fica com o do idioma pedido. Antes disso as
páginas em inglês anunciavam `headline`, `description` e trilha em
português, o que anula o `hreflang`: o Google lia um idioma diferente do
que a página declarava ser.

**Sem barra no fim.** A Vercel roda com `trailingSlash: false`, então
`/projetos/` e `/en/` respondem 308 para a versão sem barra. Canonical,
`hreflang`, `og:url`, sitemap e links internos apontavam para essas URLs
que redirecionam. Só a raiz mantém a barra, porque o domínio sozinho não
é URL.

## Motion

As entradas por scroll usam `animation-timeline: view()` nativo, dentro
de um `@supports`. Não há listener de scroll, observer nem trabalho na
main thread, e só `transform` e `opacity` são animados. O fio de cada
seção se desenha num pseudo-elemento, não no container, senão o título
seria esticado junto.

A única coisa que ainda depende de JavaScript é a nav fixa: aparece
quando a rolagem passa 75% da altura do hero, com a altura medida uma vez
e recalculada no `resize`, então o handler não toca no layout.

`prefers-reduced-motion` desliga tudo.

## Acessibilidade

- 182 elementos com texto auditados, zero reprovações de contraste AA.
- Hierarquia `h1` a `h3` sem saltos.
- Skip link, `:focus-visible` visível, landmarks, `aria-pressed` no
  seletor de idioma (PT/EN em texto, sem imagem externa).
- Sem overflow horizontal em 320, 375, 768, 1024, 1280 e 1440px.

## Deploy

Qualquer host estático. Na Vercel, basta apontar para a raiz, sem comando
de build e sem diretório de saída.

## Estudos de caso

`projetos/kyber-crm.html` segue a estrutura que a pesquisa de portfólio
recomenda: problema, abordagem, como foi resolvido, a decisão de projeto
que vale contar, e os números. A seção IV (não enviar mensagem
automaticamente) ganha a placa invertida de propósito: é o trecho que
mostra critério, não habilidade, e é o mais forte da página.

O layout reaproveita as classes da home (`head`, `svc`, `figures`,
`stack`, `btn`), então um segundo estudo de caso é só marcação nova.

`projetos/brava.html` é o terceiro. O servidor Brava foi feito por um time
de três, então o case declara o recorte logo na primeira seção: cobre o
painel, a API e a integração, e diz explicitamente que os scripts de jogo
em Lua não são meus. Sem esse recorte, o case leria como se o servidor
inteiro fosse.

A placa invertida dele é a decisão de renderizar `—` onde o dado não
existe, em vez de cair no dado de exemplo. Três indicadores do produto
continuam assim, e o case diz quais e por quê.

Os três cases têm data de atualização no rodapé. Case sem data envelhece
em silêncio: o status do Didata ficou meses dizendo "cobrança em
implementação" com o produto já vendendo plano, e nada no site indicava
que aquele texto era velho.

## Conteúdo que falta

Itens identificados na análise que dependem de dado real e por isso não
foram inventados:

- **Números do Didata.** O Kyber CRM tem oito figuras em display; o
  Didata não tem nenhuma. Professores ativos, materiais gerados ou
  escolas. Ainda não existem, e o próprio `PRODUCT.md` do Didata proíbe
  prova social fabricada, então o card fica sem figuras até haver dado.
## Screenshot do CRM

`uploads/kyber-crm.png` é a Central do dia com os dados sensíveis
destruídos por mosaico, não por desfoque: o desfoque leve deixava texto
grande e em negrito ainda legível.

O que foi coberto, e por quê:

| Região | Expunha |
|---|---|
| Valores dos 5 indicadores | MRR, caixa, a receber, a pagar |
| Fila do dia, duas faixas | Nomes de cliente, CNPJ, telefone, um CPF citado |
| Leitura do dia | Nomes de cliente e valores |

O que ficou legível de propósito: a navegação com os treze módulos, os
títulos dos painéis e a estrutura da tela. É o que comunica a amplitude
do sistema sem entregar nada de cliente.

A base cortada ao meio foi removida no recorte (944px para 790px), então
o quadro fecha numa borda limpa.

O script está em `scripts/blur-crm.ps1` caso precise refazer com uma
captura nova.
## A carteira de clientes

Quatro sites de negócio local listados soltos leriam como bico. O que os
torna dignos de aparecer é que saem todos de um padrão escrito, então o
padrão ganha peso igual ao registro, lado a lado.

O padrão foi extraído dos READMEs dos próprios repositórios: HTML
estático sem build, fontes self-hospedadas, WebP otimizado, SEO completo
(canonical, Open Graph, JSON-LD, sitemap), contraste AA, foco visível,
teste a 375px, e o domínio registrado no nome do cliente. Esse último é
o item que quase nenhuma agência pequena faz.

Os quatro domínios foram conferidos e respondem 200:

| Cliente | Domínio |
|---|---|
| Ela Bela | elabelaestetica.com.br |
| Infinita Saúde | infinitafisio.com.br |
| Jordanna Santos | jordannasantostecnica.com.br |
| Encanto Gourmet | encantogourmetbuffet.com.br |

O README do `infinitasaude` ainda diz que o site vive em
`infinitasaude.vercel.app`. Ele já migrou para `infinitafisio.com.br`,
vale corrigir lá.

## Números verificados

As figuras do estudo de caso não são estimativa:

- **70 ferramentas MCP**: contadas no servidor MCP do Kyber CRM ao vivo.
- **32 migrations**: `supabase/migrations`, de `0001_schema.sql` a
  `0032_prospeccao_instagram.sql`.

O texto do card do Didata vem do `PRODUCT.md` do próprio repositório
(currículo BR verificável, correção por foto, memória da turma, e a
regra de que a IA sugere e o professor confirma), não de paráfrase.

## Imagens

Tudo que é exibido está em WebP, redimensionado para o dobro do maior
tamanho que ocupa na tela. Carregar 1440px numa imagem que renderiza a
522px é pagar quatro vezes por pixel que ninguém vê.

| Arquivo | Antes | Depois | |
|---|---|---|---|
| `hero.webp` | 760 KB | 326 KB | 57% |
| `didata.webp` | 1,4 MB | 96 KB | 93% |
| `kyber-crm.webp` | 159 KB | 57 KB | 64% |
| `pedro.webp` | 126 KB | 31 KB | 76% |
| `brava-dashboard.webp` | 159 KB | 28 KB | 83% |

**2,6 MB para 537 KB, 79% menor.** Conferido ampliando as capturas 2x
antes de trocar: o texto da barra lateral do CRM, que é pequeno, claro e
sobre fundo escuro, saiu sem artefato.

`pedro.jpg` continua no repositório porque é o `og:image`, e o suporte a
WebP em cartão social ainda é irregular fora do navegador. Ela não é
carregada pela página.

Para refazer com capturas novas: `scripts/otimizar-imagens.ps1`.

## Fontes

Sete arquivos woff2 auto-hospedados, com `font-display: swap` e
`unicode-range` separando latin de latin-ext, então uma página sem
acento fora do latin básico nunca baixa o segundo.

Spectral 700 foi removido: era usado num lugar só, o nome do projeto em
destaque, e custava 22,5 KB na home. Passou para 600, que é o peso de
todos os outros títulos. A largura renderizada do título não mudou.

## Pendências

Duas, cada uma bloqueada por um motivo verificado, não suposto:

**Bio, localização e link no perfil do GitHub.** O token de `git push`
guardado nesta máquina tem escopo `gist, repo, workflow`. **Falta `user`**,
e sem ele `PATCH /user` responde 404. Não é falta de credencial, é falta
de escopo. Com `gh auth login` (que pede navegador, e por isso não roda
numa sessão não interativa):

```bash
gh api -X PATCH /user -f bio='Desenvolvedor full stack. Dois produtos próprios em produção.' -f location='Goiânia, Brasil' -f blog='https://www.pedrolou.dev'
```

Fixar `portfolio`, `gerador-curriculo` e `tcc20261` é só na interface, em
*Customize your pins*: a API REST não expõe, e a mutation GraphQL de
pinned items também precisa de escopo `user`.

O escopo `repo` cobriu o resto, e foi aplicado em 05/08/2026: `rep1`,
`CRUD-Agenda` e `lab-git-colaborativo-cmp2304` saíram do perfil, e o
`portfolio` ganhou descrição, link para `pedrolou.dev` e tópicos, que é
onde a falta de `blog` no perfil doía mais.

**Capturas do Didata por dentro.** A tela de correção e a de divergência
resolveriam o case sozinhas. Existem imagens em
`E:\Didata\docs\visual\telas\`, e elas **não servem**: o README do próprio
Didata diz que são *mockups* das telas previstas e que "a interface real em
produção segue o design system Didata". Publicá-las como captura de produto
seria prova fabricada, que é o que o `PRODUCT.md` do Didata proíbe e o que
este site inteiro se recusa a fazer. Nenhuma delas mostra correção ou
divergência, que são justamente as duas que o case pede.

A captura tem que sair da produção, e a prova fotografada precisa ser
sintética: prova real tem nome de aluno, que é dado de menor de idade.

## Currículo em PDF

`uploads/curriculo-pt.pdf` e `uploads/curriculo-en.pdf` **não são fonte**:
são cópia de `E:\curriculo\curriculos-gerados\_geral\`, que é onde os dados
reais moram, fora de versionamento público. O que mudou e como regerar está
em [docs/curriculo-conteudo.md](docs/curriculo-conteudo.md).

Eles eram a peça que mais contradizia o site: diziam "Fundador, Didata",
não citavam a Kyber, listavam o EduPlay e afirmavam ter validado o MVP com
usuários, que o estudo de caso do Didata desmente por escrito. Corrigidos
em 05/08/2026.

## Redesign de setembro de 2026

A direção atual é cinematográfica: preto, branco e tons de pedra, com a escultura de `imagens/hero-nova.jpeg` na hero. A cópia publicada fica em `uploads/hero-nova.jpeg`; os demais originais continuam ignorados pelo Git.

`assets/cinematic.css`, carregado depois de `assets/styles.css`, define a nova composição, tipografia, superfícies e adaptações para celular das 12 páginas. As descrições anteriores de papel e gravura documentam a versão antiga. Edite a fonte bilíngue em `src/` e regenere com `scripts/gerar-idiomas.ps1`, que agora resolve a raiz pela localização do próprio script.

Prévia somente neste computador: `python -m http.server 4322 --bind 127.0.0.1`.

## Interação experimental

A home usa `assets/experimental.css` e `assets/experimental.js`. A hero mostra a imagem original e sobrepõe uma superfície WebGL que revela pontos e contornos por cursor ou pelo botão **Revelar estrutura**. O efeito é derivado da luminosidade da imagem: não é reconstrução 3D nem mapa de profundidade.

O renderizador limita o buffer, interrompe a atualização quando a interação estabiliza e quando sai da tela, e conserva a imagem estática se WebGL falhar. A máscara de preenchimento das sombras está no shader e depende da imagem hero-nova; uma troca de imagem exige revisão.

Em telas largas, a galeria usa perspectiva e rolagem com área fixa. Em telas pequenas, sem JavaScript ou com movimento pausado/reduzido, os três projetos aparecem em sequência. **Pausar movimento** persiste na sessão. As imagens dos cases participam de uma transição nativa onde suportada; os links permanecem convencionais.

Para editar, continue usando `src/` e execute o gerador de idiomas. Os novos efeitos não exigem dependências externas.

## Redesign das seções (12/09/2026)

A home usa `assets/story.css` e `assets/story.js` abaixo da hero preservada: painéis de projetos, código aberto, apresentação clara, esfera SVG com competências expansíveis, depoimentos, trajetória expansível e contato. Movimento acompanha a rolagem e a abertura dos controles; observa reduced-motion e interrompe cálculos fora da tela. Conteúdo permanece acessível sem JavaScript.

Conferência de conteúdo: perfil público github.com/PedroLLou e manifests privados de didata, kyber-crm e brava-dashboard/web. A tecnologia exibida do dashboard Brava foi atualizada para React / TypeScript / Supabase conforme seu manifest. Dados operacionais e conteúdo confidencial não foram incorporados. Os projetos públicos gerador-curriculo e tcc20261 têm links para seus repositórios.

## Histórico: Atelier

A reconstrução integral abaixo da hero usa somente `assets/atelier.css` e `assets/atelier.js` como camada própria. As versões story/compact/visual-motion foram retiradas da página. A hero foi comparada antes/depois e mantida integralmente.

Interações: seleção de produtos com transição de perspectiva; escultura de 1.296 pontos com transformação entre fita, estrutura e onda; desenho de linhas no contato. As animações da escultura param após 4,5 segundos e voltam por interação; pausa fora da tela e em abas ocultas. A preferência de movimento reduzido é respeitada.

Conteúdo consultado: https://somoskyber.com.br/ e https://github.com/PedroLLou, além da listagem autenticada de repositórios. Aura, BRUMA e Casa Umbra são trabalhos do sócio de Pedro. Foram removidos do portfólio pessoal após correção de autoria pelo Pedro. Projetos comerciais privados usam apenas descrições apropriadas para o portfólio; nenhum dado operacional foi copiado.

## Histórico: continuidade com a hero

A home agora carrega `assets/stone.css` e `assets/stone.js` como sua camada própria. A versão Atelier foi retirada da página. A nova composição usa a mesma imagem, base preta e tons minerais da hero, que foi preservada literalmente durante a edição.

Pesquisa e comparação: `docs/pesquisa-continuidade-hero.md`. Inclui oito fontes primárias/documentais, dez alternativas de movimento e justificativas de seleção. Foram adotados capítulos de projetos com imagem fixa no desktop, revelação de granulação via WebGL, recuperação localizada da cor pelo cursor e recortes da escultura com iluminação interativa. No celular, cada projeto apresenta a própria imagem no fluxo natural.

O canvas tem fallback para a imagem HTML, para com a interação estabilizada e não desenha fora da tela ou em aba oculta. Respeita reduced-motion. Não há dependências externas novas. A imagem da hero é uma fotografia; o tratamento não deve ser descrito como reconstrução 3D.

### Imagens e foco profissional — setembro de 2026

A home em português e inglês apresenta perfil, experiência, competências e contato para recrutamento. Os projetos demonstram contribuições técnicas; Brava mantém a atribuição de trabalho em equipe. A hero original foi preservada visualmente. Os fundos stone-origin-v1.webp, stone-layers-v1.webp e stone-passage-v1.webp foram gerados por IA como imagens decorativas, sem representar trabalhos físicos de Pedro.


## Redesign para recrutadores — 12/09/2026

A composição atual está em `src/experience/App.jsx` e `src/experience/experience.css`. Hero preservada; galeria com imagens ampliáveis, competências em camadas Three.js, trajetória e contato. O arquivo, os cases e as notas seguem `assets/casebook.css`.

Execute `npm ci` e `npm run build` para compilar a home PT/EN e conferir a hero, as páginas e os links. Para regenerar todas as páginas a partir das fontes bilíngues, use PowerShell 7 (`pwsh -File scripts/gerar-idiomas.ps1`).

## Atualização profissional — 29/11/2026

Os estudos de caso incluem Didata, Kyber CRM, TCC em equipe e Brava. O foco é explicar a contribuição individual e separar resultados datados de métricas atuais. Os currículos PT/EN são versões de uma página, atualizadas nesta data.

</details>
