/**
 * MOTOR DO PLANO DE LEITURA BÍBLICA: BÍBLIA 365
 * Tabela Oficial Predefinida para os 365 Dias (AT + NT + Salmos + Provérbios), Modos Alternativos
 * e Assistente de Reflexão Empática com IA.
 * @ 2026 - Bíblia em 1 Ano
 */

const NENHUM_NOME_LIVRO_365 = {
    'gn':'Gênesis','ex':'Êxodo','lv':'Levítico','nm':'Números','dt':'Deuteronômio','js':'Josué','jz':'Juízes','rt':'Rute',
    '1sm':'1 Samuel','2sm':'2 Samuel','1rs':'1 Reis','2rs':'2 Reis','1cr':'1 Crônicas','2cr':'2 Crônicas','ed':'Esdras',
    'ne':'Neemias','et':'Ester','job':'Jó','sl':'Salmos','pv':'Provérbios','ec':'Eclesiastes','ct':'Cânticos',
    'is':'Isaías','jr':'Jeremias','lm':'Lamentações','ez':'Ezequiel','dn':'Daniel','os':'Oseias','jl':'Joel',
    'am':'Amós','ob':'Obadias','jn':'Jonas','mq':'Miqueias','na':'Naum','hc':'Habacuque','sf':'Sofonias','ag':'Ageu',
    'zc':'Zacarias','ml':'Malaquias','mt':'Mateus','mc':'Marcos','lc':'Lucas','joao':'João','atos':'Atos','rm':'Romanos',
    '1co':'1 Coríntios','2co':'2 Coríntios','gl':'Gálatas','ef':'Efésios','fp':'Filipenses','cl':'Colossenses',
    '1ts':'1 Tessalonicenses','2ts':'2 Tessalonicenses','1tm':'1 Timóteo','2tm':'2 Timóteo','tt':'Tito','fm':'Filemom',
    'hb':'Hebreus','tg':'Tiago','1pe':'1 Pedro','2pe':'2 Pedro','1jo':'1 João','2jo':'2 João','3jo':'3 João',
    'jd':'Judas','ap':'Apocalipse'
};

const LIVROS_AT_365 = ['gn','ex','lv','nm','dt','js','jz','rt','1sm','2sm','1rs','2rs','1cr','2cr','ed','ne','et','job','is','jr','lm','ez','dn','os','jl','am','ob','jn','mq','na','hc','sf','ag','zc','ml'];
const CAPS_AT_365 = [50, 40, 27, 36, 34, 24, 21, 4, 31, 24, 22, 25, 29, 36, 10, 13, 10, 42, 66, 52, 5, 48, 12, 14, 3, 9, 1, 4, 7, 3, 3, 3, 2, 14, 4]; // 929 caps

const LIVROS_NT_365 = ['mt','mc','lc','joao','atos','rm','1co','2co','gl','ef','fp','cl','1ts','2ts','1tm','2tm','tt','fm','hb','tg','1pe','2pe','1jo','2jo','3jo','jd','ap'];
const CAPS_NT_365 = [28, 16, 24, 21, 28, 16, 16, 13, 6, 6, 4, 4, 5, 3, 6, 4, 3, 1, 13, 5, 5, 3, 5, 1, 1, 1, 22]; // 260 caps

const LISTA_929_AT = (() => {
    const arr = [];
    for (let i = 0; i < LIVROS_AT_365.length; i++) {
        const ab = LIVROS_AT_365[i];
        const caps = CAPS_AT_365[i];
        for (let c = 1; c <= caps; c++) {
            arr.push({ abrev: ab, cap: c });
        }
    }
    return arr;
})();

const LISTA_260_NT = (() => {
    const arr = [];
    for (let i = 0; i < LIVROS_NT_365.length; i++) {
        const ab = LIVROS_NT_365[i];
        const caps = CAPS_NT_365[i];
        for (let c = 1; c <= caps; c++) {
            arr.push({ abrev: ab, cap: c });
        }
    }
    return arr;
})();

// TABELA OFICIAL PREDEFINIDA BÍBLIA 365
const TABELA_PREDEFINIDA_365 = {
    1: { at: "Gênesis 1–2", nt: "Mateus 1", sl: "Salmo 1", pv: "Provérbios 1:1-7" },
    2: { at: "Gênesis 3–5", nt: "Mateus 2", sl: "Salmo 2", pv: "Provérbios 1:8-19" },
    3: { at: "Gênesis 6–8", nt: "Mateus 3", sl: "Salmo 3", pv: "Provérbios 1:20-33" },
    4: { at: "Gênesis 9–11", nt: "Mateus 4", sl: "Salmo 4", pv: "Provérbios 2:1-9" },
    5: { at: "Gênesis 12–14", nt: "Mateus 5:1-26", sl: "Salmo 5", pv: "Provérbios 2:10-22" },
    6: { at: "Gênesis 15–17", nt: "Mateus 5:27-48", sl: "Salmo 6", pv: "Provérbios 3:1-10" },
    7: { at: "Gênesis 18–19", nt: "Mateus 6", sl: "Salmo 7", pv: "Provérbios 3:11-20" },
    8: { at: "Gênesis 20–22", nt: "Mateus 7", sl: "Salmo 8", pv: "Provérbios 3:21-35" },
    9: { at: "Gênesis 23–24", nt: "Mateus 8", sl: "Salmo 9:1-10", pv: "Provérbios 4:1-9" },
    10: { at: "Gênesis 25–26", nt: "Mateus 9:1-17", sl: "Salmo 9:11-20", pv: "Provérbios 4:10-19" },
    11: { at: "Gênesis 27–28", nt: "Mateus 9:18-38", sl: "Salmo 10:1-11", pv: "Provérbios 4:20-27" },
    12: { at: "Gênesis 29–30", nt: "Mateus 10:1-23", sl: "Salmo 10:12-18", pv: "Provérbios 5:1-14" },
    13: { at: "Gênesis 31–32", nt: "Mateus 10:24-42", sl: "Salmo 11", pv: "Provérbios 5:15-23" },
    14: { at: "Gênesis 33–35", nt: "Mateus 11", sl: "Salmo 12", pv: "Provérbios 6:1-11" },
    15: { at: "Gênesis 36–37", nt: "Mateus 12:1-21", sl: "Salmo 13", pv: "Provérbios 6:12-19" },
    16: { at: "Gênesis 38–40", nt: "Mateus 12:22-50", sl: "Salmo 14", pv: "Provérbios 6:20-35" },
    17: { at: "Gênesis 41", nt: "Mateus 13:1-30", sl: "Salmo 15", pv: "Provérbios 7:1-5" },
    18: { at: "Gênesis 42–43", nt: "Mateus 13:31-58", sl: "Salmo 16", pv: "Provérbios 7:6-27" },
    19: { at: "Gênesis 44–45", nt: "Mateus 14", sl: "Salmo 17", pv: "Provérbios 8:1-11" },
    20: { at: "Gênesis 46–48", nt: "Mateus 15:1-20", sl: "Salmo 18:1-24", pv: "Provérbios 8:12-21" },
    21: { at: "Gênesis 49–50", nt: "Mateus 15:21-39", sl: "Salmo 18:25-50", pv: "Provérbios 8:22-36" },
    22: { at: "Êxodo 1–3", nt: "Mateus 16", sl: "Salmo 19", pv: "Provérbios 9:1-12" },
    23: { at: "Êxodo 4–6", nt: "Mateus 17", sl: "Salmo 20", pv: "Provérbios 9:13-18" },
    24: { at: "Êxodo 7–8", nt: "Mateus 18:1-20", sl: "Salmo 21", pv: "Provérbios 10:1-10" },
    25: { at: "Êxodo 9–10", nt: "Mateus 18:21-35", sl: "Salmo 22:1-11", pv: "Provérbios 10:11-20" },
    26: { at: "Êxodo 11–12", nt: "Mateus 19", sl: "Salmo 22:12-31", pv: "Provérbios 10:21-32" },
    27: { at: "Êxodo 13–15", nt: "Mateus 20:1-16", sl: "Salmo 23", pv: "Provérbios 11:1-8" },
    28: { at: "Êxodo 16–18", nt: "Mateus 20:17-34", sl: "Salmo 24", pv: "Provérbios 11:9-18" },
    29: { at: "Êxodo 19–20", nt: "Mateus 21:1-22", sl: "Salmo 25:1-11", pv: "Provérbios 11:19-28" },
    30: { at: "Êxodo 21–22", nt: "Mateus 21:23-46", sl: "Salmo 25:12-22", pv: "Provérbios 11:29-31" },
    31: { at: "Êxodo 23–24", nt: "Mateus 22:1-22", sl: "Salmo 26", pv: "Provérbios 12:1-10" }
};

const MODOS_BIBLIA_365 = {
    'padrao': {
        id: 'padrao',
        nome: 'Integral em 1 Ano (Padrão)',
        subtitulo: 'AT + NT + Salmos + Provérbios Diários',
        descricao: 'Leitura diária completa com os 4 blocos bíblicos integrados.'
    },
    'dianoite': {
        id: 'dianoite',
        nome: 'Divisão Manhã & Noite (1 Ano)',
        subtitulo: 'Manhã: NT & Salmos | Noite: AT & Provérbios',
        descricao: 'A mesma leitura em 1 ano, organizada em 2 momentos devocionais por dia.'
    },
    'dois_anos': {
        id: 'dois_anos',
        nome: 'Plano em 2 Anos',
        subtitulo: 'Ano 1: AT & Provérbios | Ano 2: NT & Salmos',
        descricao: 'Ritmo suave dividindo o conteúdo integral ao longo de 24 meses.'
    },
    'tres_anos': {
        id: 'tres_anos',
        nome: 'Plano em 3 Anos',
        subtitulo: 'Ano 1: AT | Ano 2: NT | Ano 3: Salmos & Provérbios',
        descricao: 'Aprofundamento calmo com 1 bloco diário focado por ano.'
    },
    'louvor_sabedoria': {
        id: 'louvor_sabedoria',
        nome: 'Louvor e Sabedoria em 1 Ano',
        subtitulo: 'Exclusivo Salmos & Provérbios',
        descricao: 'Foco exclusivo em cânticos de adoração e conselhos práticos de vida.'
    }
};

const DIAS_SEMANA_NOMES_365 = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_NOMES_365 = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

class PlanoBiblia365EngineClass {
    constructor() {
        this.STORAGE_CONFIGS = 'biblia365_configs';
        this.STORAGE_LIDOS = 'biblia365_dias_lidos';
        this.STORAGE_REFLEXOES = 'biblia365_reflexoes';
    }

    getConfigs() {
        try {
            const raw = localStorage.getItem(this.STORAGE_CONFIGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    startDate: parsed.startDate || new Date().toISOString().split('T')[0],
                    modoLeitura: MODOS_BIBLIA_365[parsed.modoLeitura] ? parsed.modoLeitura : 'padrao',
                    anoAtualPlano: Math.min(3, Math.max(1, parseInt(parsed.anoAtualPlano, 10) || 1)),
                    daysPerWeek: parseInt(parsed.daysPerWeek, 10) || 7
                };
            }
        } catch (e) {}

        return {
            startDate: new Date().toISOString().split('T')[0],
            modoLeitura: 'padrao',
            anoAtualPlano: 1,
            daysPerWeek: 7
        };
    }

    saveConfigs(novasConfigs) {
        const atuais = this.getConfigs();
        const mescladas = { ...atuais, ...novasConfigs };
        if (novasConfigs.modoLeitura && MODOS_BIBLIA_365[novasConfigs.modoLeitura]) {
            mescladas.modoLeitura = novasConfigs.modoLeitura;
        }
        localStorage.setItem(this.STORAGE_CONFIGS, JSON.stringify(mescladas));
        return mescladas;
    }

    getDiasLidosMap() {
        try {
            const raw = localStorage.getItem(this.STORAGE_LIDOS);
            if (raw) return JSON.parse(raw);
        } catch (e) {}
        return {};
    }

    isDiaLido(dia) {
        const map = this.getDiasLidosMap();
        return !!map[dia];
    }

    setDiaLido(dia, lido) {
        const map = this.getDiasLidosMap();
        if (lido) map[dia] = true;
        else delete map[dia];
        localStorage.setItem(this.STORAGE_LIDOS, JSON.stringify(map));
    }

    marcarTodos(lido) {
        if (!lido) {
            localStorage.removeItem(this.STORAGE_LIDOS);
            return;
        }
        const agenda = this.gerarAgenda();
        const map = {};
        for (let b of agenda) {
            map[b.dia] = true;
        }
        localStorage.setItem(this.STORAGE_LIDOS, JSON.stringify(map));
    }

    getReflexoesMap() {
        try {
            const raw = localStorage.getItem(this.STORAGE_REFLEXOES);
            if (raw) return JSON.parse(raw);
        } catch(e) {}
        return {};
    }

    getReflexaoDoDia(dia) {
        const map = this.getReflexoesMap();
        return map[dia] || null;
    }

    salvarReflexao(dia, textoUser) {
        const map = this.getReflexoesMap();
        if (!textoUser || !textoUser.trim()) {
            delete map[dia];
            localStorage.setItem(this.STORAGE_REFLEXOES, JSON.stringify(map));
            return null;
        }

        const agenda = this.gerarAgenda();
        const blocoDia = agenda.find(b => b.dia === dia) || { leituras: {} };
        const insight = this.gerarInsightReflexao(textoUser, blocoDia);

        const obj = {
            dia: dia,
            texto: textoUser.trim(),
            insight: insight,
            dataIso: new Date().toISOString()
        };

        map[dia] = obj;
        localStorage.setItem(this.STORAGE_REFLEXOES, JSON.stringify(map));
        return obj;
    }

    gerarInsightReflexao(textoUser, blocoDia) {
        if (!textoUser || !textoUser.trim()) return null;
        const txt = textoUser.trim().toLowerCase();

        let sentimento = 'geral';
        if (/\b(obrigad[oa]|gratidao|grato|grata|louvor|louvar|abencoad[oa]|alegria|alegre|vitoria|gracas|graça)\b/i.test(txt)) {
            sentimento = 'gratidao';
        } else if (/\b(ansios[oa]|ansiedade|preocupad[oa]|preocupacao|medo|incerteza|futuro|angustia|aflicao|pressao)\b/i.test(txt)) {
            sentimento = 'ansiedade';
        } else if (/\b(duvida|incerto|caminho|direcao|decisao|sabedoria|entender|confus[oa]|orientacao)\b/i.test(txt)) {
            sentimento = 'duvida';
        } else if (/\b(cansad[oa]|cansaco|fraqueza|fraco|fraca|desanimo|luta|dificil|dor|triste|tristeza|sofrer)\b/i.test(txt)) {
            sentimento = 'cansaço';
        } else if (/\b(paz|fe|confianca|confiar|esperanca|amor|perdao|familia|restauracao|renovo)\b/i.test(txt)) {
            sentimento = 'fe';
        }

        const leituras = blocoDia.leituras || {};
        const refPrincipal = leituras.novo_testamento || leituras.salmos || leituras.antigo_testamento || leituras.proverbios || 'a Palavra de hoje';

        let insight = '';
        switch (sentimento) {
            case 'gratidao':
                insight = `Sua gratidão reflete o espírito de louvor presente nas leituras de hoje (${refPrincipal}). Continuar reconhecendo a bondade do Senhor renova sua fé e fortalece seu coração a cada dia.`;
                break;
            case 'ansiedade':
                insight = `Entregar suas preocupações ao meditar em ${refPrincipal} traz o descanso que só a presença de Deus proporciona. Lembre-se de que a paz divina excede todo o entendimento e guarda os seus pensamentos.`;
                break;
            case 'duvida':
                insight = `A busca por sabedoria em sua reflexão encontra eco perfeito nos ensinamentos lidos em ${refPrincipal}. O Senhor promete guiar os passos daqueles que buscam a Sua instrução com coração sincero.`;
                break;
            case 'cansaço':
                insight = `Em momentos de fraqueza, a leitura de hoje em ${refPrincipal} lembra que Deus dá força ao cansado e multiplica o poder ao fraco. Descanse na promessa de que a Sua graça lhe basta.`;
                break;
            case 'fe':
            default:
                insight = `Sua reflexão sincera conecta-se profundamente com as verdades eternas meditadas hoje em ${refPrincipal}. Guardar estas palavras no coração sustentará seus passos e abençoará sua caminhada.`;
                break;
        }

        return insight;
    }

    gerarBase365() {
        const base = [];
        for (let dia = 1; dia <= 365; dia++) {
            // Checa se existe registro na Tabela Oficial Predefinida
            if (TABELA_PREDEFINIDA_365[dia]) {
                const itemDef = TABELA_PREDEFINIDA_365[dia];
                base.push({
                    dia_id: dia,
                    rawLeituras: {
                        antigo_testamento: itemDef.at,
                        novo_testamento: itemDef.nt,
                        salmos: itemDef.sl,
                        proverbios: itemDef.pv
                    }
                });
                continue;
            }

            // Para os dias subsequentes (32 a 365): Cálculo sequencial
            const sAT = Math.floor((dia - 1) * (929 / 365));
            const eAT = Math.min(928, Math.floor(dia * (929 / 365)) - 1);
            const capsATDoDia = LISTA_929_AT.slice(sAT, eAT + 1);

            let atRef = '';
            if (capsATDoDia.length > 0) {
                const prim = capsATDoDia[0];
                const ult = capsATDoDia[capsATDoDia.length - 1];
                const nPrim = NENHUM_NOME_LIVRO_365[prim.abrev] || prim.abrev;
                if (prim.abrev === ult.abrev) {
                    atRef = prim.cap === ult.cap ? `${nPrim} ${prim.cap}` : `${nPrim} ${prim.cap}–${ult.cap}`;
                } else {
                    const nUlt = NENHUM_NOME_LIVRO_365[ult.abrev] || ult.abrev;
                    atRef = `${nPrim} ${prim.cap} - ${nUlt} ${ult.cap}`;
                }
            }

            const idxNT = Math.min(259, Math.floor((dia - 1) * (260 / 365)));
            const itemNT = LISTA_260_NT[idxNT];
            const nNT = NENHUM_NOME_LIVRO_365[itemNT.abrev] || itemNT.abrev;
            const ntRef = `${nNT} ${itemNT.cap}`;

            const idxSL = (dia - 1) % 150 + 1;
            const slRef = `Salmo ${idxSL}`;

            const capPV = (dia - 1) % 31 + 1;
            const pvRef = `Provérbios ${capPV}`;

            base.push({
                dia_id: dia,
                rawLeituras: {
                    antigo_testamento: atRef,
                    novo_testamento: ntRef,
                    salmos: slRef,
                    proverbios: pvRef
                }
            });
        }
        return base;
    }

    gerarAgenda() {
        const configs = this.getConfigs();
        const base = this.gerarBase365();
        const modo = configs.modoLeitura;
        const anoAtual = configs.anoAtualPlano;

        let dataCursor = new Date(configs.startDate + 'T00:00:00');
        if (isNaN(dataCursor.getTime())) {
            dataCursor = new Date();
        }

        const agenda = [];

        for (let i = 0; i < 365; i++) {
            const itemBase = base[i];
            const dia = itemBase.dia_id;

            if (i > 0) {
                do {
                    dataCursor.setDate(dataCursor.getDate() + 1);
                } while (!this.diaPermitidoNaSemana(dataCursor.getDay(), configs.daysPerWeek));
            } else {
                while (!this.diaPermitidoNaSemana(dataCursor.getDay(), configs.daysPerWeek)) {
                    dataCursor.setDate(dataCursor.getDate() + 1);
                }
            }

            const dataIso = dataCursor.toISOString().split('T')[0];
            const diaSemana = DIAS_SEMANA_NOMES_365[dataCursor.getDay()];
            const dataFmt = `${String(dataCursor.getDate()).padStart(2, '0')}/${MESES_NOMES_365[dataCursor.getMonth()]}`;

            // Filtragem dos blocos conforme FUNCIONALIDADE 2 (MODOS ALTERNATIVOS)
            let leiturasMap = {};
            let modoRotulo = '';

            if (modo === 'padrao' || modo === 'dianoite') {
                leiturasMap = { ...itemBase.rawLeituras };
                modoRotulo = (modo === 'dianoite') ? 'Dia / Noite (Manhã & Noite)' : 'Integral (4 Blocos)';
            } else if (modo === 'dois_anos') {
                if (anoAtual === 1) {
                    leiturasMap = {
                        antigo_testamento: itemBase.rawLeituras.antigo_testamento,
                        proverbios: itemBase.rawLeituras.proverbios
                    };
                    modoRotulo = '2 Anos (Ano 1: AT & Provérbios)';
                } else {
                    leiturasMap = {
                        novo_testamento: itemBase.rawLeituras.novo_testamento,
                        salmos: itemBase.rawLeituras.salmos
                    };
                    modoRotulo = '2 Anos (Ano 2: NT & Salmos)';
                }
            } else if (modo === 'tres_anos') {
                if (anoAtual === 1) {
                    leiturasMap = { antigo_testamento: itemBase.rawLeituras.antigo_testamento };
                    modoRotulo = '3 Anos (Ano 1: Antigo Testamento)';
                } else if (anoAtual === 2) {
                    leiturasMap = { novo_testamento: itemBase.rawLeituras.novo_testamento };
                    modoRotulo = '3 Anos (Ano 2: Novo Testamento)';
                } else {
                    leiturasMap = { salmos: itemBase.rawLeituras.salmos, proverbios: itemBase.rawLeituras.proverbios };
                    modoRotulo = '3 Anos (Ano 3: Salmos & Provérbios)';
                }
            } else if (modo === 'louvor_sabedoria') {
                leiturasMap = {
                    salmos: itemBase.rawLeituras.salmos,
                    proverbios: itemBase.rawLeituras.proverbios
                };
                modoRotulo = 'Louvor & Sabedoria';
            }

            const refsList = Object.values(itemBase.rawLeituras).filter(Boolean);
            const refResumida = Object.values(leiturasMap)
                .filter(x => typeof x === 'string' && x.trim() !== '')
                .map(x => x.replace(/^[☀️🌙]\s*(?:AT|NT|Salmos|Provérbios|Manhã|Noite)?\s*:?\s*/i, ''))
                .join(' • ');

            agenda.push({
                dia: dia,
                totalDias: 365,
                dataIso: dataIso,
                dataFmt: dataFmt,
                diaSemanaFmt: diaSemana,
                ref: refResumida || refsList[0],
                leituras: leiturasMap,
                rawBase: itemBase,
                modoRotulo: modoRotulo,
                espaco_reflexao: {
                    titulo: "Reflexões do Dia",
                    placeholder: "O que se destacou nas leituras de hoje? Registre aqui seu motivo de oração ou agradecimento."
                }
            });
        }

        return agenda;
    }

    diaPermitidoNaSemana(dayOfWeek, daysPerWeek) {
        if (daysPerWeek >= 7) return true;
        if (daysPerWeek === 6) return dayOfWeek !== 0;
        if (daysPerWeek === 5) return dayOfWeek >= 1 && dayOfWeek <= 5;
        return true;
    }

    extrairCapitulosDoDia(dia) {
        const agenda = this.gerarAgenda();
        const bloco = agenda.find(b => b.dia === dia);
        if (!bloco) return [{ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' }];

        const caps = [];
        const raw = bloco.rawBase.rawLeituras;
        const modo = this.getConfigs().modoLeitura;
        const anoAtual = this.getConfigs().anoAtualPlano;

        const incluirAT = (modo === 'padrao' || modo === 'dianoite' || (modo === 'dois_anos' && anoAtual === 1) || (modo === 'tres_anos' && anoAtual === 1));
        const incluirNT = (modo === 'padrao' || modo === 'dianoite' || (modo === 'dois_anos' && anoAtual === 2) || (modo === 'tres_anos' && anoAtual === 2));
        const incluirSL = (modo === 'padrao' || modo === 'dianoite' || (modo === 'dois_anos' && anoAtual === 2) || (modo === 'tres_anos' && anoAtual === 3) || modo === 'louvor_sabedoria');
        const incluirPV = (modo === 'padrao' || modo === 'dianoite' || (modo === 'dois_anos' && anoAtual === 1) || (modo === 'tres_anos' && anoAtual === 3) || modo === 'louvor_sabedoria');

        const MAPA_ABREV_365 = {
            'genesis':'gn','exodo':'ex','levitico':'lv','numeros':'nm','deuteronomio':'dt','josue':'js','juizes':'jz','rute':'rt',
            '1samuel':'1sm','2samuel':'2sm','1reis':'1rs','2reis':'2rs','1cronicas':'1cr','2cronicas':'2cr','esdras':'ed','neemias':'ne',
            'ester':'et','jo':'job','job':'job','salmo':'sl','salmos':'sl','proverbio':'pv','proverbios':'pv','eclesiastes':'ec','canticos':'ct',
            'isaias':'is','jeremias':'jr','lamentacoes':'lm','ezequiel':'ez','daniel':'dn','oseias':'os','joel':'jl','amos':'am',
            'obadias':'ob','jonas':'jn','miqueias':'mq','naum':'na','habacuque':'hc','sofonias':'sf','ageu':'ag','zacarias':'zc',
            'malaquias':'ml','mateus':'mt','marcos':'mc','lucas':'lc','joao':'joao','atos':'atos','romanos':'rm','1corintios':'1co',
            '2corintios':'2co','galatas':'gl','efesios':'ef','filipenses':'fp','colossenses':'cl','1tessalonicenses':'1ts','2tessalonicenses':'2ts',
            '1timoteo':'1tm','2timoteo':'2tm','tito':'tt','filemom':'fm','hebreus':'hb','tiago':'tg','1pedro':'1pe','2pedro':'2pe',
            '1joao':'1jo','2joao':'2jo','3joao':'3jo','judas':'jd','apocalipse':'ap'
        };

        const parseRefStr = (refStr) => {
            if (!refStr) return [];

            // 1. Se a função global parseReferencia estiver disponível no window
            if (typeof window !== 'undefined' && typeof window.parseReferencia === 'function') {
                const cleanRef = refStr.replace(/–|—/g, '-').trim();

                // Tratamento para referências que cruzam livros diferentes (ex.: "Êxodo 39 - Levítico 2")
                if (cleanRef.includes(' - ')) {
                    const sub = cleanRef.split(' - ');
                    if (sub.length === 2) {
                        const p1 = window.parseReferencia(sub[0].trim());
                        const p2 = window.parseReferencia(sub[1].trim());

                        if (p1 && p2) {
                            const ordem = (typeof window.ordemLivros !== 'undefined') ? window.ordemLivros : Object.keys(NENHUM_NOME_LIVRO_365);
                            const idx1 = ordem.indexOf(p1.abrev);
                            const idx2 = ordem.indexOf(p2.abrev);

                            if (idx1 !== -1 && idx2 !== -1 && idx1 <= idx2) {
                                const arrRes = [];
                                for (let i = idx1; i <= idx2; i++) {
                                    const ab = ordem[i];
                                    const capsLivro = (typeof window.bibleChaptersCount !== 'undefined' && window.bibleChaptersCount[i]) ? window.bibleChaptersCount[i] : 50;
                                    const startC = (i === idx1) ? p1.capitulo : 1;
                                    const endC = (i === idx2) ? p2.capitulo : capsLivro;

                                    for (let c = startC; c <= endC; c++) {
                                        let gVal = (window.planoTracker && window.planoTracker.getG) ? window.planoTracker.getG(ab, c) : 1;
                                        let nLivro = (window.nomesLivros && window.nomesLivros[ab]) ? window.nomesLivros[ab] : (NENHUM_NOME_LIVRO_365[ab] || ab);
                                        arrRes.push({
                                            abrev: ab,
                                            cap: c,
                                            versoInicio: (i === idx1 && c === p1.capitulo) ? p1.versoInicio : null,
                                            versoFim: (i === idx1 && c === p1.capitulo) ? p1.versoFim : ((i === idx2 && c === p2.capitulo) ? p2.versoFim : null),
                                            g: gVal,
                                            nomeLivro: nLivro
                                        });
                                    }
                                }
                                if (arrRes.length > 0) return arrRes;
                            }
                        }
                    }
                }

                // Referência padrão ou faixa do mesmo livro (ex: "Gênesis 12-14" ou "Mateus 5:1-26")
                const p = window.parseReferencia(cleanRef);
                if (p) {
                    const mRange = cleanRef.match(/(\d+)\s*-\s*(\d+)$/);
                    let capInicio = p.capitulo;
                    let capFim = (mRange && p.versoInicio === null) ? parseInt(mRange[2], 10) : p.capitulo;

                    const arrRes = [];
                    for (let c = capInicio; c <= capFim; c++) {
                        let gVal = (window.planoTracker && window.planoTracker.getG) ? window.planoTracker.getG(p.abrev, c) : 1;
                        let nLivro = (window.nomesLivros && window.nomesLivros[p.abrev]) ? window.nomesLivros[p.abrev] : (NENHUM_NOME_LIVRO_365[p.abrev] || p.abrev);
                        arrRes.push({
                            abrev: p.abrev,
                            cap: c,
                            versoInicio: (c === capInicio) ? p.versoInicio : null,
                            versoFim: (c === capInicio) ? p.versoFim : null,
                            g: gVal,
                            nomeLivro: nLivro
                        });
                    }
                    if (arrRes.length > 0) return arrRes;
                }
            }

            // Fallback independente
            const cleanRef = refStr.replace(/–|—/g, '-').trim();
            const match = cleanRef.match(/^([1-3]?[A-Za-záàâãéêíóôõúçJó\s]+?)\s*(\d+)(?::(\d+)(?:-(\d+))?)?(?:\s*-\s*(\d+))?$/i);
            if (!match) return [];

            let nomeLivroRaw = match[1].trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (nomeLivroRaw === 'salmo') nomeLivroRaw = 'salmos';
            if (nomeLivroRaw === 'proverbio') nomeLivroRaw = 'proverbios';

            let abrev = MAPA_ABREV_365[nomeLivroRaw] || nomeLivroRaw;
            let capInicio = parseInt(match[2], 10);
            let vInicio = match[3] ? parseInt(match[3], 10) : null;
            let vFim = match[4] ? parseInt(match[4], 10) : vInicio;
            let capFim = match[5] ? parseInt(match[5], 10) : capInicio;

            const arr = [];
            for (let c = capInicio; c <= capFim; c++) {
                let gVal = (typeof window !== 'undefined' && window.planoTracker && window.planoTracker.getG) ? window.planoTracker.getG(abrev, c) : 1;
                let nLivro = (typeof window !== 'undefined' && window.nomesLivros && window.nomesLivros[abrev]) ? window.nomesLivros[abrev] : (NENHUM_NOME_LIVRO_365[abrev] || abrev);
                arr.push({
                    abrev: abrev,
                    cap: c,
                    versoInicio: (c === capInicio) ? vInicio : null,
                    versoFim: (c === capInicio) ? vFim : null,
                    g: gVal,
                    nomeLivro: nLivro
                });
            }
            return arr;
        };

        if (incluirAT && raw.antigo_testamento) {
            caps.push(...parseRefStr(raw.antigo_testamento));
        }
        if (incluirNT && raw.novo_testamento) {
            caps.push(...parseRefStr(raw.novo_testamento));
        }
        if (incluirSL && raw.salmos) {
            caps.push(...parseRefStr(raw.salmos));
        }
        if (incluirPV && raw.proverbios) {
            caps.push(...parseRefStr(raw.proverbios));
        }

        return caps.length > 0 ? caps : [{ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' }];
    }

    calcularMetricas() {
        const configs = this.getConfigs();
        const agenda = this.gerarAgenda();
        const totalDias = 365;

        const hojeIso = new Date().toISOString().split('T')[0];
        let diasLidos = 0;
        let proximoPendente = null;
        let blocoDeHoje = null;

        for (let b of agenda) {
            const lido = this.isDiaLido(b.dia);
            if (lido) {
                diasLidos++;
            } else if (!proximoPendente) {
                proximoPendente = b;
            }

            if (b.dataIso === hojeIso) {
                blocoDeHoje = b;
            }
        }

        if (!blocoDeHoje) {
            blocoDeHoje = proximoPendente || agenda[0];
        }

        const percentualGlobal = Math.min(100, Math.round((diasLidos / totalDias) * 100));

        let diasEsperadosAteHoje = 0;
        for (let b of agenda) {
            if (b.dataIso <= hojeIso) {
                diasEsperadosAteHoje++;
            } else {
                break;
            }
        }

        const atraso = Math.max(0, diasEsperadosAteHoje - diasLidos);
        const emDia = (atraso === 0);
        const ultimoDiaAgenda = agenda[agenda.length - 1];
        const dataFimProjetadaFmt = ultimoDiaAgenda ? `${ultimoDiaAgenda.dataFmt} (${ultimoDiaAgenda.diaSemanaFmt})` : '--';
        const modoInfo = MODOS_BIBLIA_365[configs.modoLeitura] || MODOS_BIBLIA_365['padrao'];

        return {
            totalDias: totalDias,
            diasLidos: diasLidos,
            percentualGlobal: percentualGlobal,
            blocoDeHoje: blocoDeHoje,
            proximoPendente: proximoPendente,
            agenda: agenda,
            modoInfo: modoInfo,
            emDia: emDia,
            atraso: atraso,
            dataFimProjetadaFmt: dataFimProjetadaFmt,
            configs: configs
        };
    }
}

const PlanoBiblia365Engine = new PlanoBiblia365EngineClass();
