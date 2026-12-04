# Guia de Recriação do Aplicativo - Bíblia em 1 Ano 📱📖

Este documento é a especificação técnica oficial e definitiva para recriação, manutenção e evolução do aplicativo **Bíblia em 1 Ano** a partir do zero, com fidelidade absoluta a todas as funcionalidades, regras de negócio, arquitetura offline, design system e integrações nativas Android.

---

## 1. Informações Gerais do Projeto

- **Nome do Aplicativo:** Bíblia em 1 Ano
- **Package Name (Nativo Android / Capacitor):** `br.org.afesantos.bibliaem1ano`
- **Nome no `package.json`:** `biblia-em-1-ano` (versão 1.0.0)
- **Público-alvo:** Usuários 50+ e leitores devocionais com foco em alta legibilidade, acessibilidade visual, controles táteis confortáveis, busca inteligente e acompanhamento de planos de leitura bíblica anual.
- **Plataformas:** Android Nativo (via Capacitor 6.2.3) e Web / PWA.
- **Stack Técnica Principal:**
  - **Front-end:** HTML5 semântico, CSS3 Vanilla com variáveis de temas (Light, Sépia, Dark), JavaScript Vanilla ES6+ puro (sem frameworks pesados).
  - **Empacotamento Nativo:** Capacitor 6.2.3 (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`) e CLI 6.2.3.
  - **Voz & Áudio:** `@capacitor-community/speech-recognition` 6.0.1 (nativo Android) + Web Speech API + Piper TTS com ONNX Runtime Web 1.18.0; modelo e runtime WASM são baixados sob demanda e armazenados no OPFS para uso offline posterior.
  - **Armazenamento:** IndexedDB (`BibliaOfflineDB` para textos bíblicos integrais offline) e LocalStorage (preferências e progresso dos planos).
- **Autor & Contato:**
  - **Autor:** Agnaldo Fernandes dos Santos
  - **WhatsApp:** [+55 11 93402-5514](https://wa.me/5511934025514)
  - **E-mail:** [afesantos@gmail.com](mailto:afesantos@gmail.com?subject=Biblia%20em%201%20Ano)
  - **Localização:** São Paulo - Brasil | Ano: 2026

---

## 2. Dependências e Scripts (`package.json`)

```json
{
  "name": "biblia-em-1-ano",
  "version": "1.0.0",
  "description": "Leia a Bíblia em 1 ano — aplicativo Android (Capacitor)",
  "private": true,
  "scripts": {
    "postinstall": "patch-package",
    "start": "npm run build:piper && node server.js",
    "dev": "npm run build:piper && node server.js",
    "build:piper": "node scripts/build-piper.js",
    "sync": "npm run build:piper && cap sync android",
    "run:android": "npm run build:piper && cap run android",
    "open:android": "cap open android"
  },
  "dependencies": {
    "@capacitor-community/speech-recognition": "^6.0.1",
    "@capacitor/android": "^6.2.3",
    "@capacitor/app": "^6.0.3",
    "@capacitor/core": "^6.2.3",
    "@codetrix-studio/capacitor-google-auth": "^3.4.0-rc.4",
    "@diffusionstudio/piper-wasm": "^1.0.0",
    "@mintplex-labs/piper-tts-web": "^1.0.5",
    "onnxruntime-web": "1.18.0"
  },
  "devDependencies": {
    "@capacitor/assets": "^3.0.5",
    "@capacitor/cli": "^6.2.3",
    "esbuild": "^0.28.2",
    "patch-package": "^8.0.1"
  },
  "overrides": {
    "glob": "^14.0.6",
    "minimatch": "^11.0.8",
    "sharp": "^0.35.5",
    "tar": "^7.5.23",
    "uuid": "^11.1.1"
  }
}
```

Use Node.js 20.9 ou superior para instalações de desenvolvimento. Os overrides mantêm dependências transitivas vulneráveis das ferramentas em versões corrigidas sem exigir uma atualização de major do Capacitor; o `patch-package` aplica a correção de compatibilidade em `patches/@capacitor+cli+6.2.3.patch`. Mantenha `onnxruntime-web` em 1.18.0 até que o bundle WASM do Piper e a inferência sejam testados novamente.

Execute `npm audit` e `npm outdated` antes de publicar versões; valide qualquer atualização de major com o build Android e os plugins nativos instalados.

Conteúdo bíblico baixado de fontes externas deve ser inserido como texto, nunca interpretado como HTML. Escape os versículos e nomes de livros remotos antes de incorporá-los à marcação gerada.

---

## 3. Configuração do Capacitor e Android Nativo

### A. `capacitor.config.json`

```json
{
  "appId": "br.org.afesantos.bibliaem1ano",
  "appName": "Bíblia em 1 Ano",
  "webDir": "www",
  "android": {
    "allowMixedContent": false
  },
  "server": {
    "androidScheme": "https"
  }
}
```

### B. `android/app/src/main/res/values/strings.xml`

```xml
<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">Bíblia em 1 Ano</string>
    <string name="title_activity_main">Bíblia em 1 Ano</string>
    <string name="package_name">br.org.afesantos.bibliaem1ano</string>
    <string name="custom_url_scheme">br.org.afesantos.bibliaem1ano</string>
</resources>
```

### C. Permissões no `AndroidManifest.xml`

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />

<queries>
    <intent>
        <action android:name="android.speech.RecognitionService" />
    </intent>
</queries>
```

### D. Tratamento do Botão Voltar Nativo do Android (`backButton`)

O aplicativo gerencia a navegação regressiva hierarquicamente através do plugin `@capacitor/app`:
1. Se o **Painel de Definições / Dicionário Web** (`#bottomSheetDefinicao`) estiver aberto: fecha o painel.
2. Senão, se o **Seletor de Capítulos** (`#modalSeletorCapitulos`) estiver aberto: fecha o seletor.
3. Senão, se o **Modal de Resumo do Plano** (`#modalResumoPlano`) estiver aberto: fecha o resumo.
4. Senão, se o **Modal Sobre o Autor** (`#modalSobre`) estiver aberto: fecha o modal sobre.
5. Senão, se o **Modal de Ajustes** (`#modalConfig`) estiver aberto: fecha os ajustes.
6. Senão, se o **Modal do Plano de Leitura** (`#modalPlano`) estiver aberto: fecha o plano.
7. Senão, se o **Leitor Bíblico** (`#modalLeitura`) estiver aberto: fecha a leitura e retorna à tela inicial.
8. Senão (na tela inicial): exibe confirmação de saída do aplicativo (`confirmarSair()`).

---

## 4. Arquitetura de Dados, Servidores e Armazenamento

### A. IndexedDB (`BibliaOfflineDB`)
- **Database:** `BibliaOfflineDB` (versão 1) | **Object Store:** `biblias`
- **Versões Bíblicas Suportadas:** `'pt_nvi'`, `'pt_acf'`, `'pt_aa'`, `'pt_ntlh'`, `'pt_arc'`, `'pt_ara'`, `'pt_kja'`, `'pt_ol'`, `'pt_tb'`, `'en_kjv'`, `'en_bbe'`, `'es_rvr'`, `'fr_apee'`, `'de_schlachter'`, `'el_greek'`, `'ru_synodal'`, `'ro_cornilescu'`, `'ar_svd'`, `'zh_cuv'`, `'eo_esperanto'` (com tratamento de codificação e BOM UTF-8).
- **Servidores de Origem:**
  1. `cdn_thiago`: **Servidor CDN Principal (Thiago Bodruk)** (`https://github.com/thiagobodruk/bible`) via JSDelivr CDN.
  2. `github_binaryghost`: **Servidor BinaryGhost (Json-Bibles)** (`https://github.com/BinaryGhost/Json-Bibles`) com mais de 730 traduções.
- **Gerenciador de Downloads Offline:**
  - Status visual (`🟢 Baixada` vs `⚪ Online`).
  - Botão **"Baixar Todas as Ativas (Forçar)"** para download em lote no IndexedDB.
  - Botões individuais de download forçado e exclusão para liberação de armazenamento.

### B. Chaves de Persistência no `LocalStorage`

| Chave | Tipo / Valores | Descrição |
|---|---|---|
| `biblia_fonte_padrao` | Float (`0.75` a `2.2`, padrão `1.125`) | Tamanho da escala de fonte da leitura. |
| `biblia_tema_padrao` | `'light'`, `'sepia'`, `'dark'` | Tema visual selecionado. |
| `biblia_versao_padrao` | ID da versão (ex: `'pt_nvi'`) | Versão carregada automaticamente na abertura do app. |
| `biblia_card_home_modo` | `'imagens'` ou `'versiculos'` | Modo alternado automaticamente de forma contínua pelo cartão da tela inicial. |
| `biblia_servidor_ativo` | `'cdn_thiago'`, `'github_binaryghost'` | Servidor ativo para obtenção dos JSONs. |
| `biblia_multilingue_ativo` | `'true'` ou `'false'` | Toggle para habilitar/ocultar versões internacionais. |
| `biblia_versoes_ativas` | JSON Array de IDs (ex: `["pt_nvi","pt_acf"]`) | Versões exibidas no seletor da tela principal. |
| `biblia_negrito` | `'true'` ou `'false'` | Ativa/desativa peso negrito (`font-weight: 700`) nos versículos. |
| `config_exibir_servidores` | `'true'` ou `'false'` | Expande/recolhe a seção avançada de servidores nos Ajustes. |
| `plano_modelo_selecionado` | `'PlanoPIBJI'` ou `'PlanoAPP'` | Modelo do cronograma de leitura anual ativo. |
| `plano_anos_futuros` | `'1'`, `'2'` (padrão), `'3'`, `'4'`, `'5'`, `'10'` | Anos futuros exibidos no seletor do plano. |
| `plano_iniciado_${modelo}_${ano}` | `'true'` ou `'false'` | Status de ativação do plano (ano corrente ativo por padrão). |
| `plano_${modelo}_${ano}_${dia}` | `'true'` ou `'false'` | Registro de leitura do dia (1 a 365/366). |

---

## 5. Organização Modular da Tela de Ajustes (`#modalConfig`)

A tela de configurações é estruturada em **3 cards temáticos numerados** com design limpo, cantos arredondados e abertura sempre rolada ao topo:

### Seção 1: Aparência Visual & Áudio
- `1.2` **Tema Visual do Aplicativo:** Seletor com ☀️ Claro (Padrão), 📜 Sépia (Conforto) e 🌙 Escuro (Noturno).
- `1.3` **Estilo de Design Visual:** Seletor de estilo visual do aplicativo.
- `1.4` **Voz da Leitura em Voz Alta:** Seleção da voz do sistema ou Piper local.
- `1.5` **Desabilitar Splash ao Iniciar:** Interruptor para controlar a tela de abertura.

### Seção 2: Idiomas e Versões Bíblicas
- **Bíblias em Outras Línguas:** Interruptor para habilitar/desabilitar idiomas internacionais.
- **Versões Bíblicas Ativas:** Gerenciador de versões disponíveis no seletor.
- **Versão Bíblica Padrão para Leitura:** Seletor da tradução padrão do aplicativo.

### Seção 3: Servidores e Armazenamento Offline
- `🌐 Exibir Servidores`: Interruptor para expandir/ocultar opções avançadas de servidores.
- **Servidor de Fontes Bíblicas:** CDN Principal (Thiago Bodruk) vs BinaryGhost (Json-Bibles).
- **Gerenciador de Versões e Downloads Offline:** Lista com badges de status, download forçado e exclusão.

### Botão & Janela "Sobre o Aplicativo & Autor" (`#modalSobre`)
- Localizado ao final da tela de Ajustes. Exibe o ícone em alta resolução (`iconeAndroidB1A.png`), título oficial, versão (*1.0.0 @ 2026*), propósito devocional, dados do autor (**Agnaldo Fernandes dos Santos**), link direto do WhatsApp (+55 11 93402-5514), e-mail de contato, localização e ano de criação (2026).

---

### A. Modelos Disponíveis e Assistente de Configuração (6 Telas)
O aplicativo conta com um **assistente visual e interativo em tela cheia com 6 etapas** (`#modalConfiguracaoPlanoFullscreen`), estruturado com ilustrações vetoriais ricas, navegação por deslize lateral e suporte a acessibilidade 50+:
1. **Etapa 1 — Introdução e Acolhimento:** Ilustração da Bíblia aberta com raios de luz, acolhimento *"Encontre o ritmo certo"* e botão *"VAMOS COMEÇAR"*.
2. **Etapa 2 — Leitura Sequencial:** Ilustração de livros empilhados com eixo Gênesis ⟷ Apocalipse, badge *"Estrutura Clássica"*, explicações sobre previsibilidade e ordem tradicional.
3. **Etapa 3 — Leitura Cronológica:** Ilustração de pergaminho histórico e relógio de bolso antigo, badge *"Contexto Histórico"*, explicações sobre a ordem dos acontecimentos (ex: Salmos na vida de Davi) e 7 módulos narrativos.
4. **Etapa 4 — Padrão do APP (Otimizado):** Ilustração da estrela guia 3D em céu estrelado, badge *"Maior Engajamento"*, explicando o equilíbrio devocional diário.
5. **Etapa 5 — Comparativo e Resumo:** Cards comparativos dos 3 métodos com ícones coloridos, subtítulos e badges (*Clássico*, *Contexto*, *Recomendado*) e botão *"ESCOLHER AGORA"*.
6. **Etapa 6 — Seleção Final e Conclusão:** Arte da Bíblia selada com `✓`, seletor segmentado `[ Sequencial | Cronológica | App ]`, parâmetros rápidos e botão *"COMEÇAR LEITURA!"*.

### B. Isolamento de Progresso e Ano Corrente
- Cada modelo e ano possuem chaves independentes no LocalStorage (`plano_${modelo}_${ano}_${dia}`).
- O ano corrente é ativo por padrão (`isPlanosIniciado() === true`), dispensando botão de ativação manual.
- Suporte a anos bissextos (366 dias) e regulares (365 dias).

### C. Acompanhamento Automático e Validação de Leitura
1. **Acompanhamento Ativo:**
   - Ao tocar em uma passagem pendente, ativa o rastreador (`planoTracker.iniciarTarefa(d, y)`).
2. **Destaque Visual de Acompanhamento Ativo (`.tracking-active`):**
   - Durante o acompanhamento ativo, o cabeçalho fixo (`#modalLeituraHeader`) e os blocos de título de livro assumem a cor verde e exibem a mensagem centralizada *"Aguardando o término da leitura..."* (`.msg-tracking-leitura`).
   - Ao concluir a leitura do dia, ao recusar continuidade ou ao fechar o leitor, o degradê azul e verde original é **imediatamente restabelecido**.
3. **Continuidade de Leitura Indefinida (`#modalContinuarPlano`):**
   - Ao rolar para o primeiro capítulo do dia seguinte (`D + 1`), o modal pergunta se o usuário deseja validar o próximo dia.

### D. Tabela do Plano Remodelada e Tela de Resumo (`#modalResumoPlano`)
- **Barra Horizontal de Meses (`.plano-months-strip`):** Exibida no topo do modal com todos os 12 meses. O mês atual vem selecionado e centralizado na abertura.
- **Colunas da Guia de Acompanhamento:**
  1. **Lido:** Checkbox individual com menu contextual no cabeçalho para marcar/desmarcar o mês inteiro.
  2. **Data:** Formato limpo `DD/Mês` (ex: `22/Ago`) com destaque dourado na linha do dia atual (`.today-row`), sem badge de texto interno.
  3. **Passagem:** Referência bíblica clicável para abertura imediata da leitura.
- **Botão & Tela "Resumo do Plano" (`#modalResumoPlano`):** Botão `📊 Resumo` que abre a visão geral do ano (dias lidos, dias previstos, porcentagem anual, status `🟢 Leitura em dia` / `🔴 X dias em atraso`) e grid com progresso dos 12 meses.
- **Botão de Acesso Rápido "HOJE" (`#btnIrParaHojePlano` / `.btn-hoje-plano`):** Botão limpo com texto exclusivo **`HOJE`** (sem ícone interno), tipografia compacta (`font-size: 0.68rem; font-weight: 900`), paleta em degradê amarelo/dourado (`#fef9c3` -> `#facc15`, borda `#eab308` e texto escuro `#713f12`), rolando suavemente até a linha do dia atual.

### E. Card de Ação Direta "Ler agora!" (`#btnLerAgoraPlano` / `.btn-ler-agora-plano`)
- **Posicionamento & Grid Responsivo (`.dashboard-plan-container`):** Posicionado em **primeiro lugar** no container do plano de leitura (`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px;`).
- **Regra de Visibilidade Condicional:**
  1. O sistema verifica a primeira data não lida do início do ano até o dia atual (`1 .. diaHoje`).
  2. **Leitura 100% em dia:** Se todos os dias de `1` até `diaHoje` estiverem concluídos, o card **é ocultado automaticamente** (`display: none`), permitindo que o card principal do plano ocupe a largura completa.
  3. **Leitura de Hoje não realizada:** Se os dias anteriores estão em dia mas hoje não foi lido, o card **aparece** com o badge `📍 Leitura de Hoje`, indicando a passagem bíblica e data atual.
  4. **Leituras Anteriores Pendentes:** Se houver atrasos, o card **aparece** com o badge `🔴 Leitura Pendente`, apontando para a data pendente mais antiga do cronograma.
- **Toque Direto:** Direciona imediatamente para o leitor com rastreamento ativo.
- **Estilo & Proporções Premium:** Degradê esmeralda com iluminação radial, cantos arredondados modernos (`16px`), botão de seta em pílula de vidro circular (`30px`), tipografia refinada e ícone `⚡` com sombra e animação.

### F. Card de Status do Plano na Tela Inicial (`#btnDashboardPlano` / `.btn-dashboard-plano`)
- **Separador com Espaçamento Amplo (`.home-action-divider`):** Divisor com linhas em degradê e badge central `PLANO DE LEITURA` (28px superior / 16px inferior).
- **Posicionamento:** Posicionado após o card de ação direta "Ler agora!".
- **Card em Degradê Nobre com Iluminação Radial & Glassmorphism:** Degradê azul safira profundo com luz suave no canto superior esquerdo, bordas finas translúcidas, sombra em profundidade, cantos arredondados (`16px`), ícone animado (`📅`), botão de avanço circular em vidro acetinado e 3 linhas de status com pílulas de destaque estilizadas (`.plan-status-pill`).
- **Tipografia e Ergonomia Calibradas:** Fontes nítidas e proporcionais com media queries dedicadas para telas de até 480px, proporcionando visual de aplicativo nativo de alta tecnologia.

---

## 7. Sistema de Busca Inteligente e Reconhecimento de Voz

### A. Campo de Busca (`#searchInput`)
- **Texto Digitado:** Destaque na cor vermelha viva (`#dc2626` claro / `#ef4444` escuro, `font-weight: 700`).
- **Placeholder:** Cinza neutro (`#94a3b8` / `#64748b`, `font-weight: 400`).
- **Seletor de Versões:** Tipografia compacta (`0.82rem`, `font-weight: 700`) com `text-overflow: ellipsis`.

### B. Parser Bíblico Abrangente & Indexação Canônica (`parseReferencia` & `buscarTexto`)
- **Busca por Livro:** `Gênesis` ou `Mateus` -> Abre Capítulo 1 do livro correspondente.
- **Busca por Livro e Capítulo:** `João 3` ou `Salmo 23` -> Abre o capítulo completo.
- **Busca por Versículo Único:** `João 3:16` -> Pula diretamente para o versículo e aplica pulso dourado (`.verse-highlighted`).
- **Busca por Intervalo:** `Mateus 3:1-7` ou `Mateus 3 do 1 ao 7` -> Abre o capítulo e destaca o intervalo.
- **Indexação Canônica Universal:** Localização dos livros no array JSON através de índice posicional fixo (`ordemLivros.indexOf(p.abrev)`), garantindo busca precisa em qualquer versão e idioma.
- **Tabela Expandida de Sinônimos & Apelidos (`aliasExtras`):** Reconhecimento infalível de abreviações curtas e variações populares (`jo`, `joao`, `jó`, `job`, `salmo`, `salmos`, `cantares`, `canticos`, `atos`, `romanos`, `apocalipse`, `revelacao`, etc.).
- **Tratamento de Linguagem Natural e Numerais Falados:**
  - Limpeza de ruídos (*"evangelho segundo são"*, *"livro de"*, *"profeta"*).
  - Conversão de ordinais (*"primeira"*, *"1ª"* -> `"1"`).
  - Tratamento de conectores (*"do 1 ao 7"* -> `"1-7"`).
  - Conversão de compactados (*"316"* -> `"3:16"`).

### C. Reconhecimento de Voz Nativo & Web (`#btnVoiceSearch` e `#btnVoiceSearchHeader`)
- **Interface & Animação:**
  - Botão de microfone integrado à barra de busca principal (`#btnVoiceSearch`) e no cabeçalho do leitor (`#btnVoiceSearchHeader`).
  - Estado ativo (`.active`) com animação pulsante em vermelho, halo translúcido e atualização dinâmica do placeholder (`"🎙️ Ouvindo... Fale a passagem bíblica"`).
- **Integração Híbrida & Permissões:**
  - **Android Nativo:** `@capacitor-community/speech-recognition` com validação prévia de permissões (`hasPermission` e `requestPermissions`), acionando o prompt de fala nativo em `pt-BR`.
  - **Web / Desktop:** Fallback transparente para a API nativa do navegador (`webkitSpeechRecognition` / `SpeechRecognition`).
  - **Controle de Cancelamento:** Segundo clique no microfone encerra a captura de voz de forma limpa.
- **Processamento & Execução:**
  - Transcrição processada pela função `formatarTextoFalado()`, que ajusta referências e numerais falados (ex: *"João 3 16"* -> *"João 3:16"*).
  - Preenchimento automático do campo `#searchInput`, validação de feedback e disparo imediato de `buscarTexto()`.
- **Busca de Livros por Voz (`#btnVoiceSearchLivros`):** Na tela “Livros da Bíblia”, o microfone ao lado do filtro usa reconhecimento nativo sem janela pop-up ou reconhecimento do navegador. As alternativas são verificadas com o parser de referências existente para filtrar o nome de livro reconhecido, sem iniciar uma busca de passagem.
- **Versão de Visualização dos Livros (`#btnVersaoLivros`):** Atalho na tela “Livros da Bíblia” para escolher a versão pelo seletor compartilhado. A versão escolhida é aplicada ao abrir um livro e permanece sincronizada com os demais seletores do aplicativo.
- **Adicionar Versões no Seletor:** A janela “Versão da Bíblia” possui o botão “+ versions”, que expande as traduções disponíveis ainda não ativas. Ao selecionar uma, ela é ativada no aplicativo e escolhida para leitura.

---

## 8. Interface do Leitor, Áudio TTS e Painel de Definições

### A. Estrutura do Leitor (`#modalLeitura`)
- **Tela Cheia & Extensão Edge-to-Edge da Barra de Status:** O modal de leitura (`#modalLeitura`) estende-se por todo o viewport (`inset: 0 !important; top: 0 !important; align-items: stretch !important`) preenchendo 100% da tela desde o pixel `0` superior.
- **Cabeçalho Superior Fixo (`#modalLeituraHeader`):**
  - **Fundo & Tipografia:** Fundo em degradê **Azul e Verde** (`linear-gradient(135deg, #0d2c54 0%, #0e7490 50%, #10b981 100%)`), cobrindo perfeitamente a barra de status superior de ponta a ponta sem espaços em branco. Ícones e textos da barra de status ajustados em branco puro (`setDarkIcons(false)`). Título em branco (`#ffffff`, `font-weight: 800`).
  - **Botão de Versão Rápida (`#btnHeaderVersaoLeitura`):** Posicionado ao lado esquerdo do nome do livro no cabeçalho fixo. Exibe a sigla da versão atual em pílula translúcida e alterna ciclicamente a versão da Bíblia a cada clique.
  - **Botão de Microfone de Busca Rápida (`#btnVoiceSearchHeader`):** Posicionado à direita do título no cabeçalho fixo com ícone vetorial de microfone.
  - **Status de Leitura do Plano (`.msg-tracking-leitura`):** Mensagem centralizada *"Aguardando o término da leitura..."* quando o plano diário está em acompanhamento ativo (`.tracking-active`).
- **Versículos na Tela de Leitura (`.verse-item`):**
  - **Largura Total (Edge-to-Edge):** Ocupam **100% da largura disponível do dispositivo**, preenchendo de ponta a ponta sem margens laterais no corpo do leitor.
  - **Espaçamento Otimizado:** Distância vertical entre versículos compactada para **4px**, proporcionando uma leitura densa e contínua.
  - **Seleção e Destaque:** Versículo selecionado ou em reprodução com destaques em borda superior e inferior, sem cantos arredondados nas bordas laterais.

### B. Barra Inferior de Leitura (`.reading-bottom-nav`)
- Altura mínima de 84px, respeitando a área segura do aparelho, com botões em formato de pílula:
  1. **Voltar:** Botão limpo apenas com ícone vetorial SVG (`←`), fechando o leitor e retornando ao início.
  2. **Negrito (`N`):** Alterna o peso da fonte dos versículos (`400` vs `700`).
  3. **Fonte Menor (`A-`):** Reduz a escala da fonte.
  4. **Fonte Maior (`A+`):** Aumenta a escala da fonte.
- **Barra de Áudio e Contador do Capítulo (`#audioVerseCounterBar`):** Fica abaixo do texto e acima da navegação inferior, com altura mínima de 80px. Em uma linha ficam o controle `#btnAudioPlayPause` (ouvir/pausar/continuar), o contador `X / Total` e a barra de progresso.

### C. Motor de Áudio Text-to-Speech (TTS) com Controles no Rodapé
- **Leitura Sequencial do Texto Bíblico da Tela:** Sintetizador nativo `window.speechSynthesis` em `pt-BR` que extrai os versículos do capítulo visível e executa a reprodução em fila sequencial versículo por versículo.
- **Menu de Contexto do Verso (`#verseFormatContextMenu`):** Ativado por clique com botão direito no desktop ou por toque longo (hold de 500ms com feedback tátil de vibração) em dispositivos móveis/Android. Conta com fechar ao clicar/tocar fora e as seguintes ações:
  - **🎧 Ouvir texto:** Inicia instantaneamente a reprodução do áudio (TTS) a partir do versículo selecionado ou tocado.
  - **🔍 Pesquisar palavra:** Realiza busca imediata da palavra no Google (`window.open`).
  - **📖 Pesquisar versículo:** Realiza busca imediata do versículo completo no Google (`window.open`).
- **Personalização Vocal por Pitch e Formantes (Offline):** Ajuste de frequência fundamental (pitch), equalização e velocidade da síntese para timbre afinado com as características da voz real do usuário.
- **Máquina de Estados de Áudio (`audioEstado`):**
  - **Parado (`'parado'`):** Ícone de Play (`▶`), pronto para iniciar a leitura a partir do versículo 1.
  - **Tocando (`'tocando'`):** Ícone muda dinamicamente para Pause (`⏸`), botão com gradiente verde esmeralda vibrante e pulso suave.
  - **Pausado (`'pausado'`):** Ícone volta para Play (`▶`), preservando o índice do versículo atual.
- **Retenção de Posição & Retomada Suave:** Ao tocar em **Pause** e em seguida **Play**, a leitura é retomada exatamente do versículo onde parou.
- **Destaque em Tempo Real do Versículo:** O versículo em reprodução recebe destaque com borda verde viva (`.verse-audio-highlight`) e rolagem automática suave.
- **Anti-Timeout no Android WebView:** Heartbeat periódico a cada 8 segundos para evitar suspensão do sintetizador pelo sistema operacional.

---

## 9. Design System, Temas e Tipografia

### A. Identidade Visual da Marca
- **Azul Marinho Real Nobre & Verde Esmeralda (Primária):** Degradê `#0d2c54` ➔ `#0e7490` ➔ `#10b981`.
- **Ouro Bíblico Radiante (Acento):** `#f59e0b` / `#d97706` / `#fbbf24`.
- **Cartão bíblico da tela inicial:** Rotação automática e contínua a cada 10 segundos alternando suavemente entre imagens inspiradoras e versículos bíblicos (com dimensionamento responsivo automático de fonte para versículos longos e layout em água-marinha translúcida com marcas d'água "LEITURA" e "BÍBLIA EM 1 ANO").

---

## 10. Comandos de Manutenção, Build e Sincronização

```powershell
# 1. Instalação de dependências do projeto
npm install

# 2. Execução do servidor local de desenvolvimento web
npm start
# ou
npm run dev

# 3. Sincronização dos arquivos web da pasta /www com o Android
npm run sync

# 4. Abertura do projeto no Android Studio para compilação do APK / AAB
npm run open:android
# ou
npx cap open android

# 5. Execução direta no dispositivo/emulador Android conectado
npm run run:android

# 6. Verificação de vulnerabilidades e versões disponíveis
npm audit
npm outdated
```

---

## 9. Módulo Nativo Android de TTS e Clonagem de Voz (`tts/`)

Localizado em `android/app/src/main/java/br/org/afesantos/bibliaem1ano/tts/`, este módulo complementa o motor web com síntese de voz nativa em Kotlin:

- **`engine/`**: `TtsEngineFactory.kt` seleciona dinamicamente entre `SystemDefaultTtsEngine.kt` (voz padrão do sistema) e `ClonedVoiceTtsEngine.kt` (voz clonada), com apoio de `TextNormalizer.kt` e interface `BibleTtsEngine.kt`.
- **`data/` & `model/`**: `VoiceSettings.kt`, `VoiceSettingsRepository.kt`, `AudioCacheManager.kt` e `ModelDownloadManager.kt` gerenciam preferências, cache de áudio e download de modelos.
- **`player/` & `ui/`**: `BibleAudioPlayer.kt`, `VerseQueue.kt`, `ReadingPlayerBar.kt`, `ReadingPlayerViewModel.kt`, `VoiceSetupScreen.kt` e `VoiceSetupViewModel.kt`.

> **Documentação Complementar:** Consulte o arquivo `Engenharia_de_Software_Biblia_em_1_Ano.pdf` na raiz do projeto para a especificação completa de regras de negócio (RN01–RN08), arquitetura e requisitos não funcionais.
