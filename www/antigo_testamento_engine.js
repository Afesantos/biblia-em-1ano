/**
 * MOTOR DO PLANO DE LEITURA BÍBLICA: SOMENTE O ANTIGO TESTAMENTO (929 CAPÍTULOS)
 * 39 Livros: De Gênesis a Malaquias
 * Divisões: Pentateuco, Históricos, Poéticos, Profetas Maiores e Profetas Menores.
 * @ 2026 - Bíblia em 1 Ano
 */

const LIVROS_AT_CANON = [
    { abrev: 'gn', nome: 'Gênesis', caps: 50, secao: 'Pentateuco' },
    { abrev: 'ex', nome: 'Êxodo', caps: 40, secao: 'Pentateuco' },
    { abrev: 'lv', nome: 'Levítico', caps: 27, secao: 'Pentateuco' },
    { abrev: 'nm', nome: 'Números', caps: 36, secao: 'Pentateuco' },
    { abrev: 'dt', nome: 'Deuteronômio', caps: 34, secao: 'Pentateuco' },
    { abrev: 'js', nome: 'Josué', caps: 24, secao: 'Livros Históricos' },
    { abrev: 'jz', nome: 'Juízes', caps: 21, secao: 'Livros Históricos' },
    { abrev: 'rt', nome: 'Rute', caps: 4, secao: 'Livros Históricos' },
    { abrev: '1sm', nome: '1 Samuel', caps: 31, secao: 'Livros Históricos' },
    { abrev: '2sm', nome: '2 Samuel', caps: 24, secao: 'Livros Históricos' },
    { abrev: '1rs', nome: '1 Reis', caps: 22, secao: 'Livros Históricos' },
    { abrev: '2rs', nome: '2 Reis', caps: 25, secao: 'Livros Históricos' },
    { abrev: '1cr', nome: '1 Crônicas', caps: 29, secao: 'Livros Históricos' },
    { abrev: '2cr', nome: '2 Crônicas', caps: 36, secao: 'Livros Históricos' },
    { abrev: 'ed', nome: 'Esdras', caps: 10, secao: 'Livros Históricos' },
    { abrev: 'ne', nome: 'Neemias', caps: 13, secao: 'Livros Históricos' },
    { abrev: 'et', nome: 'Ester', caps: 10, secao: 'Livros Históricos' },
    { abrev: 'job', nome: 'Jó', caps: 42, secao: 'Poéticos e Sapienciais' },
    { abrev: 'sl', nome: 'Salmos', caps: 150, secao: 'Poéticos e Sapienciais' },
    { abrev: 'pv', nome: 'Provérbios', caps: 31, secao: 'Poéticos e Sapienciais' },
    { abrev: 'ec', nome: 'Eclesiastes', caps: 12, secao: 'Poéticos e Sapienciais' },
    { abrev: 'ct', nome: 'Cânticos', caps: 8, secao: 'Poéticos e Sapienciais' },
    { abrev: 'is', nome: 'Isaías', caps: 66, secao: 'Profetas Maiores' },
    { abrev: 'jr', nome: 'Jeremias', caps: 52, secao: 'Profetas Maiores' },
    { abrev: 'lm', nome: 'Lamentações', caps: 5, secao: 'Profetas Maiores' },
    { abrev: 'ez', nome: 'Ezequiel', caps: 48, secao: 'Profetas Maiores' },
    { abrev: 'dn', nome: 'Daniel', caps: 12, secao: 'Profetas Maiores' },
    { abrev: 'os', nome: 'Oséias', caps: 14, secao: 'Profetas Menores' },
    { abrev: 'jl', nome: 'Joel', caps: 3, secao: 'Profetas Menores' },
    { abrev: 'am', nome: 'Amós', caps: 9, secao: 'Profetas Menores' },
    { abrev: 'ob', nome: 'Obadias', caps: 1, secao: 'Profetas Menores' },
    { abrev: 'jn', nome: 'Jonas', caps: 4, secao: 'Profetas Menores' },
    { abrev: 'mq', nome: 'Miqueias', caps: 7, secao: 'Profetas Menores' },
    { abrev: 'na', nome: 'Naum', caps: 3, secao: 'Profetas Menores' },
    { abrev: 'hc', nome: 'Habacuque', caps: 3, secao: 'Profetas Menores' },
    { abrev: 'sf', nome: 'Sofonias', caps: 3, secao: 'Profetas Menores' },
    { abrev: 'ag', nome: 'Ageu', caps: 2, secao: 'Profetas Menores' },
    { abrev: 'zc', nome: 'Zacarias', caps: 14, secao: 'Profetas Menores' },
    { abrev: 'ml', nome: 'Malaquias', caps: 4, secao: 'Profetas Menores' }
];

const SECOES_AT_META = {
    'Pentateuco': {
        nome: 'Pentateuco (A Torá)',
        icone: '📜',
        cor: '#b45309',
        corBg: 'rgba(180, 83, 9, 0.12)',
        descricao: 'A criação, a aliança com os patriarcas, o êxodo do Egito e a Lei entregue a Moisés.'
    },
    'Livros Históricos': {
        nome: 'Livros Históricos',
        icone: '⚔️',
        cor: '#0369a1',
        corBg: 'rgba(3, 105, 161, 0.12)',
        descricao: 'A conquista da Terra Prometida, a época dos juízes, os reis de Israel e Judá, o exílio e o retorno.'
    },
    'Poéticos e Sapienciais': {
        nome: 'Poéticos e Sapienciais',
        icone: '🎵',
        cor: '#7c3aed',
        corBg: 'rgba(124, 58, 237, 0.12)',
        descricao: 'O clamor de Jó, as orações dos Salmos, a sabedoria de Salomão e a poesia divina.'
    },
    'Profetas Maiores': {
        nome: 'Profetas Maiores',
        icone: '🔥',
        cor: '#dc2626',
        corBg: 'rgba(220, 38, 38, 0.12)',
        descricao: 'As grandes profecias messiânicas, o julgamento das nações e a promessa da Nova Aliança.'
    },
    'Profetas Menores': {
        nome: 'Profetas Menores',
        icone: '🎺',
        cor: '#16a34a',
        corBg: 'rgba(22, 163, 74, 0.12)',
        descricao: 'Mensagens vibrantes de arrependimento, justiça, esperança e o anúncio do Dia do Senhor.'
    }
};

const LISTA_929_CAPITULOS_AT = (() => {
    const lista = [];
    let idx = 1;
    for (const b of LIVROS_AT_CANON) {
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

const DIAS_SEMANA_NOMES_AT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_NOMES_AT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

class PlanoAntigoTestamentoEngineClass {
    constructor() {
        this.STORAGE_CONFIGS = 'at_configs';
        this.STORAGE_LIDOS = 'at_dias_lidos';
    }

    getConfigs() {
        try {
            const raw = localStorage.getItem(this.STORAGE_CONFIGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    startDate: parsed.startDate || new Date().toISOString().split('T')[0],
                    chaptersPerDay: Math.min(5, Math.max(2, parseInt(parsed.chaptersPerDay, 10) || 3)),
                    daysPerWeek: parseInt(parsed.daysPerWeek, 10) || 7
                };
            }
        } catch (e) {}

        return {
            startDate: new Date().toISOString().split('T')[0],
            chaptersPerDay: 3,
            daysPerWeek: 7
        };
    }

    saveConfigs(novasConfigs) {
        const atuais = this.getConfigs();
        const mescladas = { ...atuais, ...novasConfigs };
        mescladas.chaptersPerDay = Math.min(5, Math.max(2, parseInt(mescladas.chaptersPerDay, 10) || 3));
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
        const totalCaps = LISTA_929_CAPITULOS_AT.length; // 929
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
            const diaSemana = DIAS_SEMANA_NOMES_AT[dataCursor.getDay()];
            const dataFmt = `${String(dataCursor.getDate()).padStart(2, '0')}/${MESES_NOMES_AT[dataCursor.getMonth()]}`;

            const capsDoDia = [];
            for (let i = 0; i < capsPorDia && capCursor < totalCaps; i++) {
                capsDoDia.push(LISTA_929_CAPITULOS_AT[capCursor++]);
            }

            let bannerNovaSecao = null;
            let bannerNovoLivro = null;

            for (let item of capsDoDia) {
                if (!secoesJaIniciadas.has(item.secao)) {
                    bannerNovaSecao = SECOES_AT_META[item.secao];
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
            const versosAprox = capsDoDia.length * 26;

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
                secaoPrincipal: SECOES_AT_META[primeiro.secao],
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
        if (!bloco) return [{ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' }];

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
        const totalCaps = 929;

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
            secaoAtiva: blocoDeHoje ? blocoDeHoje.secaoPrincipal : SECOES_AT_META['Pentateuco'],
            livroAtivo: blocoDeHoje ? blocoDeHoje.livroPrincipal : { nomeLivro: 'Gênesis', abrev: 'gn' },
            emDia: emDia,
            atraso: atraso,
            dataFimProjetadaFmt: dataFimProjetadaFmt,
            configs: configs
        };
    }
}

const PlanoAntigoTestamentoEngine = new PlanoAntigoTestamentoEngineClass();
if (typeof window !== 'undefined') {
    window.PlanoAntigoTestamentoEngine = PlanoAntigoTestamentoEngine;
    window.LIVROS_AT_CANON = LIVROS_AT_CANON;
    window.SECOES_AT_META = SECOES_AT_META;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PlanoAntigoTestamentoEngine, LIVROS_AT_CANON, SECOES_AT_META };
}
