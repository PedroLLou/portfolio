# Portfólio de Pedro Lourençoni Lima

Em 21 de dezembro de 2026, Pedro pediu um novo design inspirado no T3 Code dele. A edição Egeu substitui a Índice, escolhida em 16 de dezembro, nas 28 páginas em português e inglês.

## Edição Egeu

- Cores, raios e a gravura de fundo vêm do tema T3 · Egeu Grafite (`egeu-grafite.json` e `.png` nos temas do T3 Code). `src/editions/egeu/egeu.webp` é a conversão da gravura.
- O T3 Code serve de referência para o design system: cores, superfícies, raios, tipografia e gravura. A estrutura é de portfólio, sem barra lateral, campo de prompt ou conversa. Pedro pediu essa distinção em 21 de dezembro.
- No celular o menu é um popover nativo, sem depender de JavaScript.

## Navegação e geração

`npm run build` gera a Egeu na raiz e em `public/`. A raiz usa links relativos para abrir os arquivos locais. A pasta pública usa URLs limpas com os caminhos históricos, inclusive em inglês.

`npm run preview:build` gera e valida as quatro prévias em `versoes/` para consulta local pelo comparador em `versoes/index.html`. Os arquivos antigos em `src/index.html`, `src/projetos/` e `src/notas/` estão fora do fluxo de geração. Todo o conteúdo ativo está em `src/editions/`.

## Imagens e fontes de conteúdo

Cada imagem em `uploads/work/` tem uma versão pequena de 800 px. Os projetos fechados usam demonstrações, protótipos, explicações gráficas ou a página pública. Preserve essa distinção nas descrições.

| Trabalho | Evidência e origem |
| --- | --- |
| Didata | Captura da [página pública](https://usedidata.com.br/). O total de 5.303 testes em 607 arquivos é da etapa de testes de 08/12/2026. A IA transcreve respostas discursivas e a atribuição de nota cabe ao professor. |
| FiveM Optimizer | Telas de desenvolvimento de 05/12/2026 e [página da beta](https://fivem.somoskyber.com.br/). Comparações ilustram o fluxo de medição. O texto evita atribuir ganho de desempenho aos ajustes. |
| Memória para agentes | Diagrama da ponte Python e da wiki sobre o motor ai-memory. O [agent-handoff](https://github.com/PedroLLou/agent-handoff) é uma ferramenta pública relacionada, separada da integração privada. |
| Kyber CRM | Componente real de funil em ambiente local, com cabeçalho de demonstração, contatos inventados e integrações desconectadas. Nenhuma captura da operação comercial entrou na saída. |
| Premium Construções | [Site institucional](https://www.premiumconstrutora.com.br/). Volume aproximado de notas e quantidade de usuários referem-se ao contrato de agosto de 2025 a julho de 2026, segundo o histórico profissional. |
| Kyber Copilot | Painel e mapa de uma conta local de demonstração de outubro de 2026. O mapa conserva as atribuições da captura original. |
| Estúdio Motion | Novo quadro do reel pessoal de novembro de 2026. Vídeo original mantido em 1920 × 1080, 60 fps e 15 s. As telas no vídeo refletem aquela época. |
| Codex Dictation | Composição com as capturas dos modos completo e compacto dos [arquivos do aplicativo](https://github.com/PedroLLou/codex-dictation/tree/main/assets). A onda sonora é ilustrativa. |
| Brava.gg | Nova captura do painel de economia do protótipo local, com dados simulados. O código de jogo preexistente é trabalho de equipe. |
| Avaliação de competências | Diagrama das contribuições [#123](https://github.com/PedroLLou/tcc20261/pull/123) e [#125](https://github.com/PedroLLou/tcc20261/pull/125), integradas em outubro. Projeto coletivo. |
| PsiBase | Montagem de três das dez telas de demonstração da [contribuição de Pedro](https://github.com/AmandaBfa/Projeto-Clinica-Psicologia/pull/10). Os exemplos são fictícios. |

As páginas de Premium, Infinita Saúde, Ela Bela e Jordanna Santos foram capturadas nos domínios públicos. A Encanto Gourmet foi renderizada a partir da cópia local arquivada. Na data da revisão o endereço com www tinha certificado inválido e a raiz devolveu 404, então a galeria abre somente a captura.

O arquivo inclui contribuições de Pedro ao [Hermes Agent](https://github.com/NousResearch/hermes-agent/pull/150154) e ao [PersonaFlow](https://github.com/Igorpcferreira/PersonaFlow/pull/1). Na consulta, a proposta ao Hermes permanecia aberta e a mudança no PersonaFlow havia sido integrada.

## Validação

`npm run check` verifica títulos principais, idiomas, alternância, âncoras, destino do currículo, metadados, dados estruturados e mídia. `npm run test:browser` usa arquivos locais e intercepta as requisições da saída pública em memória. A verificação inclui o comparador, as rotas nos dois idiomas, navegação sem JavaScript, imagens ampliáveis e reprodução do vídeo. A validação local não confirma uma implantação.

## Alinhamento com GitHub, LinkedIn e currículo (21/12/2026)

- Entraram formação e cursos, objetivo profissional, Lilessence Móveis, Mirian Paisagismo e a integração Shopify/ERP do CRM.
- PsiBase é apresentado como projeto, não como experiência, por decisão de Pedro em 22/12/2026.
- Kyber CRM e TCC ganharam espaço na home, como no README do perfil do GitHub.
- C# e Rust saíram das competências e continuam no estudo do FiveM Optimizer. A base de currículo orienta não os declarar como domínio.
- Certificados são cursos de conclusão, com data do emissor. Não apresentar como exame profissional.
- Contagem de ferramentas MCP: 99 registros em 28/09/2026. O site usa "mais de 90" com a data.
- Capturas de Lilessence, Mirian e da página do FiveM feitas em 21/12/2026, em 1760 x 1100.
- O LinkedIn ao vivo não foi lido, por falta de sessão. A comparação usou os registros locais.
