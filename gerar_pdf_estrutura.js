const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Estrutura de Dados e Relacionamentos - Buscador Bíblico 50+</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 15mm 15mm 18mm 15mm;
            @bottom-right {
                content: "Página " counter(page) " de " counter(pages);
                font-size: 8pt;
                color: #64748b;
            }
        }

        * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #1e293b;
            background-color: #ffffff;
            margin: 0;
            padding: 0;
            font-size: 9.5pt;
            line-height: 1.5;
        }

        .header-doc {
            border-bottom: 3px solid #1e3a8a;
            padding-bottom: 12px;
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
        }

        .header-doc h1 {
            color: #1e3a8a;
            font-size: 20pt;
            margin: 0 0 4px 0;
            font-weight: 800;
            letter-spacing: -0.5px;
        }

        .header-doc .subtitle {
            color: #475569;
            font-size: 11pt;
            font-weight: 600;
            margin: 0;
        }

        .doc-meta {
            text-align: right;
            font-size: 8.5pt;
            color: #64748b;
        }

        .section-title {
            color: #0f172a;
            font-size: 13pt;
            font-weight: 700;
            border-left: 4px solid #2563eb;
            padding-left: 8px;
            margin-top: 24px;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        p {
            margin: 0 0 10px 0;
            color: #334155;
        }

        /* Summary cards */
        .summary-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-bottom: 20px;
        }

        .summary-card {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 10px 12px;
        }

        .summary-card-title {
            font-size: 8pt;
            font-weight: 800;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .summary-card-val {
            font-size: 12pt;
            font-weight: 700;
            color: #1e3a8a;
            margin-top: 2px;
        }

        .summary-card-desc {
            font-size: 7.5pt;
            color: #64748b;
            margin-top: 2px;
        }

        /* Tables styling */
        .table-container {
            margin-bottom: 20px;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            overflow: hidden;
            page-break-inside: avoid;
        }

        .table-header-bar {
            background: linear-gradient(90deg, #1e3a8a 0%, #2563eb 100%);
            color: #ffffff;
            padding: 8px 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .table-header-title {
            font-weight: 800;
            font-size: 10.5pt;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .table-header-type {
            font-size: 8pt;
            background: rgba(255, 255, 255, 0.2);
            padding: 2px 8px;
            border-radius: 12px;
            font-weight: 600;
            text-transform: uppercase;
        }

        table.schema-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8.5pt;
        }

        table.schema-table th {
            background-color: #f1f5f9;
            color: #334155;
            font-weight: 700;
            text-align: left;
            padding: 6px 10px;
            border-bottom: 1.5px solid #cbd5e1;
        }

        table.schema-table td {
            padding: 6px 10px;
            border-bottom: 1px solid #f1f5f9;
            vertical-align: middle;
        }

        table.schema-table tr:nth-child(even) {
            background-color: #f8fafc;
        }

        .badge-pk {
            background: #fee2e2;
            color: #b91c1c;
            border: 1px solid #fca5a5;
            font-weight: 800;
            padding: 1px 5px;
            border-radius: 4px;
            font-size: 7pt;
        }

        .badge-fk {
            background: #e0e7ff;
            color: #4338ca;
            border: 1px solid #a5b4fc;
            font-weight: 800;
            padding: 1px 5px;
            border-radius: 4px;
            font-size: 7pt;
        }

        .badge-type {
            font-family: monospace;
            color: #047857;
            font-weight: 600;
            font-size: 8pt;
        }

        .field-name {
            font-weight: 700;
            color: #0f172a;
            font-family: monospace;
        }

        /* Diagram / Relationships */
        .diagram-box {
            background: #f8fafc;
            border: 1.5px dashed #94a3b8;
            border-radius: 8px;
            padding: 14px;
            margin-bottom: 20px;
            page-break-inside: avoid;
        }

        .rel-item {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 8.5pt;
        }

        .rel-source, .rel-target {
            font-weight: 800;
            color: #1e3a8a;
            font-family: monospace;
            background: #eff6ff;
            padding: 2px 6px;
            border-radius: 4px;
        }

        .rel-cardinality {
            background: #fef3c7;
            color: #92400e;
            border: 1px solid #fde68a;
            font-weight: 800;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 7.5pt;
            white-space: nowrap;
        }

        .rel-desc {
            color: #475569;
            flex: 1;
        }

        .page-break {
            page-break-before: always;
        }

        .footer-note {
            margin-top: 30px;
            padding-top: 10px;
            border-top: 1px solid #e2e8f0;
            font-size: 8pt;
            color: #94a3b8;
            text-align: center;
        }
    </style>
</head>
<body>

    <!-- CABEÇALHO DO DOCUMENTO -->
    <div class="header-doc">
        <div>
            <h1>Dicionário de Dados e Relacionamentos</h1>
            <div class="subtitle">Buscador Bíblico 50+ (Versão Offline / Progressive Web App / Android Capacitor)</div>
        </div>
        <div class="doc-meta">
            <strong>Documento Oficial de Arquitetura</strong><br>
            Ano Base: 2026<br>
            Ambiente: Mobile (Android) & Web
        </div>
    </div>

    <!-- SUMÁRIO DA ARQUITETURA -->
    <div class="summary-grid">
        <div class="summary-card">
            <div class="summary-card-title">Motor IndexedDB</div>
            <div class="summary-card-val">BibliaOfflineDB</div>
            <div class="summary-card-desc">Armazenamento offline de textos bíblicos integrais (JSON estruturado por livro e capítulo).</div>
        </div>
        <div class="summary-card">
            <div class="summary-card-title">Motor LocalStorage</div>
            <div class="summary-card-val">Entidades JSON / Chaves</div>
            <div class="summary-card-desc">Usuários, planos configurados, progresso de 365 dias, certificados e preferências visuais.</div>
        </div>
        <div class="summary-card">
            <div class="summary-card-title">Dicionário Estático</div>
            <div class="summary-card-val">Metadados Bíblicos</div>
            <div class="summary-card-desc">Mapeamento dos 66 livros bíblicos, contagem de capítulos e catálogo de versões CDN/GitHub.</div>
        </div>
    </div>

    <!-- SEÇÃO 1: VISÃO GERAL -->
    <div class="section-title">1. Visão Geral da Arquitetura de Persistência</div>
    <p>
        O aplicativo <strong>Buscador Bíblico 50+</strong> adota uma arquitetura de armazenamento <strong>Offline-First Híbrida</strong> de alta performance. Devido ao volume considerável de dados dos textos bíblicos completos (~2MB a ~3MB por tradução), utilizam-se duas camadas de persistência local:
    </p>
    <ul>
        <li><strong>IndexedDB (NoSQL Local / Objetos):</strong> Banco de dados relacional-orientado a documentos para suportar busca instantânea offline dos 31.102 versículos de cada versão bíblica sem impactar a memória RAM.</li>
        <li><strong>LocalStorage Estruturado:</strong> Utilizado como repositório de entidades relacionais serializadas em JSON e pares chave-valor indexados por chaves compostas para garantir persistência imutável do progresso, perfil e certificados.</li>
    </ul>

    <!-- SEÇÃO 2: TABELAS DO SISTEMA -->
    <div class="section-title">2. Estrutura Detalhada das Tabelas e Coleções</div>

    <!-- TABELA 1: db_usuarios_app -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">👤 Tabela: db_usuarios_app (Usuários do Sistema)</span>
            <span class="table-header-type">LocalStorage (JSON Map)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 18%;">Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Restrição</th>
                    <th>Descrição e Regras de Negócio</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">id</td>
                    <td><span class="badge-type">STRING (UUID / Google ID)</span></td>
                    <td><span class="badge-pk">PK</span></td>
                    <td>Identificador único do leitor no aplicativo. Gerado aleatoriamente ou obtido via Google OAuth.</td>
                </tr>
                <tr>
                    <td class="field-name">nome</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Nome de exibição do leitor. Utilizado nos certificados e cabeçalhos.</td>
                </tr>
                <tr>
                    <td class="field-name">email</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NULLABLE</td>
                    <td>E-mail do leitor (preenchido quando autenticado via Google Auth).</td>
                </tr>
                <tr>
                    <td class="field-name">foto</td>
                    <td><span class="badge-type">STRING (URL / Base64)</span></td>
                    <td>NULLABLE</td>
                    <td>Avatar do perfil do usuário obtido do Google ou padrão do sistema.</td>
                </tr>
                <tr>
                    <td class="field-name">metodo</td>
                    <td><span class="badge-type">ENUM ('google', 'manual')</span></td>
                    <td>NOT NULL</td>
                    <td>Modo pelo qual o usuário se identificou na aplicação.</td>
                </tr>
                <tr>
                    <td class="field-name">dataCriacao</td>
                    <td><span class="badge-type">DATETIME (ISO 8601)</span></td>
                    <td>NOT NULL</td>
                    <td>Timestamp do cadastro do leitor no dispositivo.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- TABELA 2: planos_leitura_configurados -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">📅 Tabela: planos_leitura_configurados (Planos de Leitura Ativos)</span>
            <span class="table-header-type">LocalStorage (JSON Array)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 18%;">Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Restrição</th>
                    <th>Descrição e Regras de Negócio</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">id</td>
                    <td><span class="badge-type">STRING (PK)</span></td>
                    <td><span class="badge-pk">PK</span></td>
                    <td>Chave única da instância do plano (ex: <code>plano_PlanoPIBJI_2026</code>).</td>
                </tr>
                <tr>
                    <td class="field-name">usuario_id</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-fk">FK</span></td>
                    <td>Chave estrangeira referenciando <code>db_usuarios_app.id</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">modelo</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Identificador do modelo: <code>PlanoPIBJI</code>, <code>Cronologico</code>, <code>Evangelhos</code>, <code>Parasha</code>, <code>Biblia365</code>, <code>AT</code>, <code>NT</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">ano</td>
                    <td><span class="badge-type">INTEGER</span></td>
                    <td>NOT NULL</td>
                    <td>Ano de vigência do cronograma (ex: 2026).</td>
                </tr>
                <tr>
                    <td class="field-name">nome</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Nome amigável de exibição do plano de leitura.</td>
                </tr>
                <tr>
                    <td class="field-name">dataInicio</td>
                    <td><span class="badge-type">DATE</span></td>
                    <td>NOT NULL</td>
                    <td>Data de início oficial das leituras.</td>
                </tr>
                <tr>
                    <td class="field-name">status</td>
                    <td><span class="badge-type">ENUM</span></td>
                    <td>NOT NULL</td>
                    <td>Estado atual: <code>'ativo'</code>, <code>'concluido'</code> ou <code>'pausado'</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">dataConclusao</td>
                    <td><span class="badge-type">DATETIME</span></td>
                    <td>NULLABLE</td>
                    <td>Registrado automaticamente ao concluir os 365 dias/passagens.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- QUEBRA DE PÁGINA PARA IMPRESSÃO PERFEITA -->
    <div class="page-break"></div>

    <!-- TABELA 3: progresso_leitura_diaria -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">✅ Tabela: progresso_leitura_diaria (Checkpoints de Leitura)</span>
            <span class="table-header-type">LocalStorage (Chaves Indexadas)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 18%;">Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Restrição</th>
                    <th>Descrição e Regras de Negócio</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">chave_composta</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-pk">PK</span></td>
                    <td>Formato: <code>plano_{modelo}_{ano}_dia_{dia}_lido</code> (ex: <code>plano_PlanoPIBJI_2026_dia_45_lido</code>).</td>
                </tr>
                <tr>
                    <td class="field-name">plano_id</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-fk">FK</span></td>
                    <td>Referência lógica para <code>planos_leitura_configurados.id</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">modelo</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Modelo do plano a que este dia pertence.</td>
                </tr>
                <tr>
                    <td class="field-name">ano</td>
                    <td><span class="badge-type">INTEGER</span></td>
                    <td>NOT NULL</td>
                    <td>Ano do plano.</td>
                </tr>
                <tr>
                    <td class="field-name">dia</td>
                    <td><span class="badge-type">INTEGER (1..365)</span></td>
                    <td>NOT NULL</td>
                    <td>Número sequencial do dia do plano.</td>
                </tr>
                <tr>
                    <td class="field-name">lido</td>
                    <td><span class="badge-type">BOOLEAN ('true' | 'false')</span></td>
                    <td>NOT NULL</td>
                    <td>Indicador de conclusão da porção de leitura pelo usuário.</td>
                </tr>
                <tr>
                    <td class="field-name">dataRegistro</td>
                    <td><span class="badge-type">DATETIME</span></td>
                    <td>NULLABLE</td>
                    <td>Timestamp do momento do clique de marcação da leitura.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- TABELA 4: certificados_conquistados -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">🎓 Tabela: certificados_conquistados (Certificados de Conclusão)</span>
            <span class="table-header-type">LocalStorage (JSON Array)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 18%;">Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Restrição</th>
                    <th>Descrição e Regras de Negócio</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">id</td>
                    <td><span class="badge-type">STRING (UUID)</span></td>
                    <td><span class="badge-pk">PK</span></td>
                    <td>Identificador criptográfico e único do certificado emitido.</td>
                </tr>
                <tr>
                    <td class="field-name">usuario_id</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-fk">FK</span></td>
                    <td>Chave estrangeira referenciando <code>db_usuarios_app.id</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">usuario_nome</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Nome do leitor registrado no momento da emissão (snapshot imutável).</td>
                </tr>
                <tr>
                    <td class="field-name">plano_modelo</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-fk">FK</span></td>
                    <td>Referência para o modelo do plano concluído com êxito.</td>
                </tr>
                <tr>
                    <td class="field-name">plano_nome</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Título oficial do plano impresso no certificado.</td>
                </tr>
                <tr>
                    <td class="field-name">ano</td>
                    <td><span class="badge-type">INTEGER</span></td>
                    <td>NOT NULL</td>
                    <td>Ano bíblico de conclusão do plano.</td>
                </tr>
                <tr>
                    <td class="field-name">dataConclusao</td>
                    <td><span class="badge-type">DATETIME (ISO)</span></td>
                    <td>NOT NULL</td>
                    <td>Data e hora exata em que o plano atingiu 100% das leituras.</td>
                </tr>
                <tr>
                    <td class="field-name">hashValidador</td>
                    <td><span class="badge-type">STRING (HASH)</span></td>
                    <td>NOT NULL</td>
                    <td>Código de verificação de autenticidade (ex: <code>PIBJI-2026-A8F2-99C1</code>).</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- TABELA 5: biblias (IndexedDB) -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">📖 Tabela: biblias (IndexedDB: BibliaOfflineDB.biblias)</span>
            <span class="table-header-type">IndexedDB (ObjectStore)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 18%;">Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Restrição</th>
                    <th>Descrição e Regras de Negócio</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">version_id</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td><span class="badge-pk">PK</span></td>
                    <td>Identificador da versão bíblica (ex: <code>pt_nvi</code>, <code>pt_acf</code>, <code>pt_aa</code>, <code>en_kjv</code>).</td>
                </tr>
                <tr>
                    <td class="field-name">nome</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>NOT NULL</td>
                    <td>Nome completo da tradução (ex: <i>Nova Versão Internacional</i>).</td>
                </tr>
                <tr>
                    <td class="field-name">idioma</td>
                    <td><span class="badge-type">STRING (2 letras)</span></td>
                    <td>NOT NULL</td>
                    <td>Código ISO do idioma (<code>pt</code>, <code>en</code>, <code>es</code>, <code>fr</code>, etc.).</td>
                </tr>
                <tr>
                    <td class="field-name">dataDownload</td>
                    <td><span class="badge-type">DATETIME</span></td>
                    <td>NOT NULL</td>
                    <td>Data em que a versão foi baixada para armazenamento offline.</td>
                </tr>
                <tr>
                    <td class="field-name">books</td>
                    <td><span class="badge-type">ARRAY [OBJECT]</span></td>
                    <td>NOT NULL</td>
                    <td>Coleção dos livros contendo: <code>abbrev</code>, <code>name</code> e <code>chapters[][]</code> (matriz de versículos).</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- TABELA 6: configuracoes_preferencias -->
    <div class="table-container">
        <div class="table-header-bar">
            <span class="table-header-title">⚙️ Tabela: configuracoes_preferencias (Preferências do Aplicativo)</span>
            <span class="table-header-type">LocalStorage (Chaves de Configuração)</span>
        </div>
        <table class="schema-table">
            <thead>
                <tr>
                    <th style="width: 25%;">Chave / Campo</th>
                    <th style="width: 14%;">Tipo</th>
                    <th style="width: 10%;">Padrão</th>
                    <th>Descrição e Efeito na Aplicação</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="field-name">biblia_versao_padrao</td>
                    <td><span class="badge-type">STRING</span></td>
                    <td>'pt_nvi'</td>
                    <td>Versão bíblica ativa para pesquisas, leituras e voz. FK para <code>biblias</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">biblia_tema_padrao</td>
                    <td><span class="badge-type">ENUM</span></td>
                    <td>'light'</td>
                    <td>Tema da interface: <code>'light'</code>, <code>'dark'</code>, <code>'sepia'</code> ou <code>'duolingo'</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">biblia_estilo_design</td>
                    <td><span class="badge-type">ENUM</span></td>
                    <td>'cinza_claro'</td>
                    <td>Paleta cromática: <code>'cinza_claro'</code>, <code>'monocromatico'</code> ou <code>'classico'</code>.</td>
                </tr>
                <tr>
                    <td class="field-name">biblia_fonte_padrao</td>
                    <td><span class="badge-type">FLOAT</span></td>
                    <td>1.125</td>
                    <td>Fator de escala de acessibilidade tipográfica (rem) para leitura sênior 50+.</td>
                </tr>
                <tr>
                    <td class="field-name">biblia_negrito</td>
                    <td><span class="badge-type">BOOLEAN</span></td>
                    <td>false</td>
                    <td>Define se os versículos da leitura devem ter peso tipográfico reforçado.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- QUEBRA DE PÁGINA PARA O DIAGRAMA E RELACIONAMENTOS -->
    <div class="page-break"></div>

    <!-- SEÇÃO 3: RELACIONAMENTOS -->
    <div class="section-title">3. Mapeamento dos Relacionamentos entre Entidades</div>
    <p>
        Abaixo estão descritos todos os relacionamentos lógicos e de integridade referencial que estruturam a sincronização entre os perfis de usuários, planos de leitura, controle de dias lidos e emissão de certificados:
    </p>

    <div class="diagram-box">
        <div class="rel-item">
            <span class="rel-source">db_usuarios_app (id)</span>
            <span class="rel-cardinality">1 : N</span>
            <span class="rel-target">planos_leitura_configurados (usuario_id)</span>
            <span class="rel-desc">Um leitor pode possuir múltiplos planos de leitura bíblica configurados simultaneamente (ex: PIBJI e Cronológico no mesmo ano).</span>
        </div>

        <div class="rel-item">
            <span class="rel-source">planos_leitura_configurados (id)</span>
            <span class="rel-cardinality">1 : N</span>
            <span class="rel-target">progresso_leitura_diaria (plano_id)</span>
            <span class="rel-desc">Cada plano configurado possui até 365 registros de progresso diário correspondentes às leituras programadas do calendário.</span>
        </div>

        <div class="rel-item">
            <span class="rel-source">db_usuarios_app (id)</span>
            <span class="rel-cardinality">1 : N</span>
            <span class="rel-target">certificados_conquistados (usuario_id)</span>
            <span class="rel-desc">Um usuário acumula certificados emitidos à medida que finaliza cada plano de leitura completo.</span>
        </div>

        <div class="rel-item">
            <span class="rel-source">planos_leitura_configurados (modelo)</span>
            <span class="rel-cardinality">1 : 1</span>
            <span class="rel-target">certificados_conquistados (plano_modelo)</span>
            <span class="rel-desc">A conclusão de um plano aciona o registro de um certificado específico para o modelo e ano concluídos.</span>
        </div>

        <div class="rel-item">
            <span class="rel-source">biblias (version_id)</span>
            <span class="rel-cardinality">1 : N</span>
            <span class="rel-target">configuracoes_preferencias (biblia_versao_padrao)</span>
            <span class="rel-desc">A versão selecionada nas preferências ou modal aponta diretamente para uma das traduções salvas no IndexedDB.</span>
        </div>
    </div>

    <!-- SEÇÃO 4: DIAGRAMA ENTIDADE-RELACIONAMENTO (ERD) -->
    <div class="section-title">4. Diagrama Entidade-Relacionamento (ERD)</div>
    <div style="text-align: center; margin: 15px 0;">
        <svg width="100%" height="340" viewBox="0 0 740 340" xmlns="http://www.w3.org/2000/svg" style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 8px;">
            <defs>
                <!-- Arrow marker -->
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
                </marker>
            </defs>

            <!-- Box: db_usuarios_app -->
            <g transform="translate(20, 30)">
                <rect width="200" height="120" rx="6" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2"/>
                <rect width="200" height="28" rx="6" fill="#1e3a8a"/>
                <text x="100" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">db_usuarios_app</text>
                <text x="10" y="48" fill="#b91c1c" font-size="9" font-weight="bold">🔑 id (PK)</text>
                <text x="10" y="66" fill="#334155" font-size="9">nome : STRING</text>
                <text x="10" y="84" fill="#334155" font-size="9">email : STRING</text>
                <text x="10" y="102" fill="#334155" font-size="9">metodo : ENUM</text>
                <text x="10" y="120" fill="#334155" font-size="9">dataCriacao : DATETIME</text>
            </g>

            <!-- Box: planos_leitura_configurados -->
            <g transform="translate(270, 30)">
                <rect width="210" height="135" rx="6" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2"/>
                <rect width="210" height="28" rx="6" fill="#1e3a8a"/>
                <text x="105" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">planos_leitura_configurados</text>
                <text x="10" y="48" fill="#b91c1c" font-size="9" font-weight="bold">🔑 id (PK)</text>
                <text x="10" y="66" fill="#4338ca" font-size="9" font-weight="bold">🔗 usuario_id (FK)</text>
                <text x="10" y="84" fill="#334155" font-size="9">modelo : STRING</text>
                <text x="10" y="102" fill="#334155" font-size="9">ano : INTEGER</text>
                <text x="10" y="120" fill="#334155" font-size="9">status : ENUM</text>
                <text x="10" y="138" fill="#334155" font-size="9">dataConclusao : DATE</text>
            </g>

            <!-- Box: progresso_leitura_diaria -->
            <g transform="translate(530, 30)">
                <rect width="190" height="120" rx="6" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2"/>
                <rect width="190" height="28" rx="6" fill="#1e3a8a"/>
                <text x="95" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">progresso_leitura_diaria</text>
                <text x="10" y="48" fill="#b91c1c" font-size="9" font-weight="bold">🔑 chave_composta (PK)</text>
                <text x="10" y="66" fill="#4338ca" font-size="9" font-weight="bold">🔗 plano_id (FK)</text>
                <text x="10" y="84" fill="#334155" font-size="9">dia : INTEGER (1..365)</text>
                <text x="10" y="102" fill="#334155" font-size="9">lido : BOOLEAN</text>
                <text x="10" y="120" fill="#334155" font-size="9">dataRegistro : DATETIME</text>
            </g>

            <!-- Box: certificados_conquistados -->
            <g transform="translate(20, 200)">
                <rect width="210" height="120" rx="6" fill="#f8fafc" stroke="#d97706" stroke-width="2"/>
                <rect width="210" height="28" rx="6" fill="#d97706"/>
                <text x="105" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">certificados_conquistados</text>
                <text x="10" y="48" fill="#b91c1c" font-size="9" font-weight="bold">🔑 id (PK)</text>
                <text x="10" y="66" fill="#4338ca" font-size="9" font-weight="bold">🔗 usuario_id (FK)</text>
                <text x="10" y="84" fill="#4338ca" font-size="9" font-weight="bold">🔗 plano_modelo (FK)</text>
                <text x="10" y="102" fill="#334155" font-size="9">hashValidador : STRING</text>
                <text x="10" y="120" fill="#334155" font-size="9">dataConclusao : DATETIME</text>
            </g>

            <!-- Box: biblias (IndexedDB) -->
            <g transform="translate(280, 210)">
                <rect width="200" height="110" rx="6" fill="#f8fafc" stroke="#059669" stroke-width="2"/>
                <rect width="200" height="28" rx="6" fill="#059669"/>
                <text x="100" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">IndexedDB: biblias</text>
                <text x="10" y="48" fill="#b91c1c" font-size="9" font-weight="bold">🔑 version_id (PK)</text>
                <text x="10" y="66" fill="#334155" font-size="9">nome : STRING</text>
                <text x="10" y="84" fill="#334155" font-size="9">idioma : STRING (pt, en)</text>
                <text x="10" y="102" fill="#334155" font-size="9">books : ARRAY[Book]</text>
            </g>

            <!-- Box: configuracoes_preferencias -->
            <g transform="translate(530, 210)">
                <rect width="190" height="110" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
                <rect width="190" height="28" rx="6" fill="#64748b"/>
                <text x="95" y="19" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">configuracoes_app</text>
                <text x="10" y="48" fill="#4338ca" font-size="9" font-weight="bold">🔗 versao_padrao (FK)</text>
                <text x="10" y="66" fill="#334155" font-size="9">tema : ENUM</text>
                <text x="10" y="84" fill="#334155" font-size="9">estilo : ENUM</text>
                <text x="10" y="102" fill="#334155" font-size="9">tamanhoFonte : FLOAT</text>
            </g>

            <!-- CONNECTIONS -->
            <!-- db_usuarios_app -> planos_leitura_configurados -->
            <line x1="220" y1="80" x2="265" y2="80" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" />
            <text x="242" y="72" fill="#1e3a8a" font-size="8" font-weight="bold" text-anchor="middle">1:N</text>

            <!-- planos_leitura_configurados -> progresso_leitura_diaria -->
            <line x1="480" y1="80" x2="525" y2="80" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" />
            <text x="502" y="72" fill="#1e3a8a" font-size="8" font-weight="bold" text-anchor="middle">1:N</text>

            <!-- db_usuarios_app -> certificados_conquistados -->
            <line x1="120" y1="150" x2="120" y2="195" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)" />
            <text x="135" y="178" fill="#1e3a8a" font-size="8" font-weight="bold">1:N</text>

            <!-- planos_leitura_configurados -> certificados_conquistados -->
            <path d="M 370 165 L 370 260 L 235 260" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,4" marker-end="url(#arrow)"/>
            <text x="310" y="254" fill="#d97706" font-size="8" font-weight="bold">Conclusão</text>

            <!-- biblias -> configuracoes_preferencias -->
            <line x1="480" y1="265" x2="525" y2="265" stroke="#059669" stroke-width="1.8" marker-end="url(#arrow)" />
            <text x="502" y="258" fill="#059669" font-size="8" font-weight="bold">1:N</text>
        </svg>
    </div>

    <!-- NOTA DE RODAPÉ -->
    <div class="footer-note">
        Documentação gerada automaticamente para o projeto <strong>Buscador Bíblico 50+</strong> • Arquitetura de Dados e Esquema de Relacionamentos © 2026.
    </div>

</body>
</html>`;

const htmlPath = path.join(__dirname, 'estrutura_tabelas_app.html');
const pdfPath = path.join(__dirname, 'Estrutura_Banco_Dados_App_Biblia.pdf');

fs.writeFileSync(htmlPath, htmlContent, 'utf8');
console.log('Arquivo HTML gerado com sucesso:', htmlPath);

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
if (fs.existsSync(edgePath)) {
    console.log('Executando Microsoft Edge headless para compilar PDF...');
    const cmd = `"${edgePath}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${htmlPath}"`;
    execSync(cmd);
    console.log('PDF gerado com sucesso em:', pdfPath);
} else {
    console.log('Edge não encontrado no caminho padrão.');
}
