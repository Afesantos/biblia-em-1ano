# Bíblia em 1 Ano 📱📖

Aplicativo móvel e web desenvolvido para incentivar e manter o hábito da **leitura diária e devocional da Bíblia Sagrada**, empacotado como app nativo para Android via **Capacitor 6.2.3** e compatível com navegadores web modernos.

---

## 🌟 Principais Funcionalidades

1. **Leitura Bíblica Devocional Diária & Offline:**
   - Armazenamento 100% local com **IndexedDB** (`BibliaOfflineDB`), permitindo leitura fluida mesmo sem internet.
   - Cartão bíblico da tela inicial com **rotação automática e contínua** entre imagens inspiradoras e versículos aleatórios inspiradores a cada 10 segundos (ou ao toque do usuário), com dimensionamento responsivo automático de fonte para versículos longos.
   - Cabeçalho da página de leitura em degradê **Azul e Verde** (`#0d2c54` -> `#0e7490` -> `#10b981`) cobrindo toda a tela de ponta a ponta (incluindo a barra de status) com ícones brancos de alto contraste (`setDarkIcons(false)`).
   - Versículos na tela de leitura ocupando **100% da largura disponível** (edge-to-edge) com espaçamento reduzido e otimizado (4px entre versículos).
   - Botão de versão rápido integrado ao cabeçalho (à esquerda do nome do livro) com alternância cíclica e imediata a cada clique.
   - Botão de busca por voz com ícone de microfone no cabeçalho para pesquisar e pular rapidamente para qualquer passagem apenas falando.
   - Suporte a múltiplas versões bíblicas em português (NVI, ACF, AA, NTLH, ARC, ARA, KJA, O Livro, Tradução Brasileira) e internacionais (KJV, BBE, RVR, APEE, Schlachter, Grego, Russo, Romeno, Árabe, Esperanto) com tratamento automático de codificação e BOM.
   - Gerenciador de downloads offline com suporte a forçar atualização e exclusão de versões baixadas.

2. **Planos de Leitura Anual e Cronológico Inteligentes:**
   - **Plano Cronológico (7 Módulos Histórico-Narrativos):**
     - Leitura canônica em ordem cronológica real dos acontecimentos históricos e literários (1.189 capítulos / 31.102 versículos em 365 blocos diários de ~12-15 min).
     - **Desacoplamento do calendário cívico:** Permite iniciar em qualquer data do ano e selecionar frequência semanal (5, 6 ou 7 dias por semana).
     - **7 Módulos Estruturados:** *M1 Origens & Patriarcas*, *M2 Êxodo & Deserto*, *M3 Conquista & Reino Unido*, *M4 Reino Dividido & Profetas*, *M5 Exílio & Pós-Exílio*, *M6 Vida de Cristo (Harmonia dos Evangelhos)* e *M7 Igreja Primitiva & Apocalipse*.
     - **Métricas e Painel Panorâmico:** Progresso Global ($P_{global}$), Progresso por Módulo ($P_{modulo}$), Índice de Aderência Temporal ($IA$) e Previsão Projetada de Conclusão.
     - **Motor de Recálculo (Catch-Up):** Redistribui blocos pendentes a partir da data de hoje sem perder o progresso histórico já realizado.
   - **Plano PIBJI:** Cronograma temático baseado no calendário da Primeira Igreja Batista em Jardim das Imbuias.
   - **Plano APP:** Divisão sequencial dos 1.189 capítulos da Bíblia ao longo do ano.
   - Acompanhamento automático com destaque visual e mensagem *"Aguardando o término da leitura..."* no cabeçalho.
   - Continuidade de leitura diária com validação progressiva (Dia D, D+1, D+2...).
   - Navegação por anos configurável na tela de Ajustes (padrão: 2 anos antes até 2 anos futuros).

3. **Motor de Leitura em Voz Alta (TTS Inteligente) & Menu de Contexto:**
   - Controles de áudio no rodapé da leitura: **Ouvir/Pausar/Continuar (`▶`/`⏸`)**, contador do versículo e progresso do capítulo.
   - **Menu de Contexto do Verso (`#verseFormatContextMenu`):** Acionado por clique com botão direito no desktop ou toque longo (hold de 500ms com vibração háptica) em dispositivos móveis/Android. Fecha instantaneamente ao clicar/tocar fora.
     - **Ouvir texto:** Inicia a reprodução de áudio diretamente a partir do versículo selecionado/tocado.
     - **Pesquisar palavra / versículo:** Realiza busca direta no Google em nova aba.
   - **Personalização Vocal por Pitch e Formantes (Offline):** Ajuste de frequência fundamental (pitch) e formantes para timbre alinhado à voz real do usuário.
   - Ao iniciar com um versículo selecionado, continua a leitura dali até o fim do capítulo atual.
   - Destaque em tempo real do versículo em leitura com rolagem suave e heartbeat anti-suspensão para Android.
   - Versículo selecionado com bordas em degradê cinza, texto em negrito azul-marinho e número do versículo destacado.
   - Voz neural local opcional **Piper (pt-BR)**: síntese no próprio aparelho; o modelo e os arquivos do motor ficam salvos para uso posterior sem conexão, com primeiro download de aproximadamente 100 MB.

4. **Dicionário Bíblico & Consulta Contextual ao Selecionar Texto:**
   - Seleção de palavras na tela de leitura com abertura instantânea de *Bottom Sheet* com significado bíblico, enciclopédico e etimológico integrado à Wikipedia, Dicionário Aberto e Wikcionário.

5. **Busca Inteligente & Reconhecimento de Voz:**
   - Parser abrangente para referências bíblicas (ex: `João 3:16`, `Salmo 23`, `Mateus 3:1-7`, sinônimos populares e linguagem falada).
   - Reconhecimento de voz nativo via `@capacitor-community/speech-recognition`.

6. **Sistema de Estilos Visuais (3 Modos de Design):**
   - **Estilo 1 (Clássico Nobre):** Azul Marinho Real & Ouro Bíblico, cantos arredondados (`16px`) e estética devocional acolhedora.
   - **Estilo 2 (Técnico / Tech):** Linhas de código com `JetBrains Mono`, marcadores `// PASSAGEM_VIEW` e visual de console analítico.
   - **Estilo 3 (Futurista / Cyber Sci-Fi — ATIVO):** Tipografia holográfica `Orbitron`, bioluminescência neon em Violeta Cósmico (`#8b5cf6`), Magenta (`#ec4899`) e Ciano (`#06b6d4`), medalhões quânticos e barra HUD espacial.
   - 3 temas de cor adaptáveis: Claro, Sépia e Escuro / Deep Space.
   - Otimização de renderização a 60 FPS com `content-visibility: auto`.

---

## 🛠️ Tecnologias Utilizadas

* **Front-end:** HTML5 semântico, CSS3 Vanilla com variáveis de tema, JavaScript ES6+ puro.
* **Empacotamento Nativo:** Capacitor 6.2.3 (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`).
* **Comandos de Voz:** `@capacitor-community/speech-recognition`.
* **Persistência de Dados:** IndexedDB (`biblias`) e LocalStorage.
* **Voz Neural Local:** Piper TTS com ONNX Runtime Web 1.18.0.

---

## 💻 Comandos e Scripts Úteis

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor local de desenvolvimento
npm start
# ou
npm run dev

# 3. Sincronizar os assets web com o projeto Android (essencial após alterar a pasta /www)
npm run sync

# 4. Abrir o projeto no Android Studio
npm run open:android

# 5. Verificar vulnerabilidades e atualizações disponíveis
npm audit
npm outdated
```

`npm start` prepara o wrapper do Piper. `npm run sync` também o prepara antes de sincronizar com Android; os arquivos WASM do motor só são baixados no primeiro uso e ficam em armazenamento local para uso offline. No app, escolha **Configurações → Voz da Leitura → Voz Neural Piper** e use **Baixar ou remover Piper** para baixar/remor o modelo e o motor locais.

## 🔒 Segurança e manutenção

- Dados bíblicos obtidos de fontes externas são tratados como texto ao montar os versículos, evitando que conteúdo remoto seja interpretado como HTML ou links executáveis.
- As versões do Capacitor permanecem no major 6 (`6.2.3`) para compatibilidade com os plugins Android existentes. Atualizações de major devem ser acompanhadas de validação nativa.
- `onnxruntime-web` permanece fixado em `1.18.0` devido à compatibilidade com os arquivos WASM usados pelo build Piper; valide o bundle e a inferência antes de atualizar.
- O `package.json` aplica overrides para corrigir dependências transitivas de ferramentas de desenvolvimento e usa `patch-package` para manter uma correção de compatibilidade do Capacitor CLI com o `tar` atualizado. Node.js 20.9 ou superior é necessário para instalar essas ferramentas.
- Execute `npm audit` e `npm outdated` periodicamente e antes de publicar uma versão.

---

## 📁 Estrutura de Diretórios

```
biblia-em-1-ano/
├── www/                                  # Front-end da aplicação web
│   ├── index.html                        # Aplicação completa (Estrutura, Estilos e Scripts)
│   ├── biblia365_engine.js               # Motor do plano Bíblia 365
│   ├── cronologico_engine.js             # Motor e base de 365 blocos cronológicos em 7 módulos
│   ├── antigo_testamento_engine.js       # Motor do plano Antigo Testamento
│   ├── novo_testamento_engine.js         # Motor do plano Novo Testamento
│   ├── evangelhos_engine.js              # Motor do plano Evangelhos
│   ├── parasha_engine.js                 # Motor do plano Parashá
│   ├── piper-tts.js                      # Wrapper do motor neural Piper TTS (WASM)
│   └── iconeAndroidB1A.png               # Ícone do aplicativo em alta resolução
├── android/                              # Projeto nativo Android (Capacitor + Kotlin TTS)
│   └── app/src/main/java/.../tts/        # Módulo nativo de TTS (ClonedVoice, SystemDefault, Cache, UI)
├── scripts/                              # Build do wrapper Piper; WASM baixado sob demanda
├── patches/                              # Patch de compatibilidade aplicado no postinstall
├── Engenharia_de_Software_Biblia_em_1_Ano.pdf # Especificação de Engenharia de Software e Regras de Negócio
├── APP_RECREATION_GUIDE.md               # Guia detalhado de recriação e regras técnicas
├── capacitor.config.json                 # Configurações do Capacitor (App ID, Nome, Esquema)
├── package.json                          # Dependências e scripts de automação
└── README.md                             # Documentação do projeto
```

---

## 👤 Autor & Desenvolvimento

* **Autor:** Agnaldo Fernandes dos Santos
* **WhatsApp / Telefone:** [+55 11 93402-5514](https://wa.me/5511934025514)
* **E-mail:** [afesantos@gmail.com](mailto:afesantos@gmail.com)
* **Localização:** São Paulo - Brasil
* **Ano:** 2026
