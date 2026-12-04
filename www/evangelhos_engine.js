/**
 * MOTOR DO PLANO DE LEITURA BÍBLICA: SOMENTE OS EVANGELHOS (89 CAPÍTULOS)
 * Mateus (28), Marcos (16), Lucas (24) e João (21)
 * Suporte a data de início flexível, 3 a 5 capítulos diários, rolagem infinita e banners ilustrativos.
 * @ 2026 - Bíblia em 1 Ano
 */

const LIVROS_EVANGELHOS_META = {
    'mt': {
        id: 'mt',
        nome: 'Evangelho de Mateus',
        tituloCurto: 'Mateus',
        icone: '👑',
        cor: '#0284c7',
        corBg: 'rgba(2, 132, 199, 0.12)',
        subtitulo: 'Jesus, o Messias e Rei Prometido',
        descricao: 'O cumprimento das profecias do Antigo Testamento, a genealogia real, o Sermão do Monte e as leis do Reino dos Céus.',
        imagem: 'evangelho_mateus.jpg',
        caps: 28,
        offsetGlobal: 0
    },
    'mc': {
        id: 'mc',
        nome: 'Evangelho de Marcos',
        tituloCurto: 'Marcos',
        icone: '⚡',
        cor: '#dc2626',
        corBg: 'rgba(220, 38, 38, 0.12)',
        subtitulo: 'Jesus, o Servo em Ação e Salvador Poderoso',
        descricao: 'A narrativa dinâmica e cheia de autoridade dos milagres, curas, poder e sacrifício redentor do Filho de Deus.',
        imagem: 'evangelho_marcos.jpg',
        caps: 16,
        offsetGlobal: 28
    },
    'lc': {
        id: 'lc',
        nome: 'Evangelho de Lucas',
        tituloCurto: 'Lucas',
        icone: '🕊️',
        cor: '#16a34a',
        corBg: 'rgba(220, 38, 38, 0.12)',
        subtitulo: 'Jesus, o Filho do Homem e Salvador de Todos',
        descricao: 'O Evangelho da compaixão, das parábolas da graça, da oração sincera e da salvação estendida a todos os povos e necessitados.',
        imagem: 'evangelho_lucas.jpg',
        caps: 24,
        offsetGlobal: 44
    },
    'joao': {
        id: 'joao',
        nome: 'Evangelho de João',
        tituloCurto: 'João',
        icone: '✨',
        cor: '#7c3aed',
        corBg: 'rgba(124, 58, 237, 0.12)',
        subtitulo: 'Jesus, o Verbo Eterno e a Luz do Mundo',
        descricao: 'O Verbo que se fez carne e habitou entre nós, os sete grandes sinais divinos e o caminho para a Vida Eterna pela fé.',
        imagem: 'evangelho_joao.jpg',
        caps: 21,
        offsetGlobal: 68
    }
};

// Mapeamento sequencial dos 89 capítulos dos 4 Evangelhos
const LISTA_89_CAPITULOS_EVANGELHOS = (() => {
    const lista = [];
    const ordem = ['mt', 'mc', 'lc', 'joao'];
    let idx = 1;
    for (const ab of ordem) {
        const meta = LIVROS_EVANGELHOS_META[ab];
        for (let c = 1; c <= meta.caps; c++) {
            lista.push({
                index: idx++,
                abrev: ab,
                cap: c,
                nomeLivro: meta.tituloCurto
            });
        }
    }
    return lista;
})();

const DIAS_SEMANA_NOMES_EV = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_NOMES_EV = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

class PlanoEvangelhosEngineClass {
    constructor() {
        this.STORAGE_CONFIGS = 'evangelhos_configs';
        this.STORAGE_LIDOS = 'evangelhos_dias_lidos';
    }

    getConfigs() {
        try {
            const raw = localStorage.getItem(this.STORAGE_CONFIGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    startDate: parsed.startDate || new Date().toISOString().split('T')[0],
                    chaptersPerDay: Math.min(5, Math.max(3, parseInt(parsed.chaptersPerDay, 10) || 4)),
                    daysPerWeek: parseInt(parsed.daysPerWeek, 10) || 7
                };
            }
        } catch (e) {}

        return {
            startDate: new Date().toISOString().split('T')[0],
            chaptersPerDay: 4,
            daysPerWeek: 7
        };
    }

    saveConfigs(novasConfigs) {
        const atuais = this.getConfigs();
        const mescladas = { ...atuais, ...novasConfigs };
        mescladas.chaptersPerDay = Math.min(5, Math.max(3, parseInt(mescladas.chaptersPerDay, 10) || 4));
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
        const totalCaps = LISTA_89_CAPITULOS_EVANGELHOS.length; // 89
        const totalDias = Math.ceil(totalCaps / capsPorDia);

        const agenda = [];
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
            const diaSemana = DIAS_SEMANA_NOMES_EV[dataCursor.getDay()];
            const dataFmt = `${String(dataCursor.getDate()).padStart(2, '0')}/${MESES_NOMES_EV[dataCursor.getMonth()]}`;

            const capsDoDia = [];
            for (let i = 0; i < capsPorDia && capCursor < totalCaps; i++) {
                capsDoDia.push(LISTA_89_CAPITULOS_EVANGELHOS[capCursor++]);
            }

            let bannerNovoLivro = null;
            for (let item of capsDoDia) {
                if (item.cap === 1 && !livrosJaIniciados.has(item.abrev)) {
                    bannerNovoLivro = LIVROS_EVANGELHOS_META[item.abrev];
                    livrosJaIniciados.add(item.abrev);
                    break;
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

            const foco = this.gerarFocoDoDia(primeiro, ultimo, capsDoDia.length);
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
                bannerNovoLivro: bannerNovoLivro,
                livroPrincipal: LIVROS_EVANGELHOS_META[primeiro.abrev]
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

    gerarFocoDoDia(primeiro, ultimo, qtd) {
        if (primeiro.abrev === 'mt') {
            if (primeiro.cap <= 4) return 'Nascimento de Jesus, tentação no deserto e chamado dos primeiros discípulos.';
            if (primeiro.cap <= 7) return 'O Sermão do Monte: as Bem-aventuranças e ensinamentos eternos.';
            if (primeiro.cap <= 13) return 'Milagres de cura, autoridade sobre a tempestade e as parábolas do Reino.';
            if (primeiro.cap <= 25) return 'Transfiguração, entrada triunfal e discursos proféticos do Monte das Oliveiras.';
            return 'A Última Ceia, a crucificação e a gloriosa Ressurreição do Senhor.';
        } else if (primeiro.abrev === 'mc') {
            if (primeiro.cap <= 5) return 'Início do ministério galileu, autoridade sobre espíritos e curas poderosas.';
            if (primeiro.cap <= 10) return 'Alimentação das multidões, confissão de Pedro e o caminho do Servo.';
            return 'Entrada em Jerusalém, purificação do Templo, paixão e vitória sobre a morte.';
        } else if (primeiro.abrev === 'lc') {
            if (primeiro.cap <= 3) return 'Anunciação a Maria, cântico de júbilo, nascimento em Belém e genealogia.';
            if (primeiro.cap <= 9) return 'Sermão da planície, a fé do centurião e o envio dos doze apóstolos.';
            if (primeiro.cap <= 19) return 'Parábolas do Bom Samaritano, do Filho Pródigo e o encontro com Zaqueu.';
            return 'Última Ceia, o Getsêmani, a cruz e o caminho de Emaús.';
        } else {
            if (primeiro.cap <= 4) return 'O Verbo encarnado, as Bodas de Caná e o diálogo transformador com a Samaritana.';
            if (primeiro.cap <= 11) return 'O Pão da Vida, o Bom Pastor e a ressurreição triunfante de Lázaro.';
            if (primeiro.cap <= 17) return 'O lava-pés, a promessa do Consolador Espírito Santo e a Oração Sacerdotal.';
            return 'O julgamento, a crucificação, a tumba vazia e a restauração de Pedro.';
        }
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
        const totalCaps = 89;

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

        const livroAtivo = blocoDeHoje ? blocoDeHoje.livroPrincipal : LIVROS_EVANGELHOS_META['mt'];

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
            livroAtivo: livroAtivo,
            emDia: emDia,
            atraso: atraso,
            dataFimProjetadaFmt: dataFimProjetadaFmt,
            configs: configs
        };
    }
}

const PlanoEvangelhosEngine = new PlanoEvangelhosEngineClass();
