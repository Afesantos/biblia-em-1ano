/**
 * MOTOR DO PLANO DE LEITURA BÍBLICA: SOMENTE O NOVO TESTAMENTO (260 CAPÍTULOS)
 * 27 Livros: De Mateus a Apocalipse
 * Divisões: Evangelhos, Histórico (Atos), Epístolas Paulinas, Epístolas Gerais e Profecia.
 * @ 2026 - Bíblia em 1 Ano
 */

const LIVROS_NT_CANON = [
    { abrev: 'mt', nome: 'Mateus', caps: 28, secao: 'Evangelhos' },
    { abrev: 'mc', nome: 'Marcos', caps: 16, secao: 'Evangelhos' },
    { abrev: 'lc', nome: 'Lucas', caps: 24, secao: 'Evangelhos' },
    { abrev: 'joao', nome: 'João', caps: 21, secao: 'Evangelhos' },
    { abrev: 'at', nome: 'Atos dos Apóstolos', caps: 28, secao: 'História da Igreja' },
    { abrev: 'rm', nome: 'Romanos', caps: 16, secao: 'Epístolas Paulinas' },
    { abrev: '1co', nome: '1 Coríntios', caps: 16, secao: 'Epístolas Paulinas' },
    { abrev: '2co', nome: '2 Coríntios', caps: 13, secao: 'Epístolas Paulinas' },
    { abrev: 'gl', nome: 'Gálatas', caps: 6, secao: 'Epístolas Paulinas' },
    { abrev: 'ef', nome: 'Efésios', caps: 6, secao: 'Epístolas Paulinas' },
    { abrev: 'fp', nome: 'Filipenses', caps: 4, secao: 'Epístolas Paulinas' },
    { abrev: 'cl', nome: 'Colossenses', caps: 4, secao: 'Epístolas Paulinas' },
    { abrev: '1ts', nome: '1 Tessalonicenses', caps: 5, secao: 'Epístolas Paulinas' },
    { abrev: '2ts', nome: '2 Tessalonicenses', caps: 3, secao: 'Epístolas Paulinas' },
    { abrev: '1tm', nome: '1 Timóteo', caps: 6, secao: 'Epístolas Paulinas' },
    { abrev: '2tm', nome: '2 Timóteo', caps: 4, secao: 'Epístolas Paulinas' },
    { abrev: 'tt', nome: 'Tito', caps: 3, secao: 'Epístolas Paulinas' },
    { abrev: 'fm', nome: 'Filemom', caps: 1, secao: 'Epístolas Paulinas' },
    { abrev: 'hb', nome: 'Hebreus', caps: 13, secao: 'Epístolas Gerais' },
    { abrev: 'tg', nome: 'Tiago', caps: 5, secao: 'Epístolas Gerais' },
    { abrev: '1pe', nome: '1 Pedro', caps: 5, secao: 'Epístolas Gerais' },
    { abrev: '2pe', nome: '2 Pedro', caps: 3, secao: 'Epístolas Gerais' },
    { abrev: '1jo', nome: '1 João', caps: 5, secao: 'Epístolas Gerais' },
    { abrev: '2jo', nome: '2 João', caps: 1, secao: 'Epístolas Gerais' },
    { abrev: '3jo', nome: '3 João', caps: 1, secao: 'Epístolas Gerais' },
    { abrev: 'jd', nome: 'Judas', caps: 1, secao: 'Epístolas Gerais' },
    { abrev: 'ap', nome: 'Apocalipse', caps: 22, secao: 'Profecia e Glória' }
];

const SECOES_NT_META = {
    'Evangelhos': {
        nome: 'Os Quatro Evangelhos',
        icone: '👑',
        cor: '#0284c7',
        corBg: 'rgba(2, 132, 199, 0.12)',
        descricao: 'A vida, os milagres, ensinamentos, crucificação e a ressurreição de Jesus Cristo.'
    },
    'História da Igreja': {
        nome: 'História da Igreja (Atos)',
        icone: '🕊️',
        cor: '#d97706',
        corBg: 'rgba(217, 119, 6, 0.12)',
        descricao: 'O derramamento do Espírito Santo, o nascimento da Igreja e as viagens missionárias.'
    },
    'Epístolas Paulinas': {
        nome: 'Epístolas Paulinas',
        icone: '✉️',
        cor: '#7c3aed',
        corBg: 'rgba(124, 58, 237, 0.12)',
        descricao: 'Cartas pastorais e teológicas do Apóstolo Paulo sobre a graça, a fé e a vida cristã prática.'
    },
    'Epístolas Gerais': {
        nome: 'Epístolas Gerais',
        icone: '🛡️',
        cor: '#16a34a',
        corBg: 'rgba(22, 163, 74, 0.12)',
        descricao: 'Conselhos inspirados de Tiago, Pedro, João e Judas para permanecer firme na fé.'
    },
    'Profecia e Glória': {
        nome: 'Profecia (Apocalipse)',
        icone: '✨',
        cor: '#dc2626',
        corBg: 'rgba(220, 38, 38, 0.12)',
        descricao: 'A revelação final da vitória gloriosa de Cristo, o Novo Céu e a Nova Terra.'
    }
};

const LISTA_260_CAPITULOS_NT = (() => {
    const lista = [];
    let idx = 1;
    for (const b of LIVROS_NT_CANON) {
        for (let c = 1; c <= b.caps; c++) {
            lista.push({
                index: idx++,
                abrev: b.abrev,
                cap: c,
                nomeLivro: b.nome,
                secao: b.secao
            });
        }
    }
    return lista;
})();

const DIAS_SEMANA_NOMES_NT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_NOMES_NT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

class PlanoNovoTestamentoEngineClass {
    constructor() {
        this.STORAGE_CONFIGS = 'nt_configs';
        this.STORAGE_LIDOS = 'nt_dias_lidos';
    }

    getConfigs() {
        try {
            const raw = localStorage.getItem(this.STORAGE_CONFIGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    startDate: parsed.startDate || new Date().toISOString().split('T')[0],
                    chaptersPerDay: Math.min(4, Math.max(1, parseInt(parsed.chaptersPerDay, 10) || 2)),
                    daysPerWeek: parseInt(parsed.daysPerWeek, 10) || 7
                };
            }
        } catch (e) {}

        return {
            startDate: new Date().toISOString().split('T')[0],
            chaptersPerDay: 2,
            daysPerWeek: 7
        };
    }

    saveConfigs(novasConfigs) {
        const atuais = this.getConfigs();
        const mescladas = { ...atuais, ...novasConfigs };
        mescladas.chaptersPerDay = Math.min(4, Math.max(1, parseInt(mescladas.chaptersPerDay, 10) || 2));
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

    gerarAgenda() {
        const configs = this.getConfigs();
        const capsPorDia = configs.chaptersPerDay;
        const totalCaps = LISTA_260_CAPITULOS_NT.length; // 260
        const totalDias = Math.ceil(totalCaps / capsPorDia);

        const agenda = [];
        const secoesJaIniciadas = new Set();
        const livrosJaIniciados = new Set();

        let dataCursor = new Date(configs.startDate + 'T00:00:00');
        if (isNaN(dataCursor.getTime())) {
            dataCursor = new Date();
        }

        let capCursor = 0;

        for (let dia = 1; dia <= totalDias; dia++) {
            if (dia > 1) {
                do {
                    dataCursor.setDate(dataCursor.getDate() + 1);
                } while (!this.diaPermitidoNaSemana(dataCursor.getDay(), configs.daysPerWeek));
            } else {
                while (!this.diaPermitidoNaSemana(dataCursor.getDay(), configs.daysPerWeek)) {
                    dataCursor.setDate(dataCursor.getDate() + 1);
                }
            }

            const dataIso = dataCursor.toISOString().split('T')[0];
            const diaSemana = DIAS_SEMANA_NOMES_NT[dataCursor.getDay()];
            const dataFmt = `${String(dataCursor.getDate()).padStart(2, '0')}/${MESES_NOMES_NT[dataCursor.getMonth()]}`;

            const capsDoDia = [];
            for (let i = 0; i < capsPorDia && capCursor < totalCaps; i++) {
                capsDoDia.push(LISTA_260_CAPITULOS_NT[capCursor++]);
            }

            let bannerNovaSecao = null;
            let bannerNovoLivro = null;

            for (let item of capsDoDia) {
                if (!secoesJaIniciadas.has(item.secao)) {
                    bannerNovaSecao = SECOES_NT_META[item.secao];
                    secoesJaIniciadas.add(item.secao);
                }
                if (item.cap === 1 && !livrosJaIniciados.has(item.abrev)) {
                    bannerNovoLivro = item;
                    livrosJaIniciados.add(item.abrev);
                }
            }

            const primeiro = capsDoDia[0];
            const ultimo = capsDoDia[capsDoDia.length - 1];
            let ref = '';

            if (primeiro.abrev === ultimo.abrev) {
                if (primeiro.cap === ultimo.cap) {
                    ref = `${primeiro.nomeLivro} ${primeiro.cap}`;
                } else {
                    ref = `${primeiro.nomeLivro} ${primeiro.cap}-${ultimo.cap}`;
                }
            } else {
                ref = `${primeiro.nomeLivro} ${primeiro.cap} - ${ultimo.nomeLivro} ${ultimo.cap}`;
            }

            const foco = `${primeiro.nomeLivro} (${primeiro.secao}) • Leitura de ${capsDoDia.length} capítulos.`;
            const tempoEstimadoMin = capsDoDia.length * 4;
            const versosAprox = capsDoDia.length * 28;

            agenda.push({
                dia: dia,
                totalDias: totalDias,
                dataIso: dataIso,
                dataFmt: dataFmt,
                diaSemanaFmt: diaSemana,
                ref: ref,
                foco: foco,
                min: tempoEstimadoMin,
                versos: versosAprox,
                capitulos: capsDoDia,
                bannerNovaSecao: bannerNovaSecao,
                bannerNovoLivro: bannerNovoLivro,
                secaoPrincipal: SECOES_NT_META[primeiro.secao],
                livroPrincipal: primeiro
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
        if (!bloco) return [{ abrev: 'mt', cap: 1, g: 930, nomeLivro: 'Mateus' }];

        return bloco.capitulos.map(c => ({
            abrev: c.abrev,
            cap: c.cap,
            g: (typeof window !== 'undefined' && window.planoTracker && window.planoTracker.getG) ? window.planoTracker.getG(c.abrev, c.cap) : c.index,
            nomeLivro: c.nomeLivro
        }));
    }

    calcularMetricas() {
        const configs = this.getConfigs();
        const agenda = this.gerarAgenda();
        const totalDias = agenda.length;
        const totalCaps = 260;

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

        const capitulosLidos = Math.min(totalCaps, diasLidos * configs.chaptersPerDay);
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

        return {
            totalDias: totalDias,
            diasLidos: diasLidos,
            totalCapitulos: totalCaps,
            capitulosLidos: capitulosLidos,
            percentualGlobal: percentualGlobal,
            blocoDeHoje: blocoDeHoje,
            proximoPendente: proximoPendente,
            agenda: agenda,
            secaoAtiva: blocoDeHoje ? blocoDeHoje.secaoPrincipal : SECOES_NT_META['Evangelhos'],
            livroAtivo: blocoDeHoje ? blocoDeHoje.livroPrincipal : { nomeLivro: 'Mateus', abrev: 'mt' },
            emDia: emDia,
            atraso: atraso,
            dataFimProjetadaFmt: dataFimProjetadaFmt,
            configs: configs
        };
    }
}

const PlanoNovoTestamentoEngine = new PlanoNovoTestamentoEngineClass();
if (typeof window !== 'undefined') {
    window.PlanoNovoTestamentoEngine = PlanoNovoTestamentoEngine;
    window.LIVROS_NT_CANON = LIVROS_NT_CANON;
    window.SECOES_NT_META = SECOES_NT_META;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PlanoNovoTestamentoEngine, LIVROS_NT_CANON, SECOES_NT_META };
}
