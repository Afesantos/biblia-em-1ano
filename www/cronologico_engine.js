/**
 * PLANO DE LEITURA BÍBLICA EM ORDEM CRONOLÓGICA (7 MÓDULOS HISTÓRICO-NARRATIVOS)
 * Base Canônica Desacoplada e Motor de Cálculo de Agenda e Aderência Temporal
 * Desenvolvido para o aplicativo Bíblia em 1 Ano @ 2026
 */

const MODULOS_CRONOLOGICOS = [
    {
        "id": 1,
        "nome": "Módulo 1: As Origens e a Era Patriarcal",
        "nomeCurto": "Origens e Patriarcas",
        "periodo": "Criação até ~1800 a.C.",
        "icone": "🌱",
        "cor": "#2563eb",
        "corBg": "rgba(37, 99, 235, 0.12)",
        "descricao": "Criação, Queda, Dilúvio, a fé e provação de Jó e a formação da linhagem patriarcal (Abraão, Isaque, Jacó e José).",
        "livros": "Gênesis 1–50; Jó 1–42",
        "diaInicio": 1,
        "diaFim": 28,
        "totalCapitulos": 92,
        "totalVersiculos": 2585
    },
    {
        "id": 2,
        "nome": "Módulo 2: O Êxodo, a Lei e o Deserto",
        "nomeCurto": "Êxodo e Deserto",
        "periodo": "~1446 a ~1406 a.C.",
        "icone": "🔥",
        "cor": "#d97706",
        "corBg": "rgba(217, 119, 6, 0.12)",
        "descricao": "A libertação do Egito, as leis no Sinai, a construção do Tabernáculo, a peregrinação no deserto e a oração de Moisés.",
        "livros": "Êxodo, Levítico, Números, Deuteronômio; Salmo 90",
        "diaInicio": 29,
        "diaFim": 78,
        "totalCapitulos": 138,
        "totalVersiculos": 4684
    },
    {
        "id": 3,
        "nome": "Módulo 3: Conquista, Juízes e Reino Unido",
        "nomeCurto": "Conquista e Reino Unido",
        "periodo": "~1406 a ~930 a.C.",
        "icone": "👑",
        "cor": "#7c3aed",
        "corBg": "rgba(124, 58, 237, 0.12)",
        "descricao": "A posse de Canaã, a época dos Juízes, a ascensão da monarquia davídica, os Salmos, o Templo de Salomão e a literatura de sabedoria.",
        "livros": "Josué, Juízes, Rute, 1-2 Samuel, 1 Reis 1–11, 1-2 Crônicas, Salmos, Provérbios, Eclesiastes, Cantares",
        "diaInicio": 79,
        "diaFim": 158,
        "totalCapitulos": 260,
        "totalVersiculos": 6850
    },
    {
        "id": 4,
        "nome": "Módulo 4: Reino Dividido e Profetas Pré-Exílicos",
        "nomeCurto": "Reino Dividido e Profetas",
        "periodo": "~930 a ~586 a.C.",
        "icone": "⚡",
        "cor": "#dc2626",
        "corBg": "rgba(220, 38, 38, 0.12)",
        "descricao": "A cisão de Israel e Judá, o ministério de Elias e Eliseu, advertências proféticas e a queda de Samaria e Jerusalém.",
        "livros": "1-2 Reis, 2 Crônicas 10–36, Jonas, Amós, Oséias, Isaías, Miqueias, Naum, Sofonias, Habacuque, Jeremias",
        "diaInicio": 159,
        "diaFim": 235,
        "totalCapitulos": 245,
        "totalVersiculos": 6510
    },
    {
        "id": 5,
        "nome": "Módulo 5: Exílio e Pós-Exílio",
        "nomeCurto": "Exílio e Reconstrução",
        "periodo": "~586 a ~400 a.C.",
        "icone": "🏛️",
        "cor": "#0891b2",
        "corBg": "rgba(8, 145, 178, 0.12)",
        "descricao": "O cativeiro na Babilônia, visões de Ezequiel e Daniel, o retorno sob Zorobabel, Esdras e Neemias, Ester e a reconstrução de Jerusalém.",
        "livros": "Lamentações, Ezequiel, Daniel, Esdras, Neemias, Ester, Ageu, Zacarias, Malaquias, Salmos de Romagem",
        "diaInicio": 236,
        "diaFim": 285,
        "totalCapitulos": 175,
        "totalVersiculos": 4620
    },
    {
        "id": 6,
        "nome": "Módulo 6: Vida de Cristo (Harmonia dos Evangelhos)",
        "nomeCurto": "Vida de Cristo",
        "periodo": "~5 a.C. a ~30 d.C.",
        "icone": "✝️",
        "cor": "#059669",
        "corBg": "rgba(5, 150, 105, 0.12)",
        "descricao": "Encarnação, ministério na Galileia e Judeia, milagres, ensinamentos, crucificação e gloriosa ressurreição de Jesus nos quatro evangelhos harmonizados.",
        "livros": "Mateus, Marcos, Lucas e João (harmonização cronológica)",
        "diaInicio": 286,
        "diaFim": 325,
        "totalCapitulos": 89,
        "totalVersiculos": 3779
    },
    {
        "id": 7,
        "nome": "Módulo 7: Igreja Primitiva, Epístolas e Apocalipse",
        "nomeCurto": "Igreja e Consumação",
        "periodo": "~30 a ~95 d.C.",
        "icone": "🕊️",
        "cor": "#db2777",
        "corBg": "rgba(219, 39, 119, 0.12)",
        "descricao": "O Pentecostes, as viagens missionárias de Paulo, as epístolas às primeiras igrejas e a revelação gloriosa da Nova Jerusalém em Apocalipse.",
        "livros": "Atos, Epístolas Paulinas e Gerais, Apocalipse",
        "diaInicio": 326,
        "diaFim": 365,
        "totalCapitulos": 190,
        "totalVersiculos": 2074
    }
];

const BLOCOS_CRONOLOGICOS = [
    {
        "d": 1,
        "m": 1,
        "ref": "Gn 1-3",
        "foco": "A Criação do mundo, o Éden e a Queda do homem",
        "min": 12,
        "versos": 80
    },
    {
        "d": 2,
        "m": 1,
        "ref": "Gn 4-7",
        "foco": "Caim e Abel, a descendência de Sete e o início do Dilúvio",
        "min": 14,
        "versos": 94
    },
    {
        "d": 3,
        "m": 1,
        "ref": "Gn 8-11",
        "foco": "O fim do Dilúvio, a Aliança de Deus com Noé e a Torre de Babel",
        "min": 13,
        "versos": 93
    },
    {
        "d": 4,
        "m": 1,
        "ref": "Jó 1-4",
        "foco": "A integridade de Jó e a sua grande provação de fé",
        "min": 13,
        "versos": 86
    },
    {
        "d": 5,
        "m": 1,
        "ref": "Jó 5-8",
        "foco": "Discursos de Elifaz e o lamento e resposta humilde de Jó",
        "min": 14,
        "versos": 95
    },
    {
        "d": 6,
        "m": 1,
        "ref": "Jó 9-12",
        "foco": "Discurso de Bildade e Jó proclama a soberania de Deus",
        "min": 14,
        "versos": 98
    },
    {
        "d": 7,
        "m": 1,
        "ref": "Jó 13-16",
        "foco": "O clamor de Jó por um Mediador e Defensor justo",
        "min": 14,
        "versos": 92
    },
    {
        "d": 8,
        "m": 1,
        "ref": "Jó 17-20",
        "foco": "Segundo ciclo de debates com os amigos de Jó",
        "min": 13,
        "versos": 88
    },
    {
        "d": 9,
        "m": 1,
        "ref": "Jó 21-24",
        "foco": "O mistério da aparente prosperidade dos ímpios",
        "min": 14,
        "versos": 96
    },
    {
        "d": 10,
        "m": 1,
        "ref": "Jó 25-28",
        "foco": "O sublime hino à Sabedoria divina e o temor do Senhor",
        "min": 12,
        "versos": 75
    },
    {
        "d": 11,
        "m": 1,
        "ref": "Jó 29-31",
        "foco": "O testemunho solene da pureza e integridade de Jó",
        "min": 14,
        "versos": 93
    },
    {
        "d": 12,
        "m": 1,
        "ref": "Jó 32-34",
        "foco": "Os discursos do jovem Eliú sobre o propósito da aflição",
        "min": 14,
        "versos": 95
    },
    {
        "d": 13,
        "m": 1,
        "ref": "Jó 35-37",
        "foco": "A grandeza insondável de Deus na natureza e no trovão",
        "min": 12,
        "versos": 74
    },
    {
        "d": 14,
        "m": 1,
        "ref": "Jó 38-40",
        "foco": "Deus responde a Jó do meio do redemoinho",
        "min": 15,
        "versos": 105
    },
    {
        "d": 15,
        "m": 1,
        "ref": "Jó 41-42",
        "foco": "Jó se arrepende, ora pelos amigos e recebe bênção em dobro",
        "min": 11,
        "versos": 51
    },
    {
        "d": 16,
        "m": 1,
        "ref": "Gn 12-15",
        "foco": "O chamado de Abrão, a partida de Harã e a grande Aliança",
        "min": 13,
        "versos": 86
    },
    {
        "d": 17,
        "m": 1,
        "ref": "Gn 16-18",
        "foco": "Agar, Ismael, o pacto da circuncisão e a promessa de Isaque",
        "min": 13,
        "versos": 86
    },
    {
        "d": 18,
        "m": 1,
        "ref": "Gn 19-21",
        "foco": "O juízo sobre Sodoma e Gomorra e o nascimento de Isaque",
        "min": 14,
        "versos": 98
    },
    {
        "d": 19,
        "m": 1,
        "ref": "Gn 22-24",
        "foco": "A prova suprema no Monte Moriá e o encontro de Rebeca",
        "min": 16,
        "versos": 113
    },
    {
        "d": 20,
        "m": 1,
        "ref": "Gn 25-27",
        "foco": "Nascimento de Esaú e Jacó e a bênção da primogenitura",
        "min": 15,
        "versos": 115
    },
    {
        "d": 21,
        "m": 1,
        "ref": "Gn 28-30",
        "foco": "A escada de Betel e os anos de trabalho de Jacó com Labão",
        "min": 15,
        "versos": 100
    },
    {
        "d": 22,
        "m": 1,
        "ref": "Gn 31-33",
        "foco": "A fuga de Padã-Arã, a luta no Vau de Jaboque e reconciliação",
        "min": 16,
        "versos": 112
    },
    {
        "d": 23,
        "m": 1,
        "ref": "Gn 34-36",
        "foco": "O retorno a Betel e a genealogia dos descendentes de Esaú",
        "min": 15,
        "versos": 106
    },
    {
        "d": 24,
        "m": 1,
        "ref": "Gn 37-39",
        "foco": "A túnica de José, a venda ao Egito e a casa de Potifar",
        "min": 14,
        "versos": 99
    },
    {
        "d": 25,
        "m": 1,
        "ref": "Gn 40-42",
        "foco": "Interpretação dos sonhos e José se torna governador do Egito",
        "min": 15,
        "versos": 104
    },
    {
        "d": 26,
        "m": 1,
        "ref": "Gn 43-45",
        "foco": "José perdoa e se revela com lágrimas aos seus irmãos",
        "min": 14,
        "versos": 96
    },
    {
        "d": 27,
        "m": 1,
        "ref": "Gn 46-48",
        "foco": "Jacó desce com toda a família para habitar em Gósen",
        "min": 14,
        "versos": 88
    },
    {
        "d": 28,
        "m": 1,
        "ref": "Gn 49-50",
        "foco": "As profecias finais de Jacó e a morte de Jacó e José",
        "min": 11,
        "versos": 59
    },
    {
        "d": 29,
        "m": 2,
        "ref": "Ex 1-3",
        "foco": "Nascimento de Moisés, fuga para Midiã e a sarça ardente",
        "min": 12,
        "versos": 75
    },
    {
        "d": 30,
        "m": 2,
        "ref": "Ex 4-6",
        "foco": "O cajado de Moisés, o encontro com Faraó e a opressão",
        "min": 13,
        "versos": 83
    },
    {
        "d": 31,
        "m": 2,
        "ref": "Ex 7-9",
        "foco": "As pragas no Egito: sangue, rãs, piolhos, moscas, peste e saraiva",
        "min": 15,
        "versos": 103
    },
    {
        "d": 32,
        "m": 2,
        "ref": "Ex 10-12",
        "foco": "Gafanhotos, trevas, a Páscoa original e a morte dos primogênitos",
        "min": 16,
        "versos": 112
    },
    {
        "d": 33,
        "m": 2,
        "ref": "Ex 13-15",
        "foco": "A coluna de nuvem e fogo, a travessia do Mar Vermelho e o Cântico",
        "min": 14,
        "versos": 91
    },
    {
        "d": 34,
        "m": 2,
        "ref": "Ex 16-18",
        "foco": "O maná do céu, água da rocha e o conselho sábio de Jetro",
        "min": 14,
        "versos": 95
    },
    {
        "d": 35,
        "m": 2,
        "ref": "Ex 19-21",
        "foco": "A revelação no Sinai, os Dez Mandamentos e leis civis",
        "min": 14,
        "versos": 93
    },
    {
        "d": 36,
        "m": 2,
        "ref": "Ex 22-24",
        "foco": "A aliança solene no Sinai e a subida de Moisés ao monte",
        "min": 13,
        "versos": 87
    },
    {
        "d": 37,
        "m": 2,
        "ref": "Ex 25-27",
        "foco": "Instruções para a Arca da Aliança e a estrutura do Tabernáculo",
        "min": 14,
        "versos": 97
    },
    {
        "d": 38,
        "m": 2,
        "ref": "Ex 28-29",
        "foco": "Vestes sacerdotais e o ritual de consagração de Arão e filhos",
        "min": 15,
        "versos": 89
    },
    {
        "d": 39,
        "m": 2,
        "ref": "Ex 30-32",
        "foco": "O altar do incenso, óleo sagrado e o pecado do bezerro de ouro",
        "min": 15,
        "versos": 106
    },
    {
        "d": 40,
        "m": 2,
        "ref": "Ex 33-35",
        "foco": "A tenda do encontro, Moisés pede para ver a glória de Deus",
        "min": 14,
        "versos": 96
    },
    {
        "d": 41,
        "m": 2,
        "ref": "Ex 36-38",
        "foco": "A confecção dedicada do Tabernáculo e seus utensílios sagrados",
        "min": 14,
        "versos": 97
    },
    {
        "d": 42,
        "m": 2,
        "ref": "Ex 39-40",
        "foco": "O Tabernáculo é erguido e a glória do Senhor enche o Santuário",
        "min": 12,
        "versos": 81
    },
    {
        "d": 43,
        "m": 2,
        "ref": "Lv 1-4",
        "foco": "As leis dos holocaustos, ofertas de cereais, paz e pelo pecado",
        "min": 15,
        "versos": 104
    },
    {
        "d": 44,
        "m": 2,
        "ref": "Lv 5-7",
        "foco": "Ofertas pela culpa e as porções consagradas dos sacerdotes",
        "min": 14,
        "versos": 91
    },
    {
        "d": 45,
        "m": 2,
        "ref": "Lv 8-10",
        "foco": "A ordenação do sacerdócio e o fogo estranho de Nadabe e Abiú",
        "min": 13,
        "versos": 86
    },
    {
        "d": 46,
        "m": 2,
        "ref": "Lv 11-13",
        "foco": "Animais limpos e imundos e leis de diagnóstico de enfermidades",
        "min": 16,
        "versos": 136
    },
    {
        "d": 47,
        "m": 2,
        "ref": "Lv 14-15",
        "foco": "Rituais de purificação e leis de santidade do corpo",
        "min": 14,
        "versos": 90
    },
    {
        "d": 48,
        "m": 2,
        "ref": "Lv 16-18",
        "foco": "O Grande Dia do Perdão (Yom Kippur) e a santidade no casamento",
        "min": 14,
        "versos": 94
    },
    {
        "d": 49,
        "m": 2,
        "ref": "Lv 19-21",
        "foco": "Chamado à santidade e instruções especiais aos sacerdotes",
        "min": 14,
        "versos": 97
    },
    {
        "d": 50,
        "m": 2,
        "ref": "Lv 22-23",
        "foco": "A santidade das ofertas e o calendário das 7 Festas do Senhor",
        "min": 14,
        "versos": 77
    },
    {
        "d": 51,
        "m": 2,
        "ref": "Lv 24-25",
        "foco": "O azeite do candelabro, o Ano Sabático e o Ano do Jubileu",
        "min": 14,
        "versos": 78
    },
    {
        "d": 52,
        "m": 2,
        "ref": "Lv 26-27",
        "foco": "As bênçãos da fidelidade, advertências do pacto e leis de votos",
        "min": 14,
        "versos": 80
    },
    {
        "d": 53,
        "m": 2,
        "ref": "Nm 1-2",
        "foco": "O primeiro censo das doze tribos de Israel no deserto",
        "min": 15,
        "versos": 88
    },
    {
        "d": 54,
        "m": 2,
        "ref": "Nm 3-4",
        "foco": "O serviço e transporte sagrado das famílias levitas",
        "min": 15,
        "versos": 100
    },
    {
        "d": 55,
        "m": 2,
        "ref": "Nm 5-6",
        "foco": "A restituição de faltas, a lei do ciúme e a bênção araônica",
        "min": 13,
        "versos": 58
    },
    {
        "d": 56,
        "m": 2,
        "ref": "Nm 7",
        "foco": "As ofertas solenes dos líderes das doze tribos para o altar",
        "min": 14,
        "versos": 89
    },
    {
        "d": 57,
        "m": 2,
        "ref": "Nm 8-10",
        "foco": "A purificação dos levitas, a Páscoa e a partida guiada pela nuvem",
        "min": 14,
        "versos": 91
    },
    {
        "d": 58,
        "m": 2,
        "ref": "Nm 11-13",
        "foco": "Reclamações do povo, codornizes e os 12 espias enviados a Canaã",
        "min": 15,
        "versos": 98
    },
    {
        "d": 59,
        "m": 2,
        "ref": "Nm 14-15",
        "foco": "A rebelião em Cades, 40 anos no deserto e leis de ofertas",
        "min": 14,
        "versos": 86
    },
    {
        "d": 60,
        "m": 2,
        "ref": "Nm 16-18",
        "foco": "A rebelião de Corá, a vara florescida de Arão e porção levítica",
        "min": 15,
        "versos": 102
    },
    {
        "d": 61,
        "m": 2,
        "ref": "Nm 19-21",
        "foco": "A água da purificação, rocha de Meribá e a serpente de bronze",
        "min": 14,
        "versos": 87
    },
    {
        "d": 62,
        "m": 2,
        "ref": "Sl 90; Nm 22",
        "foco": "A oração de Moisés no deserto e Balaque manda chamar Balaão",
        "min": 12,
        "versos": 58
    },
    {
        "d": 63,
        "m": 2,
        "ref": "Nm 23-25",
        "foco": "Os oráculos proféticos de Balaão e a idolatria em Baal-Peor",
        "min": 13,
        "versos": 74
    },
    {
        "d": 64,
        "m": 2,
        "ref": "Nm 26-27",
        "foco": "O segundo censo da nova geração e Josué é designado sucessor",
        "min": 14,
        "versos": 88
    },
    {
        "d": 65,
        "m": 2,
        "ref": "Nm 28-30",
        "foco": "Calendário de sacrifícios diários, festas e a lei dos votos",
        "min": 14,
        "versos": 77
    },
    {
        "d": 66,
        "m": 2,
        "ref": "Nm 31-32",
        "foco": "A vitória sobre Midiã e a herança das tribos além do Jordão",
        "min": 15,
        "versos": 96
    },
    {
        "d": 67,
        "m": 2,
        "ref": "Nm 33-34",
        "foco": "O itinerário de 40 anos no deserto e os limites da terra prometida",
        "min": 13,
        "versos": 85
    },
    {
        "d": 68,
        "m": 2,
        "ref": "Nm 35-36",
        "foco": "As cidades de refúgio e a preservação da herança tribal",
        "min": 12,
        "versos": 47
    },
    {
        "d": 69,
        "m": 2,
        "ref": "Dt 1-2",
        "foco": "Moisés relembra a jornada desde o monte Sinai até Seir",
        "min": 14,
        "versos": 83
    },
    {
        "d": 70,
        "m": 2,
        "ref": "Dt 3-4",
        "foco": "A vitória sobre Ogue rei de Basã e a exortação a guardar a Lei",
        "min": 14,
        "versos": 78
    },
    {
        "d": 71,
        "m": 2,
        "ref": "Dt 5-7",
        "foco": "A renovação do Decálogo, o Shemá Israel e o amor fiel de Deus",
        "min": 14,
        "versos": 88
    },
    {
        "d": 72,
        "m": 2,
        "ref": "Dt 8-11",
        "foco": "Não te esqueças do Senhor no deserto e o amor com todo o coração",
        "min": 15,
        "versos": 112
    },
    {
        "d": 73,
        "m": 2,
        "ref": "Dt 12-15",
        "foco": "O lugar da habitação do Senhor, dízimos e o ano de libertação",
        "min": 15,
        "versos": 104
    },
    {
        "d": 74,
        "m": 2,
        "ref": "Dt 16-19",
        "foco": "As três grandes festas, juízes honestos, o rei e o Profeta vindouro",
        "min": 14,
        "versos": 87
    },
    {
        "d": 75,
        "m": 2,
        "ref": "Dt 20-23",
        "foco": "Princípios de guerra santa, justiça familiar e pureza no arraial",
        "min": 15,
        "versos": 95
    },
    {
        "d": 76,
        "m": 2,
        "ref": "Dt 24-27",
        "foco": "Solidariedade com o necessitado e as pedras da aliança em Ebal",
        "min": 15,
        "versos": 92
    },
    {
        "d": 77,
        "m": 2,
        "ref": "Dt 28-30",
        "foco": "As bênçãos da obediência, a renovação da aliança e escolha da vida",
        "min": 16,
        "versos": 108
    },
    {
        "d": 78,
        "m": 2,
        "ref": "Dt 31-34",
        "foco": "O Cântico de Moisés, suas bênçãos finais e sua morte no Monte Nebo",
        "min": 15,
        "versos": 99
    },
    {
        "d": 79,
        "m": 3,
        "ref": "Js 1-4",
        "foco": "Josué assume a liderança, Raabe em Jericó e travessia do Jordão",
        "min": 14,
        "versos": 95
    },
    {
        "d": 80,
        "m": 3,
        "ref": "Js 5-8",
        "foco": "A queda dos muros de Jericó, o pecado de Acã e a conquista de Ai",
        "min": 15,
        "versos": 109
    },
    {
        "d": 81,
        "m": 3,
        "ref": "Js 9-11",
        "foco": "O pacto com os gibeonitas, o sol que se deteve e a campanha ao norte",
        "min": 15,
        "versos": 98
    },
    {
        "d": 82,
        "m": 3,
        "ref": "Js 12-15",
        "foco": "Os reis derrotados, a herança de Calebe em Hebrom e de Judá",
        "min": 15,
        "versos": 102
    },
    {
        "d": 83,
        "m": 3,
        "ref": "Js 16-19",
        "foco": "A divisão da terra de Canaã entre as tribos restantes de Israel",
        "min": 15,
        "versos": 110
    },
    {
        "d": 84,
        "m": 3,
        "ref": "Js 20-22",
        "foco": "Cidades de refúgio, cidades levitas e o altar do testemunho",
        "min": 13,
        "versos": 83
    },
    {
        "d": 85,
        "m": 3,
        "ref": "Js 23-24",
        "foco": "Despedida de Josué em Siquém: Eu e a minha casa serviremos ao Senhor",
        "min": 12,
        "versos": 49
    },
    {
        "d": 86,
        "m": 3,
        "ref": "Jz 1-3",
        "foco": "O ciclo de desobediência e os primeiros libertadores Otniel e Eúde",
        "min": 14,
        "versos": 101
    },
    {
        "d": 87,
        "m": 3,
        "ref": "Jz 4-6",
        "foco": "O cântico triunfante de Débora e o chamado corajoso de Gideão",
        "min": 15,
        "versos": 96
    },
    {
        "d": 88,
        "m": 3,
        "ref": "Jz 7-9",
        "foco": "Os trezentos valentes de Gideão e a usurpação de Abimeleque",
        "min": 15,
        "versos": 110
    },
    {
        "d": 89,
        "m": 3,
        "ref": "Jz 10-12",
        "foco": "O ministério de Jefté e o seu voto precipitado diante de Deus",
        "min": 13,
        "versos": 68
    },
    {
        "d": 90,
        "m": 3,
        "ref": "Jz 13-16",
        "foco": "Sansão: força extraordinária, fraquezas humanas e vitória final",
        "min": 16,
        "versos": 109
    },
    {
        "d": 91,
        "m": 3,
        "ref": "Jz 17-19",
        "foco": "A idolatria de Mica e o ultrajante crime cometido em Gibeá",
        "min": 14,
        "versos": 86
    },
    {
        "d": 92,
        "m": 3,
        "ref": "Jz 20-21",
        "foco": "A guerra civil contra Benjamim e a restauração da tribo",
        "min": 14,
        "versos": 73
    },
    {
        "d": 93,
        "m": 3,
        "ref": "Rt 1-4",
        "foco": "Rute, Noemi e a providência graciosa do parente remidor Boaz",
        "min": 13,
        "versos": 85
    },
    {
        "d": 94,
        "m": 3,
        "ref": "1Sm 1-3",
        "foco": "A oração de Ana, o cântico de gratidão e o chamado do menino Samuel",
        "min": 14,
        "versos": 85
    },
    {
        "d": 95,
        "m": 3,
        "ref": "1Sm 4-7",
        "foco": "A arca é capturada, a glória se vai e a pedra de ajuda Ebenézer",
        "min": 14,
        "versos": 80
    },
    {
        "d": 96,
        "m": 3,
        "ref": "1Sm 8-10",
        "foco": "O pedido do povo por um rei e a unção secreta de Saul por Samuel",
        "min": 14,
        "versos": 76
    },
    {
        "d": 97,
        "m": 3,
        "ref": "1Sm 11-13",
        "foco": "Vitória de Saul contra Amom e sua precipitação no sacrifício",
        "min": 13,
        "versos": 69
    },
    {
        "d": 98,
        "m": 3,
        "ref": "1Sm 14-15",
        "foco": "A bravura de Jônatas e a desobediência fatal de Saul com Amaleque",
        "min": 15,
        "versos": 87
    },
    {
        "d": 99,
        "m": 3,
        "ref": "1Sm 16-17",
        "foco": "Davi é ungido rei em Belém e derrota o gigante filisteu Golias",
        "min": 16,
        "versos": 81
    },
    {
        "d": 100,
        "m": 3,
        "ref": "1Sm 18-20; Sl 59",
        "foco": "A aliança com Jônatas, perseguição de Saul e oração de Davi",
        "min": 15,
        "versos": 104
    },
    {
        "d": 101,
        "m": 3,
        "ref": "1Sm 21-24; Sl 52; Sl 56",
        "foco": "Davi na caverna de Adulão e poupa a vida de Saul em En-Gedi",
        "min": 16,
        "versos": 110
    },
    {
        "d": 102,
        "m": 3,
        "ref": "Sl 34; Sl 142; 1Sm 25",
        "foco": "O louvor na aflição, a morte de Samuel e a sensatez de Abigail",
        "min": 15,
        "versos": 80
    },
    {
        "d": 103,
        "m": 3,
        "ref": "1Sm 26-28; Sl 54",
        "foco": "Davi poupa Saul pela segunda vez e o desespero de Saul em En-Dor",
        "min": 14,
        "versos": 75
    },
    {
        "d": 104,
        "m": 3,
        "ref": "1Sm 29-31; 1Cr 10",
        "foco": "O resgate em Ziclague e o trágico fim de Saul no monte Gilboa",
        "min": 14,
        "versos": 69
    },
    {
        "d": 105,
        "m": 3,
        "ref": "2Sm 1-4",
        "foco": "O lamento de Davi, a unção em Hebrom e a guerra entre as duas casas",
        "min": 15,
        "versos": 102
    },
    {
        "d": 106,
        "m": 3,
        "ref": "2Sm 5; 1Cr 11-12; Sl 30",
        "foco": "Davi reina sobre todo Israel e conquista a fortaleza de Sião",
        "min": 15,
        "versos": 105
    },
    {
        "d": 107,
        "m": 3,
        "ref": "2Sm 6; 1Cr 13-16; Sl 105",
        "foco": "A entrada gloriosa da Arca em Jerusalém e o grande hino de Davi",
        "min": 16,
        "versos": 120
    },
    {
        "d": 108,
        "m": 3,
        "ref": "2Sm 7-9; 1Cr 17-18; Sl 60",
        "foco": "A Aliança eterna com a casa de Davi e a bondade para com Mefibosete",
        "min": 15,
        "versos": 94
    },
    {
        "d": 109,
        "m": 3,
        "ref": "2Sm 10-12; 1Cr 19-20; Sl 51",
        "foco": "O pecado com Bate-Seba e a profunda oração de arrependimento",
        "min": 16,
        "versos": 106
    },
    {
        "d": 110,
        "m": 3,
        "ref": "Sl 32; Sl 33; 2Sm 13-14",
        "foco": "A bem-aventurança do perdão e a rebelião incipiente de Absalão",
        "min": 15,
        "versos": 95
    },
    {
        "d": 111,
        "m": 3,
        "ref": "2Sm 15-17; Sl 3; Sl 63",
        "foco": "A fuga de Davi diante de Absalão e a doce confiança em Deus",
        "min": 16,
        "versos": 112
    },
    {
        "d": 112,
        "m": 3,
        "ref": "2Sm 18-20; Sl 7",
        "foco": "A morte de Absalão, o choro de Davi e a insurreição de Seba",
        "min": 15,
        "versos": 95
    },
    {
        "d": 113,
        "m": 3,
        "ref": "2Sm 21-22; Sl 18",
        "foco": "Cântico de libertação das mãos de todos os inimigos e de Saul",
        "min": 15,
        "versos": 98
    },
    {
        "d": 114,
        "m": 3,
        "ref": "2Sm 23-24; 1Cr 21; Sl 24",
        "foco": "Os feitos dos valentes de Davi e a compra da eira de Araúna",
        "min": 15,
        "versos": 95
    },
    {
        "d": 115,
        "m": 3,
        "ref": "1Cr 22-24",
        "foco": "Preparativos de Davi para a construção do Santo Templo",
        "min": 14,
        "versos": 83
    },
    {
        "d": 116,
        "m": 3,
        "ref": "1Cr 25-27",
        "foco": "A organização dos levitas cantores, porteiros e oficiais do reino",
        "min": 14,
        "versos": 99
    },
    {
        "d": 117,
        "m": 3,
        "ref": "1Cr 28-29; Sl 145",
        "foco": "Instruções finais de Davi, ofertas voluntárias e a oração de louvor",
        "min": 14,
        "versos": 70
    },
    {
        "d": 118,
        "m": 3,
        "ref": "1Rs 1-2; Sl 37",
        "foco": "Salomão é ungido rei, a morte de Davi e confia no Senhor",
        "min": 15,
        "versos": 132
    },
    {
        "d": 119,
        "m": 3,
        "ref": "1Rs 3-4; 2Cr 1; Sl 72",
        "foco": "O pedido de sabedoria e a oração pelo reinado de justiça e paz",
        "min": 15,
        "versos": 98
    },
    {
        "d": 120,
        "m": 3,
        "ref": "Sl 1-8",
        "foco": "O homem justo como árvore junto às águas e salmos messiânicos",
        "min": 14,
        "versos": 78
    },
    {
        "d": 121,
        "m": 3,
        "ref": "Sl 9-17",
        "foco": "O refúgio dos necessitados e o Deus que ouve a oração do justo",
        "min": 15,
        "versos": 110
    },
    {
        "d": 122,
        "m": 3,
        "ref": "Sl 19-26",
        "foco": "A glória de Deus nos céus, o sacrifício e o Senhor é o meu Pastor",
        "min": 15,
        "versos": 92
    },
    {
        "d": 123,
        "m": 3,
        "ref": "Sl 27-35",
        "foco": "O Senhor é a minha luz e a minha salvação; de quem terei medo?",
        "min": 15,
        "versos": 120
    },
    {
        "d": 124,
        "m": 3,
        "ref": "Sl 36-41",
        "foco": "A excelência da graça de Deus e como o cervo brama pelas águas",
        "min": 14,
        "versos": 90
    },
    {
        "d": 125,
        "m": 3,
        "ref": "Sl 42-49",
        "foco": "Por que estás abatida, ó minha alma? e o triunfo de Deus sobre as nações",
        "min": 14,
        "versos": 88
    },
    {
        "d": 126,
        "m": 3,
        "ref": "Sl 50; Sl 53; Sl 55; Sl 57",
        "foco": "O Deus que fala com poder e o refúgio à sombra de Suas asas",
        "min": 14,
        "versos": 75
    },
    {
        "d": 127,
        "m": 3,
        "ref": "Sl 58; Sl 61; Sl 62; Sl 64",
        "foco": "Leva-me à rocha mais alta do que eu; somente em Deus descanso",
        "min": 13,
        "versos": 62
    },
    {
        "d": 128,
        "m": 3,
        "ref": "Sl 65-69",
        "foco": "A fartura da terra, a marcha triunfante de Deus e o clamor nas águas",
        "min": 15,
        "versos": 110
    },
    {
        "d": 129,
        "m": 3,
        "ref": "Sl 70; Sl 71; Sl 73",
        "foco": "Refúgio na velhice e o conflito superado diante do santuário",
        "min": 14,
        "versos": 73
    },
    {
        "d": 130,
        "m": 3,
        "ref": "Sl 74-78",
        "foco": "A história da fidelidade de Deus e as lições do passado de Israel",
        "min": 16,
        "versos": 138
    },
    {
        "d": 131,
        "m": 3,
        "ref": "Sl 79-84",
        "foco": "Clamor por restauração e Quão amáveis são os teus tabernáculos",
        "min": 14,
        "versos": 85
    },
    {
        "d": 132,
        "m": 3,
        "ref": "Sl 85-89",
        "foco": "A reconciliação, a misericórdia e o pacto davídico estabelecido",
        "min": 15,
        "versos": 104
    },
    {
        "d": 133,
        "m": 3,
        "ref": "Ct 1-8",
        "foco": "O Cântico dos Cânticos: a celebração poética do amor conjugal",
        "min": 16,
        "versos": 117
    },
    {
        "d": 134,
        "m": 3,
        "ref": "Pv 1-4",
        "foco": "O princípio da sabedoria e as instruções paternas ao jovem",
        "min": 14,
        "versos": 106
    },
    {
        "d": 135,
        "m": 3,
        "ref": "Pv 5-8",
        "foco": "O alerta contra o engodo da insensatez e o convite da Sabedoria",
        "min": 15,
        "versos": 122
    },
    {
        "d": 136,
        "m": 3,
        "ref": "Pv 9-12",
        "foco": "O banquete da Sabedoria e o contraste entre o justo e o perverso",
        "min": 15,
        "versos": 118
    },
    {
        "d": 137,
        "m": 3,
        "ref": "Pv 13-16",
        "foco": "A resposta branda desvia o furor e o coração que faz planos",
        "min": 15,
        "versos": 120
    },
    {
        "d": 138,
        "m": 3,
        "ref": "Pv 17-20",
        "foco": "O amigo que ama em todo o tempo e a integridade nos caminhos",
        "min": 15,
        "versos": 116
    },
    {
        "d": 139,
        "m": 3,
        "ref": "Pv 21-24",
        "foco": "Como ribeiros de águas é o coração do rei nas mãos do Senhor",
        "min": 15,
        "versos": 124
    },
    {
        "d": 140,
        "m": 3,
        "ref": "Pv 25-29",
        "foco": "Provérbios de Salomão transcritos pelos homens do rei Ezequias",
        "min": 16,
        "versos": 139
    },
    {
        "d": 141,
        "m": 3,
        "ref": "Pv 30-31",
        "foco": "As reflexões profundas de Agur e o louvor à mulher virtuosa",
        "min": 13,
        "versos": 64
    },
    {
        "d": 142,
        "m": 3,
        "ref": "Ec 1-4",
        "foco": "Tudo é vaidade debaixo do sol e tudo tem o seu tempo determinado",
        "min": 14,
        "versos": 73
    },
    {
        "d": 143,
        "m": 3,
        "ref": "Ec 5-8",
        "foco": "Reverência na Casa de Deus e a busca por sentido na existência",
        "min": 14,
        "versos": 75
    },
    {
        "d": 144,
        "m": 3,
        "ref": "Ec 9-12",
        "foco": "Lembra-te do teu Criador nos dias da mocidade e o fim de tudo",
        "min": 14,
        "versos": 74
    },
    {
        "d": 145,
        "m": 3,
        "ref": "1Rs 5-6; 2Cr 2-3",
        "foco": "Salomão prepara os materiais e edifica as paredes do Templo",
        "min": 14,
        "versos": 79
    },
    {
        "d": 146,
        "m": 3,
        "ref": "1Rs 7; 2Cr 4",
        "foco": "A mobília de bronze e de ouro puro confeccionada por Hurão",
        "min": 14,
        "versos": 73
    },
    {
        "d": 147,
        "m": 3,
        "ref": "1Rs 8; 2Cr 5-7",
        "foco": "A dedicação solene do Templo, fogo do céu e a oração de Salomão",
        "min": 16,
        "versos": 132
    },
    {
        "d": 148,
        "m": 3,
        "ref": "1Rs 9; 2Cr 8; Sl 136",
        "foco": "A promessa divina a Salomão e Porque a sua misericórdia dura para sempre",
        "min": 14,
        "versos": 77
    },
    {
        "d": 149,
        "m": 3,
        "ref": "1Rs 10-11; 2Cr 9",
        "foco": "A visita da Rainha de Sabá, o desvio de Salomão e sua morte",
        "min": 15,
        "versos": 104
    },
    {
        "d": 150,
        "m": 3,
        "ref": "Sl 91-96",
        "foco": "Aquele que habita no esconderijo do Altíssimo e cantai ao Senhor",
        "min": 14,
        "versos": 83
    },
    {
        "d": 151,
        "m": 3,
        "ref": "Sl 97-103",
        "foco": "O Senhor reina; alegrem-se os céus e Bendize, ó minha alma, ao Senhor",
        "min": 15,
        "versos": 98
    },
    {
        "d": 152,
        "m": 3,
        "ref": "Sl 104; Sl 106",
        "foco": "A majestade da Criação e o perdão para as fraquezas de Israel",
        "min": 15,
        "versos": 83
    },
    {
        "d": 153,
        "m": 3,
        "ref": "Sl 107-109",
        "foco": "Deu ordens à tempestade e ela se acalmou; oração por socorro",
        "min": 14,
        "versos": 86
    },
    {
        "d": 154,
        "m": 3,
        "ref": "Sl 110-115",
        "foco": "Tu és sacerdote para sempre e Não a nós, Senhor, mas ao teu nome",
        "min": 14,
        "versos": 66
    },
    {
        "d": 155,
        "m": 3,
        "ref": "Sl 116-118",
        "foco": "Amo o Senhor porque Ele ouve a minha voz; a pedra que os construtores rejeitaram",
        "min": 13,
        "versos": 56
    },
    {
        "d": 156,
        "m": 3,
        "ref": "Sl 119:1-88",
        "foco": "O primor da Palavra de Deus: pureza de caminho e consolo na dor",
        "min": 15,
        "versos": 88
    },
    {
        "d": 157,
        "m": 3,
        "ref": "Sl 119:89-176",
        "foco": "Lâmpada para os meus pés é a tua Palavra e luz para o meu caminho",
        "min": 15,
        "versos": 88
    },
    {
        "d": 158,
        "m": 3,
        "ref": "Sl 135; Sl 138; Sl 139; Sl 140",
        "foco": "Sonda-me, ó Deus, e conhece o meu coração; Tu me cercas por trás e por diante",
        "min": 15,
        "versos": 73
    },
    {
        "d": 159,
        "m": 4,
        "ref": "1Rs 12-14; 2Cr 10-12",
        "foco": "A cisão da monarquia: Roboão no sul e Jeroboão no norte",
        "min": 15,
        "versos": 125
    },
    {
        "d": 160,
        "m": 4,
        "ref": "1Rs 15; 2Cr 13-16",
        "foco": "Os reinados de Abias e de Asa e a reforma religiosa em Judá",
        "min": 15,
        "versos": 97
    },
    {
        "d": 161,
        "m": 4,
        "ref": "1Rs 16; 2Cr 17",
        "foco": "A dinastia de Onri e Acabe no norte e o piedoso rei Josafá em Judá",
        "min": 14,
        "versos": 53
    },
    {
        "d": 162,
        "m": 4,
        "ref": "1Rs 17-19",
        "foco": "Elias alimentado por corvos, o fogo no monte Carmelo e a voz mansa em Horebe",
        "min": 16,
        "versos": 89
    },
    {
        "d": 163,
        "m": 4,
        "ref": "1Rs 20-21",
        "foco": "Vitórias contra a Síria e o pecado de Acabe com a vinha de Nabote",
        "min": 14,
        "versos": 72
    },
    {
        "d": 164,
        "m": 4,
        "ref": "1Rs 22; 2Cr 18-20",
        "foco": "A profecia fiel de Micaías e a batalha vencida pelo louvor de Josafá",
        "min": 16,
        "versos": 121
    },
    {
        "d": 165,
        "m": 4,
        "ref": "2Rs 1-3; Obadias",
        "foco": "Elias sobe em carruagem de fogo ao céu e o juízo sobre Edom",
        "min": 14,
        "versos": 94
    },
    {
        "d": 166,
        "m": 4,
        "ref": "2Rs 4-6",
        "foco": "Os milagres de Eliseu: o azeite da viúva, o menino ressurreto e Naamã curado",
        "min": 16,
        "versos": 125
    },
    {
        "d": 167,
        "m": 4,
        "ref": "2Rs 7-9",
        "foco": "Fim do cerco de Samaria e Jeú é ungido para julgar a casa de Acabe",
        "min": 15,
        "versos": 98
    },
    {
        "d": 168,
        "m": 4,
        "ref": "2Rs 10-12; 2Cr 22-24",
        "foco": "O expurgo do baalismo e as reformas do jovem rei Joás no Templo",
        "min": 15,
        "versos": 112
    },
    {
        "d": 169,
        "m": 4,
        "ref": "Joel 1-3",
        "foco": "A invasão de gafanhotos e a promessa do derramamento do Espírito Santo",
        "min": 13,
        "versos": 73
    },
    {
        "d": 170,
        "m": 4,
        "ref": "Jonas 1-4",
        "foco": "A fuga do profeta, o grande peixe e o perdão de Deus sobre Nínive",
        "min": 12,
        "versos": 48
    },
    {
        "d": 171,
        "m": 4,
        "ref": "2Rs 13-14; 2Cr 25",
        "foco": "As últimas profecias de Eliseu e o reinado de Amazias em Judá",
        "min": 14,
        "versos": 80
    },
    {
        "d": 172,
        "m": 4,
        "ref": "Amós 1-4",
        "foco": "O rugido do Senhor de Sião e o juízo contra as nações vizinhas",
        "min": 14,
        "versos": 61
    },
    {
        "d": 173,
        "m": 4,
        "ref": "Amós 5-9",
        "foco": "Buscai ao Senhor e vivei; a restauração futura da tenda de Davi",
        "min": 14,
        "versos": 85
    },
    {
        "d": 174,
        "m": 4,
        "ref": "2Rs 15; 2Cr 26",
        "foco": "O reinado próspero e o declínio por presunção do rei Uzias",
        "min": 14,
        "versos": 61
    },
    {
        "d": 175,
        "m": 4,
        "ref": "Oséias 1-4",
        "foco": "O casamento profético de Oséias como espelho do amor ferido de Deus",
        "min": 13,
        "versos": 62
    },
    {
        "d": 176,
        "m": 4,
        "ref": "Oséias 5-9",
        "foco": "Conheçamos e prossigamos em conhecer ao Senhor e o alerta contra ídolos",
        "min": 14,
        "versos": 72
    },
    {
        "d": 177,
        "m": 4,
        "ref": "Oséias 10-14",
        "foco": "Quando Israel era menino, eu o amei; a cura da infidelidade",
        "min": 13,
        "versos": 63
    },
    {
        "d": 178,
        "m": 4,
        "ref": "2Cr 27-28; 2Rs 16",
        "foco": "Os reinados de Jotão e a idolatria desastrosa de Acaz em Judá",
        "min": 14,
        "versos": 65
    },
    {
        "d": 179,
        "m": 4,
        "ref": "Miqueias 1-4",
        "foco": "A denúncia da corrupção e a visão do monte da Casa do Senhor",
        "min": 13,
        "versos": 63
    },
    {
        "d": 180,
        "m": 4,
        "ref": "Miqueias 5-7",
        "foco": "O Governante nascido em Belém e Deus que perdoa e lança pecados ao mar",
        "min": 13,
        "versos": 42
    },
    {
        "d": 181,
        "m": 4,
        "ref": "Is 1-4",
        "foco": "A acusação solene de Deus contra Judá e o Renovo do Senhor",
        "min": 14,
        "versos": 78
    },
    {
        "d": 182,
        "m": 4,
        "ref": "Is 5-8",
        "foco": "O cântico da vinha, o chamado de Isaías (Santo, Santo, Santo) e Emanuel",
        "min": 15,
        "versos": 94
    },
    {
        "d": 183,
        "m": 4,
        "ref": "Is 9-12",
        "foco": "Porque um Menino nos nasceu e o Cântico de Louvor ao Santo de Israel",
        "min": 14,
        "versos": 73
    },
    {
        "d": 184,
        "m": 4,
        "ref": "Is 13-16",
        "foco": "Oráculos proféticos sobre a Babilônia, a Assíria, Filístia e Moabe",
        "min": 14,
        "versos": 83
    },
    {
        "d": 185,
        "m": 4,
        "ref": "Is 17-20",
        "foco": "Oráculos contra Damasco, Cuxe e o sinal do profeta sobre o Egito",
        "min": 13,
        "versos": 57
    },
    {
        "d": 186,
        "m": 4,
        "ref": "Is 21-24",
        "foco": "Caiu Babilônia e o juízo de Deus sobre a terra (O Apocalipse de Isaías)",
        "min": 14,
        "versos": 78
    },
    {
        "d": 187,
        "m": 4,
        "ref": "Is 25-28",
        "foco": "O Senhor enxugará as lágrimas e a preciosa pedra angular posta em Sião",
        "min": 14,
        "versos": 82
    },
    {
        "d": 188,
        "m": 4,
        "ref": "Is 29-32",
        "foco": "O resgate de Ariel e o Rei que governará com retidão e justiça",
        "min": 15,
        "versos": 84
    },
    {
        "d": 189,
        "m": 4,
        "ref": "Is 33-35",
        "foco": "O Senhor é o nosso Juiz e a abertura da vereda santa no deserto",
        "min": 13,
        "versos": 55
    },
    {
        "d": 190,
        "m": 4,
        "ref": "2Rs 17",
        "foco": "A queda definitiva de Samaria e o cativeiro assírio das dez tribos",
        "min": 13,
        "versos": 41
    },
    {
        "d": 191,
        "m": 4,
        "ref": "2Rs 18; 2Cr 29-31",
        "foco": "O rei Ezequias purifica o Templo e convoca a grande Páscoa",
        "min": 16,
        "versos": 119
    },
    {
        "d": 192,
        "m": 4,
        "ref": "2Rs 19; 2Cr 32; Sl 46",
        "foco": "Senaqueribe sitia Jerusalém e o anjo do Senhor liberta o povo",
        "min": 15,
        "versos": 81
    },
    {
        "d": 193,
        "m": 4,
        "ref": "2Rs 20; Is 36-39",
        "foco": "A cura de Ezequias e a visita imprudente dos embaixadores de Babilônia",
        "min": 14,
        "versos": 78
    },
    {
        "d": 194,
        "m": 4,
        "ref": "Is 40-42",
        "foco": "Consolai o meu povo: os que esperam no Senhor renovarão as forças",
        "min": 15,
        "versos": 82
    },
    {
        "d": 195,
        "m": 4,
        "ref": "Is 43-45",
        "foco": "Não temas, porque eu te remi e Ciro ungido para libertar o povo",
        "min": 15,
        "versos": 79
    },
    {
        "d": 196,
        "m": 4,
        "ref": "Is 46-49",
        "foco": "A impotência dos ídolos e o Servo escolhido como luz para as nações",
        "min": 15,
        "versos": 83
    },
    {
        "d": 197,
        "m": 4,
        "ref": "Is 50-53",
        "foco": "O Servo Sofredor: Ele foi traspassado pelas nossas transgressões",
        "min": 14,
        "versos": 57
    },
    {
        "d": 198,
        "m": 4,
        "ref": "Is 54-58",
        "foco": "Alarga o espaço da tua tenda e o jejum agradável ao Senhor",
        "min": 15,
        "versos": 72
    },
    {
        "d": 199,
        "m": 4,
        "ref": "Is 59-62",
        "foco": "O Espírito do Senhor sobre mim e Levanta-te, resplandece, ó Sião",
        "min": 15,
        "versos": 68
    },
    {
        "d": 200,
        "m": 4,
        "ref": "Is 63-66",
        "foco": "O Deus compassivo e a promessa gloriosa de Novos Céus e Nova Terra",
        "min": 15,
        "versos": 76
    },
    {
        "d": 201,
        "m": 4,
        "ref": "Naum 1-3",
        "foco": "A proclamação solene da queda final da ímpia e violenta Nínive",
        "min": 12,
        "versos": 47
    },
    {
        "d": 202,
        "m": 4,
        "ref": "2Rs 21; 2Cr 33",
        "foco": "A maldade extrema de Manassés, seu cativeiro e profundo arrependimento",
        "min": 13,
        "versos": 51
    },
    {
        "d": 203,
        "m": 4,
        "ref": "2Rs 22-23; 2Cr 34-35",
        "foco": "O rei Josias acha o Livro da Lei no Templo e promove grande avivamento",
        "min": 16,
        "versos": 129
    },
    {
        "d": 204,
        "m": 4,
        "ref": "Sofonias 1-3",
        "foco": "O grande Dia do Senhor e o Cântico de júbilo sobre o remanescente fiel",
        "min": 12,
        "versos": 53
    },
    {
        "d": 205,
        "m": 4,
        "ref": "Habacuque 1-3",
        "foco": "O justo viverá pela fé e a oração sublime: Ainda que a figueira não floresça",
        "min": 13,
        "versos": 56
    },
    {
        "d": 206,
        "m": 4,
        "ref": "Jr 1-3",
        "foco": "A vocação de Jeremias no ventre e o clamor contra o abandono de Deus",
        "min": 14,
        "versos": 72
    },
    {
        "d": 207,
        "m": 4,
        "ref": "Jr 4-6",
        "foco": "A ameaça do invasor do norte e a busca pelas veredas antigas",
        "min": 15,
        "versos": 81
    },
    {
        "d": 208,
        "m": 4,
        "ref": "Jr 7-9",
        "foco": "O sermão na porta do Templo e o choro do profeta pelas feridas do povo",
        "min": 15,
        "versos": 83
    },
    {
        "d": 209,
        "m": 4,
        "ref": "Jr 10-13",
        "foco": "A vaidade dos ídolos, a aliança violada e a lição do cinto apodrecido",
        "min": 15,
        "versos": 89
    },
    {
        "d": 210,
        "m": 4,
        "ref": "Jr 14-17",
        "foco": "A seca na terra, o coração enganoso e a árvore plantada junto às águas",
        "min": 15,
        "versos": 88
    },
    {
        "d": 211,
        "m": 4,
        "ref": "Jr 18-21",
        "foco": "A lição da casa do oleiro, perseguições a Jeremias e resposta a Zedequias",
        "min": 15,
        "versos": 75
    },
    {
        "d": 212,
        "m": 4,
        "ref": "Jr 22-24",
        "foco": "Juízo sobre os maus pastores e a visão dos dois cestos de figos",
        "min": 14,
        "versos": 70
    },
    {
        "d": 213,
        "m": 4,
        "ref": "Jr 25-27",
        "foco": "Os setenta anos de exílio profetizados e o jugo da Babilônia",
        "min": 15,
        "versos": 89
    },
    {
        "d": 214,
        "m": 4,
        "ref": "Jr 28-30",
        "foco": "A carta aos cativos e a promessa de restauração e cura para Sião",
        "min": 14,
        "versos": 69
    },
    {
        "d": 215,
        "m": 4,
        "ref": "Jr 31-32",
        "foco": "A promessa da Nova Aliança no coração e a compra do campo em Anatote",
        "min": 16,
        "versos": 84
    },
    {
        "d": 216,
        "m": 4,
        "ref": "Jr 33-36",
        "foco": "Clama a mim e o rei Jeoaquim queima presunçoso o rolo profético",
        "min": 16,
        "versos": 94
    },
    {
        "d": 217,
        "m": 4,
        "ref": "Jr 37-39; 2Rs 24-25",
        "foco": "O cerco de Jerusalém, Jeremias na cisterna e a destruição da cidade",
        "min": 16,
        "versos": 104
    },
    {
        "d": 218,
        "m": 4,
        "ref": "2Cr 36",
        "foco": "O resumo final dos reis de Judá e o decreto do rei Ciro para reconstrução",
        "min": 12,
        "versos": 23
    },
    {
        "d": 219,
        "m": 4,
        "ref": "Sl 79; Sl 80; Sl 83",
        "foco": "O pranto doloroso pela destruição do Santuário e clamor por auxílio",
        "min": 13,
        "versos": 50
    },
    {
        "d": 220,
        "m": 4,
        "ref": "Sl 137; Sl 141; Sl 143",
        "foco": "Às margens dos rios de Babilônia e a súplica humilde pelo Espírito bom",
        "min": 13,
        "versos": 31
    },
    {
        "d": 221,
        "m": 4,
        "ref": "Sl 144; Sl 146; Sl 147",
        "foco": "O Senhor que sara os quebrantados de coração e cura suas feridas",
        "min": 13,
        "versos": 46
    },
    {
        "d": 222,
        "m": 4,
        "ref": "Sl 148; Sl 149; Sl 150",
        "foco": "Tudo quanto tem fôlego louve ao Senhor! Grande doxologia final",
        "min": 12,
        "versos": 29
    },
    {
        "d": 223,
        "m": 4,
        "ref": "Jr 40-42",
        "foco": "O assassinato do governador Gedalias e a consulta ansiosa a Jeremias",
        "min": 14,
        "versos": 56
    },
    {
        "d": 224,
        "m": 4,
        "ref": "Jr 43-45",
        "foco": "A fuga desobediente para o Egito e a palavra consoladora a Baruque",
        "min": 13,
        "versos": 47
    },
    {
        "d": 225,
        "m": 4,
        "ref": "Jr 46-48",
        "foco": "Oráculos proféticos contra o Egito, a Filístia e a nação de Moabe",
        "min": 15,
        "versos": 101
    },
    {
        "d": 226,
        "m": 4,
        "ref": "Jr 49-50",
        "foco": "Oráculos contra os amonitas, Edom, Damasco e o juízo sobre Babilônia",
        "min": 16,
        "versos": 85
    },
    {
        "d": 227,
        "m": 4,
        "ref": "Jr 51-52",
        "foco": "A derrocada definitiva de Babilônia e a memória do cativeiro de Judá",
        "min": 16,
        "versos": 98
    },
    {
        "d": 228,
        "m": 4,
        "ref": "Lm 1-2",
        "foco": "Jerusalém chora amargamente nas noites pela perda de sua glória",
        "min": 14,
        "versos": 44
    },
    {
        "d": 229,
        "m": 4,
        "ref": "Lm 3-5",
        "foco": "As misericórdias do Senhor são a causa de não sermos consumidos",
        "min": 15,
        "versos": 110
    },
    {
        "d": 230,
        "m": 4,
        "ref": "Ez 1-4",
        "foco": "A visão da carruagem dos querubins e a comissão profética de Ezequiel",
        "min": 15,
        "versos": 84
    },
    {
        "d": 231,
        "m": 4,
        "ref": "Ez 5-8",
        "foco": "Sinais dramáticos da queda de Jerusalém e as abominações no Templo",
        "min": 15,
        "versos": 66
    },
    {
        "d": 232,
        "m": 4,
        "ref": "Ez 9-12",
        "foco": "A glória do Senhor se retira de Jerusalém e a profecia do exílio",
        "min": 15,
        "versos": 85
    },
    {
        "d": 233,
        "m": 4,
        "ref": "Ez 13-16",
        "foco": "A condenação dos falsos profetas e a parábola da aliança com Jerusalém",
        "min": 16,
        "versos": 119
    },
    {
        "d": 234,
        "m": 4,
        "ref": "Ez 17-20",
        "foco": "A responsabilidade pessoal: A alma que pecar, essa morrerá",
        "min": 16,
        "versos": 128
    },
    {
        "d": 235,
        "m": 4,
        "ref": "Ez 21-23",
        "foco": "A espada afiada do juízo e a infidelidade de Samaria e Jerusalém",
        "min": 15,
        "versos": 112
    },
    {
        "d": 236,
        "m": 5,
        "ref": "Ez 24-26",
        "foco": "A panela fervente, a morte da esposa de Ezequiel e o juízo sobre Tiro",
        "min": 14,
        "versos": 66
    },
    {
        "d": 237,
        "m": 5,
        "ref": "Ez 27-29",
        "foco": "O lamento sobre o navio de Tiro e oráculos contra a soberba do Egito",
        "min": 15,
        "versos": 79
    },
    {
        "d": 238,
        "m": 5,
        "ref": "Ez 30-33",
        "foco": "A queda do Faraó e a missão solene do atalaia vigilante",
        "min": 16,
        "versos": 94
    },
    {
        "d": 239,
        "m": 5,
        "ref": "Ez 34-36",
        "foco": "O Bom Pastor contra os maus pastores e o coração de carne prometido",
        "min": 15,
        "versos": 96
    },
    {
        "d": 240,
        "m": 5,
        "ref": "Ez 37-39",
        "foco": "O Vale dos Ossos Secos revividos pelo Espírito e a derrota de Gogue",
        "min": 16,
        "versos": 81
    },
    {
        "d": 241,
        "m": 5,
        "ref": "Ez 40-42",
        "foco": "A visão panorâmica do Novo Templo celestial e suas medidas exatas",
        "min": 15,
        "versos": 86
    },
    {
        "d": 242,
        "m": 5,
        "ref": "Ez 43-45",
        "foco": "A glória do Senhor retorna ao Templo e os estatutos do sacerdócio",
        "min": 15,
        "versos": 75
    },
    {
        "d": 243,
        "m": 5,
        "ref": "Ez 46-48",
        "foco": "O rio de águas vivas que brota do Templo e o nome: O Senhor Está Ali",
        "min": 15,
        "versos": 79
    },
    {
        "d": 244,
        "m": 5,
        "ref": "Dn 1-3",
        "foco": "Fidelidade na corte de Babilônia, a estátua de ouro e a fornalha ardente",
        "min": 15,
        "versos": 79
    },
    {
        "d": 245,
        "m": 5,
        "ref": "Dn 4-6",
        "foco": "A loucura de Nabucodonosor, a escrita na parede e a cova dos leões",
        "min": 16,
        "versos": 96
    },
    {
        "d": 246,
        "m": 5,
        "ref": "Dn 7-9",
        "foco": "As quatro feras, o Filho do Homem e a oração e profecia das 70 Semanas",
        "min": 16,
        "versos": 82
    },
    {
        "d": 247,
        "m": 5,
        "ref": "Dn 10-12",
        "foco": "A guerra espiritual nos ares, as profecias do fim e a ressurreição dos justos",
        "min": 14,
        "versos": 56
    },
    {
        "d": 248,
        "m": 5,
        "ref": "Ed 1-3",
        "foco": "O decreto de Ciro, o retorno liderado por Zorobabel e os alicerces do Templo",
        "min": 14,
        "versos": 66
    },
    {
        "d": 249,
        "m": 5,
        "ref": "Ed 4-6; Sl 126",
        "foco": "Oposição ao Templo vencida e a grande alegria da volta do cativeiro",
        "min": 15,
        "versos": 78
    },
    {
        "d": 250,
        "m": 5,
        "ref": "Ageu 1-2",
        "foco": "Considerai os vossos caminhos: A glória desta última casa será maior",
        "min": 12,
        "versos": 38
    },
    {
        "d": 251,
        "m": 5,
        "ref": "Zc 1-4",
        "foco": "Visões noturnas: Não por força nem por violência, mas pelo meu Espírito",
        "min": 14,
        "versos": 60
    },
    {
        "d": 252,
        "m": 5,
        "ref": "Zc 5-8",
        "foco": "O rolo voador, os quatro carros e a promessa de salvação sobre Sião",
        "min": 14,
        "versos": 55
    },
    {
        "d": 253,
        "m": 5,
        "ref": "Zc 9-11",
        "foco": "O Rei que vem humilde montado num jumentinho e o Bom Pastor traído",
        "min": 14,
        "versos": 48
    },
    {
        "d": 254,
        "m": 5,
        "ref": "Zc 12-14",
        "foco": "Olharão para Aquele a quem traspassaram e o triunfo no monte das Oliveiras",
        "min": 14,
        "versos": 48
    },
    {
        "d": 255,
        "m": 5,
        "ref": "Et 1-3",
        "foco": "A coroação da jovem judia Ester como rainha da Pérsia e o plano de Hamã",
        "min": 14,
        "versos": 57
    },
    {
        "d": 256,
        "m": 5,
        "ref": "Et 4-7",
        "foco": "Quem sabe se para um tempo como este chegaste ao reino? e o fim de Hamã",
        "min": 15,
        "versos": 59
    },
    {
        "d": 257,
        "m": 5,
        "ref": "Et 8-10",
        "foco": "O decreto régio de defesa dos judeus e a instituição festiva de Purim",
        "min": 13,
        "versos": 51
    },
    {
        "d": 258,
        "m": 5,
        "ref": "Ed 7-8",
        "foco": "O sacerdote Esdras sobe a Jerusalém dedicado a estudar e ensinar a Lei",
        "min": 14,
        "versos": 64
    },
    {
        "d": 259,
        "m": 5,
        "ref": "Ed 9-10",
        "foco": "A oração de confissão de Esdras e a restauração da santidade do povo",
        "min": 14,
        "versos": 59
    },
    {
        "d": 260,
        "m": 5,
        "ref": "Ne 1-3",
        "foco": "Neemias chora pelas ruínas dos muros de Jerusalém e inicia a reconstrução",
        "min": 14,
        "versos": 65
    },
    {
        "d": 261,
        "m": 5,
        "ref": "Ne 4-6",
        "foco": "A espada numa mão e a colher na outra: muros erguidos em 52 dias",
        "min": 15,
        "versos": 68
    },
    {
        "d": 262,
        "m": 5,
        "ref": "Ne 7-9",
        "foco": "Esdras lê as Escrituras perante o povo e A alegria do Senhor é a vossa força",
        "min": 16,
        "versos": 119
    },
    {
        "d": 263,
        "m": 5,
        "ref": "Ne 10-11",
        "foco": "O pacto solene de fidelidade e o repovoamento corajoso de Jerusalém",
        "min": 14,
        "versos": 75
    },
    {
        "d": 264,
        "m": 5,
        "ref": "Ne 12-13",
        "foco": "A dedicação jubilosa dos muros e as últimas reformas de Neemias",
        "min": 15,
        "versos": 78
    },
    {
        "d": 265,
        "m": 5,
        "ref": "Malaquias 1-4",
        "foco": "O amor de Deus, a fidelidade nas ofertas e o Sol da Justiça com cura",
        "min": 14,
        "versos": 55
    },
    {
        "d": 266,
        "m": 5,
        "ref": "Sl 120; Sl 121; Sl 122",
        "foco": "Salmos de Romagem: Elevo os olhos para os montes e Alegrei-me quando me disseram",
        "min": 12,
        "versos": 24
    },
    {
        "d": 267,
        "m": 5,
        "ref": "Sl 123; Sl 124; Sl 125",
        "foco": "Os que confiam no Senhor são como o monte de Sião, que não se abala",
        "min": 12,
        "versos": 17
    },
    {
        "d": 268,
        "m": 5,
        "ref": "Sl 127; Sl 128; Sl 129",
        "foco": "Se o Senhor não edificar a casa, em vão trabalham os que a constroem",
        "min": 12,
        "versos": 19
    },
    {
        "d": 269,
        "m": 5,
        "ref": "Sl 130; Sl 131; Sl 132",
        "foco": "Das profundezas clamo a ti, Senhor e a aliança com a arca da Sua habitação",
        "min": 13,
        "versos": 29
    },
    {
        "d": 270,
        "m": 5,
        "ref": "Sl 133; Sl 134; Sl 135",
        "foco": "Quão bom e suave é que os irmãos vivam em união e o louvor no Santuário",
        "min": 12,
        "versos": 27
    },
    {
        "d": 271,
        "m": 5,
        "ref": "Sl 1-5",
        "foco": "Meditação na Lei do Senhor e a proteção do justo na oração matutina",
        "min": 13,
        "versos": 41
    },
    {
        "d": 272,
        "m": 5,
        "ref": "Sl 6-10",
        "foco": "O clamor na angústia e Quão admirável é o teu nome em toda a terra!",
        "min": 14,
        "versos": 58
    },
    {
        "d": 273,
        "m": 5,
        "ref": "Sl 11-15",
        "foco": "No Senhor me refugio e Quem habitará no teu santo tabernáculo?",
        "min": 12,
        "versos": 32
    },
    {
        "d": 274,
        "m": 5,
        "ref": "Sl 16-18",
        "foco": "O Senhor é a minha herança e o Deus que me reveste de força",
        "min": 14,
        "versos": 75
    },
    {
        "d": 275,
        "m": 5,
        "ref": "Sl 19-21",
        "foco": "A lei do Senhor é perfeita e refrigera a alma; cântico de vitória do rei",
        "min": 13,
        "versos": 36
    },
    {
        "d": 276,
        "m": 5,
        "ref": "Sl 22-24",
        "foco": "Deus meu, por que me desamparaste? e Do Senhor é a terra e a sua plenitude",
        "min": 14,
        "versos": 48
    },
    {
        "d": 277,
        "m": 5,
        "ref": "Sl 25-27",
        "foco": "A ti, Senhor, levanto a minha alma e O Senhor é a fortaleza da minha vida",
        "min": 13,
        "versos": 48
    },
    {
        "d": 278,
        "m": 5,
        "ref": "Sl 28-30",
        "foco": "Tributai ao Senhor a glória devida ao seu nome; o choro dura uma noite",
        "min": 13,
        "versos": 33
    },
    {
        "d": 279,
        "m": 5,
        "ref": "Sl 31-33",
        "foco": "Em tuas mãos entrego o meu espírito e A palavra do Senhor é reta",
        "min": 14,
        "versos": 53
    },
    {
        "d": 280,
        "m": 5,
        "ref": "Sl 34-36",
        "foco": "Provai e vede que o Senhor é bom e A tua benignidade chega até aos céus",
        "min": 14,
        "versos": 61
    },
    {
        "d": 281,
        "m": 5,
        "ref": "Sl 37-39",
        "foco": "Descansa no Senhor e espera nele; faze-me conhecer o meu fim",
        "min": 14,
        "versos": 73
    },
    {
        "d": 282,
        "m": 5,
        "ref": "Sl 40-42",
        "foco": "Esperei com paciência pelo Senhor e Por que estás abatida, ó minha alma?",
        "min": 14,
        "versos": 41
    },
    {
        "d": 283,
        "m": 5,
        "ref": "Sl 43-45",
        "foco": "Envia a tua luz e a tua verdade e O meu coração ferve com palavras boas",
        "min": 13,
        "versos": 45
    },
    {
        "d": 284,
        "m": 5,
        "ref": "Sl 46-48",
        "foco": "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia",
        "min": 13,
        "versos": 36
    },
    {
        "d": 285,
        "m": 5,
        "ref": "Sl 49-51",
        "foco": "A redenção da alma e Cria em mim, ó Deus, um coração puro",
        "min": 14,
        "versos": 62
    },
    {
        "d": 286,
        "m": 6,
        "ref": "Jo 1:1-18; Lc 1",
        "foco": "O Verbo se fez carne e o anúncio a Zacarias e à virgem Maria",
        "min": 15,
        "versos": 98
    },
    {
        "d": 287,
        "m": 6,
        "ref": "Mt 1; Lc 2",
        "foco": "A genealogia de Jesus, seu nascimento em Belém e os pastores no campo",
        "min": 14,
        "versos": 77
    },
    {
        "d": 288,
        "m": 6,
        "ref": "Mt 2; Lc 2:21-52",
        "foco": "A visita dos magos, a fuga para o Egito e Jesus aos 12 anos no Templo",
        "min": 14,
        "versos": 55
    },
    {
        "d": 289,
        "m": 6,
        "ref": "Mt 3; Mc 1; Lc 3",
        "foco": "O ministério de João Batista e o Batismo de Jesus no rio Jordão",
        "min": 15,
        "versos": 100
    },
    {
        "d": 290,
        "m": 6,
        "ref": "Mt 4; Lc 4; Jo 1:19-51",
        "foco": "A tentação no deserto e os primeiros discípulos seguem o Mestre",
        "min": 16,
        "versos": 104
    },
    {
        "d": 291,
        "m": 6,
        "ref": "Jo 2-4",
        "foco": "As bodas de Caná, a conversa com Nicodemos e a mulher samaritana",
        "min": 16,
        "versos": 121
    },
    {
        "d": 292,
        "m": 6,
        "ref": "Mc 1-2; Lc 5",
        "foco": "Curas na Galileia e o paralítico descido pelo telhado perdoado",
        "min": 15,
        "versos": 99
    },
    {
        "d": 293,
        "m": 6,
        "ref": "Jo 5",
        "foco": "A cura no tanque de Betesda no sábado e a autoridade divina do Filho",
        "min": 12,
        "versos": 47
    },
    {
        "d": 294,
        "m": 6,
        "ref": "Mt 12:1-21; Mc 3; Lc 6",
        "foco": "O Senhor do sábado e a escolha solene dos doze apóstolos",
        "min": 15,
        "versos": 104
    },
    {
        "d": 295,
        "m": 6,
        "ref": "Mt 5-7",
        "foco": "O Sermão da Montanha: Bem-aventuranças, sal, luz, o Pai Nosso e a rocha",
        "min": 16,
        "versos": 111
    },
    {
        "d": 296,
        "m": 6,
        "ref": "Mt 8; Lc 7",
        "foco": "A fé exemplar do centurião romano e a ressurreição do filho da viúva de Naim",
        "min": 15,
        "versos": 84
    },
    {
        "d": 297,
        "m": 6,
        "ref": "Mt 11; Lc 8",
        "foco": "Vinde a mim os cansados e oprimidos e Jesus acalma a grande tempestade",
        "min": 16,
        "versos": 86
    },
    {
        "d": 298,
        "m": 6,
        "ref": "Mt 9; Mc 4-5",
        "foco": "O endemoninhado gadareno, a filha de Jairo e a mulher que tocou suas vestes",
        "min": 16,
        "versos": 122
    },
    {
        "d": 299,
        "m": 6,
        "ref": "Mt 10; Mt 14; Mc 6",
        "foco": "O envio dos doze, o martírio de João Batista e a multiplicação para 5 mil",
        "min": 16,
        "versos": 136
    },
    {
        "d": 300,
        "m": 6,
        "ref": "Jo 6",
        "foco": "Jesus anda sobre as águas e o sublime discurso: Eu sou o Pão da Vida",
        "min": 15,
        "versos": 71
    },
    {
        "d": 301,
        "m": 6,
        "ref": "Mt 15; Mc 7",
        "foco": "A tradição dos homens confrontada e a grande fé da mulher siro-fenícia",
        "min": 14,
        "versos": 76
    },
    {
        "d": 302,
        "m": 6,
        "ref": "Mt 16; Mc 8; Lc 9:18-27",
        "foco": "A confissão de Pedro em Cesareia: Tu és o Cristo, o Filho do Deus vivo",
        "min": 15,
        "versos": 74
    },
    {
        "d": 303,
        "m": 6,
        "ref": "Mt 17; Mc 9; Lc 9:28-62",
        "foco": "A Transfiguração no monte santo e a cura do jovem lunático",
        "min": 16,
        "versos": 112
    },
    {
        "d": 304,
        "m": 6,
        "ref": "Jo 7-8",
        "foco": "Jesus na Festa dos Tabernáculos e a mulher perdoada: Eu sou a Luz do mundo",
        "min": 16,
        "versos": 112
    },
    {
        "d": 305,
        "m": 6,
        "ref": "Jo 9-10",
        "foco": "A cura do cego de nascença e Eu sou o Bom Pastor que dá a vida pelas ovelhas",
        "min": 15,
        "versos": 83
    },
    {
        "d": 306,
        "m": 6,
        "ref": "Lc 10-11",
        "foco": "A parábola do Bom Samaritano, Marta e Maria e ensinos sobre a oração",
        "min": 15,
        "versos": 96
    },
    {
        "d": 307,
        "m": 6,
        "ref": "Lc 12-13",
        "foco": "Alerta contra a ganância do rico insensato e a figueira estéril",
        "min": 15,
        "versos": 94
    },
    {
        "d": 308,
        "m": 6,
        "ref": "Lc 14-16",
        "foco": "O grande banquete, a ovelha perdida, o filho pródigo e o rico e Lázaro",
        "min": 16,
        "versos": 98
    },
    {
        "d": 309,
        "m": 6,
        "ref": "Lc 17; Jo 11",
        "foco": "A cura dos dez leprosos e a gloriosa ressurreição de Lázaro em Betânia",
        "min": 15,
        "versos": 94
    },
    {
        "d": 310,
        "m": 6,
        "ref": "Mt 19; Mc 10; Lc 18",
        "foco": "O jovem rico, o clamor do cego Bartimeu e a salvação na casa de Zaqueu",
        "min": 16,
        "versos": 125
    },
    {
        "d": 311,
        "m": 6,
        "ref": "Mt 20-21; Mc 11",
        "foco": "Os trabalhadores da vinha e a triunfal Entrada de Jesus em Jerusalém",
        "min": 16,
        "versos": 114
    },
    {
        "d": 312,
        "m": 6,
        "ref": "Lc 19-20; Jo 12",
        "foco": "Jesus chora sobre a cidade, a purificação do Templo e os grãos de trigo",
        "min": 15,
        "versos": 95
    },
    {
        "d": 313,
        "m": 6,
        "ref": "Mt 22-23; Mc 12",
        "foco": "O maior de todos os mandamentos e os alertas contra a hipocrisia religiosa",
        "min": 16,
        "versos": 110
    },
    {
        "d": 314,
        "m": 6,
        "ref": "Mt 24; Mc 13; Lc 21",
        "foco": "O Sermão Profético do Monte das Oliveiras: sinais dos tempos e a vinda",
        "min": 16,
        "versos": 126
    },
    {
        "d": 315,
        "m": 6,
        "ref": "Mt 25",
        "foco": "A parábola das dez virgens, a prestação de contas dos talentos e o Juízo",
        "min": 13,
        "versos": 46
    },
    {
        "d": 316,
        "m": 6,
        "ref": "Mt 26:1-35; Mc 14:1-31; Jo 13",
        "foco": "A unção com nardo puro em Betânia, o lava-pés e a instituição da Ceia",
        "min": 16,
        "versos": 104
    },
    {
        "d": 317,
        "m": 6,
        "ref": "Jo 14-17",
        "foco": "O Consolador prometido, a Videira Verdadeira e a Oração Sacerdotal",
        "min": 16,
        "versos": 108
    },
    {
        "d": 318,
        "m": 6,
        "ref": "Mt 26:36-75; Mc 14:32-72; Lc 22",
        "foco": "A agonia de oração no Getsêmani, a prisão e a negação de Pedro",
        "min": 16,
        "versos": 120
    },
    {
        "d": 319,
        "m": 6,
        "ref": "Mt 27:1-31; Jo 18",
        "foco": "Jesus diante do Sinédrio, Pilatos e Herodes: O meu Reino não é deste mundo",
        "min": 15,
        "versos": 71
    },
    {
        "d": 320,
        "m": 6,
        "ref": "Mt 27:32-66; Mc 15; Lc 23; Jo 19",
        "foco": "A Crucificação no Gólgota: Está Consumado, a morte e o sepultamento",
        "min": 17,
        "versos": 156
    },
    {
        "d": 321,
        "m": 6,
        "ref": "Mt 28; Mc 16",
        "foco": "O túmulo vazio: Ele não está aqui, porque já ressuscitou!",
        "min": 13,
        "versos": 40
    },
    {
        "d": 322,
        "m": 6,
        "ref": "Lc 24; Jo 20",
        "foco": "A aparição aos discípulos na estrada de Emaús e a paz concedida a Tomé",
        "min": 15,
        "versos": 84
    },
    {
        "d": 323,
        "m": 6,
        "ref": "Jo 21; At 1",
        "foco": "A restauração de Pedro junto ao mar e a gloriosa Ascensão aos céus",
        "min": 14,
        "versos": 51
    },
    {
        "d": 324,
        "m": 6,
        "ref": "Mt 13; Mc 4; Lc 8",
        "foco": "As parábolas do Reino dos Céus: o semeador, o joio e a semente de mostarda",
        "min": 16,
        "versos": 126
    },
    {
        "d": 325,
        "m": 6,
        "ref": "Mt 18; Mc 9; Lc 15",
        "foco": "Quem é o maior no Reino dos Céus, o perdão setenta vezes sete e a graça",
        "min": 15,
        "versos": 97
    },
    {
        "d": 326,
        "m": 7,
        "ref": "At 2-4",
        "foco": "O derramamento do Espírito no Pentecostes e a união da igreja primitiva",
        "min": 15,
        "versos": 111
    },
    {
        "d": 327,
        "m": 7,
        "ref": "At 5-7",
        "foco": "Sinais, perseguições e o testemunho e martírio inspirador de Estêvão",
        "min": 16,
        "versos": 143
    },
    {
        "d": 328,
        "m": 7,
        "ref": "At 8-9",
        "foco": "Filipe em Samaria, o eunuco etíope e a conversão de Saulo em Damasco",
        "min": 15,
        "versos": 83
    },
    {
        "d": 329,
        "m": 7,
        "ref": "At 10-12",
        "foco": "A visão de Pedro em Jope, a casa de Cornélio e a libertação da prisão",
        "min": 15,
        "versos": 97
    },
    {
        "d": 330,
        "m": 7,
        "ref": "Tg 1-5",
        "foco": "A fé operante pelas obras, o controle da língua e a oração da fé",
        "min": 15,
        "versos": 108
    },
    {
        "d": 331,
        "m": 7,
        "ref": "At 13-14",
        "foco": "A primeira viagem missionária de Paulo e Barnabé pelas cidades da Galácia",
        "min": 15,
        "versos": 80
    },
    {
        "d": 332,
        "m": 7,
        "ref": "At 15; Gl 1-3",
        "foco": "O Concílio de Jerusalém e a justificação pela fé e graça em Cristo",
        "min": 15,
        "versos": 85
    },
    {
        "d": 333,
        "m": 7,
        "ref": "Gl 4-6",
        "foco": "Filhos e herdeiros de Deus, a verdadeira liberdade e o Fruto do Espírito",
        "min": 14,
        "versos": 64
    },
    {
        "d": 334,
        "m": 7,
        "ref": "At 16-17",
        "foco": "O carcereiro de Filipos crê, a igreja em Tessalônica e o Areópago de Atenas",
        "min": 15,
        "versos": 74
    },
    {
        "d": 335,
        "m": 7,
        "ref": "At 18; 1Ts 1-5",
        "foco": "Paulo em Corinto e a esperança consoladora sobre a volta do Senhor",
        "min": 16,
        "versos": 117
    },
    {
        "d": 336,
        "m": 7,
        "ref": "2Ts 1-3; At 19",
        "foco": "Firmeza contra o engano, oração e o grande avivamento em Éfeso",
        "min": 15,
        "versos": 88
    },
    {
        "d": 337,
        "m": 7,
        "ref": "1Co 1-4",
        "foco": "A mensagem da cruz: loucura para o mundo, mas sabedoria e poder de Deus",
        "min": 14,
        "versos": 81
    },
    {
        "d": 338,
        "m": 7,
        "ref": "1Co 5-8",
        "foco": "O corpo como templo sagrado do Espírito Santo e a liberdade com amor",
        "min": 14,
        "versos": 66
    },
    {
        "d": 339,
        "m": 7,
        "ref": "1Co 9-11",
        "foco": "A corrida pelo prêmio da coroa eterna e a reverência na Ceia do Senhor",
        "min": 15,
        "versos": 94
    },
    {
        "d": 340,
        "m": 7,
        "ref": "1Co 12-14",
        "foco": "A diversidade dos dons espirituais no Corpo e o sublime hino ao Amor",
        "min": 15,
        "versos": 92
    },
    {
        "d": 341,
        "m": 7,
        "ref": "1Co 15-16",
        "foco": "A triunfante vitória da Ressurreição: Onde está, ó morte, a tua vitória?",
        "min": 15,
        "versos": 82
    },
    {
        "d": 342,
        "m": 7,
        "ref": "2Co 1-4",
        "foco": "O Deus de toda a consolação e temos este tesouro em vasos de barro",
        "min": 14,
        "versos": 77
    },
    {
        "d": 343,
        "m": 7,
        "ref": "2Co 5-9",
        "foco": "Se alguém está em Cristo é nova criatura e Deus ama ao que dá com alegria",
        "min": 15,
        "versos": 86
    },
    {
        "d": 344,
        "m": 7,
        "ref": "2Co 10-13",
        "foco": "As armas espirituais da nossa milícia e A minha graça te basta na fraqueza",
        "min": 14,
        "versos": 67
    },
    {
        "d": 345,
        "m": 7,
        "ref": "At 20; Rm 1-3",
        "foco": "Despedida em Mileto e a justiça de Deus revelada pela fé a todos os povos",
        "min": 15,
        "versos": 111
    },
    {
        "d": 346,
        "m": 7,
        "ref": "Rm 4-7",
        "foco": "Justificados pela fé temos paz com Deus e a libertação da condenação do pecado",
        "min": 15,
        "versos": 94
    },
    {
        "d": 347,
        "m": 7,
        "ref": "Rm 8-10",
        "foco": "Nenhuma condenação há para os que estão em Cristo e Mais que vencedores",
        "min": 15,
        "versos": 93
    },
    {
        "d": 348,
        "m": 7,
        "ref": "Rm 11-13",
        "foco": "A profundidade das riquezas de Deus e o corpo como sacrifício vivo e santo",
        "min": 14,
        "versos": 63
    },
    {
        "d": 349,
        "m": 7,
        "ref": "Rm 14-16",
        "foco": "Acolhei o fraco na fé, o Deus da esperança vos encha e saudações fraternas",
        "min": 14,
        "versos": 73
    },
    {
        "d": 350,
        "m": 7,
        "ref": "At 21-23",
        "foco": "A prisão de Paulo no Templo e seu firme testemunho diante do Sinédrio",
        "min": 15,
        "versos": 105
    },
    {
        "d": 351,
        "m": 7,
        "ref": "At 24-26",
        "foco": "A defesa de Paulo perante o governador Félix, Festo e o rei Agripa",
        "min": 14,
        "versos": 81
    },
    {
        "d": 352,
        "m": 7,
        "ref": "At 27-28",
        "foco": "A tempestade marítima, o naufrágio em Malta e a pregação do Reino em Roma",
        "min": 15,
        "versos": 75
    },
    {
        "d": 353,
        "m": 7,
        "ref": "Ef 1-3",
        "foco": "As bênçãos espirituais nas regiões celestiais e o mistério de Cristo na Igreja",
        "min": 14,
        "versos": 66
    },
    {
        "d": 354,
        "m": 7,
        "ref": "Ef 4-6",
        "foco": "A unidade do Espírito, a nova vida em família e a Armadura completa de Deus",
        "min": 15,
        "versos": 83
    },
    {
        "d": 355,
        "m": 7,
        "ref": "Fp 1-4",
        "foco": "Alegrai-vos sempre no Senhor; a mente humilde de Cristo e Tudo posso Nele",
        "min": 14,
        "versos": 104
    },
    {
        "d": 356,
        "m": 7,
        "ref": "Cl 1-4; Fm",
        "foco": "A supremacia absoluta de Cristo na Criação e a reconciliação com Onésimo",
        "min": 15,
        "versos": 120
    },
    {
        "d": 357,
        "m": 7,
        "ref": "Hb 1-4",
        "foco": "Cristo superior aos anjos e o repouso do sábado prometido ao povo fiel",
        "min": 14,
        "versos": 66
    },
    {
        "d": 358,
        "m": 7,
        "ref": "Hb 5-8",
        "foco": "Jesus, o Sumo Sacerdote eterno segundo a ordem de Melquisedeque",
        "min": 14,
        "versos": 70
    },
    {
        "d": 359,
        "m": 7,
        "ref": "Hb 9-10",
        "foco": "A redenção perfeita pelo sangue de Cristo no Santo dos Santos celestial",
        "min": 15,
        "versos": 67
    },
    {
        "d": 360,
        "m": 7,
        "ref": "Hb 11-13",
        "foco": "A galeria sublime dos heróis da fé e corramos olhando firmemente para Jesus",
        "min": 16,
        "versos": 94
    },
    {
        "d": 361,
        "m": 7,
        "ref": "1Pe 1-5; 2Pe 1-3; Jd 1",
        "foco": "A viva esperança da salvação, o sacerdócio real, o Dia do Senhor e a vitória sobre os falsos mestres",
        "min": 15,
        "versos": 191
    },
    {
        "d": 362,
        "m": 7,
        "ref": "1Tm 1-6; 2Tm 1-4; Tt 1-3; Fm 1",
        "foco": "As cartas pastorais de Paulo: a sã doutrina, a liderança na Igreja e 'combati o bom combate, guardei a fé'",
        "min": 16,
        "versos": 224
    },
    {
        "d": 363,
        "m": 7,
        "ref": "1Jo 1-5; 2Jo 1; 3Jo 1; Ap 1-5",
        "foco": "Deus é Luz e Amor; a revelação de Jesus Cristo, as cartas às 7 Igrejas e o Cordeiro no Trono",
        "min": 15,
        "versos": 204
    },
    {
        "d": 364,
        "m": 7,
        "ref": "Ap 6-14",
        "foco": "A abertura dos selos, as trombetas de juízo, o livramento dos remidos e o Cordeiro sobre o Monte Sião",
        "min": 15,
        "versos": 160
    },
    {
        "d": 365,
        "m": 7,
        "ref": "Ap 15-22",
        "foco": "As taças da ira, a vitória do Rei dos reis, o Milênio e a Glória Eterna dos Novos Céus e Nova Terra: Maranata!",
        "min": 15,
        "versos": 149
    }
];

// Helpers e Motor de Negócio do Plano Cronológico
class PlanoCronologicoEngine {
    static getConfigs() {
        const now = new Date();
        const anoAtual = now.getFullYear();
        const dataPadrao = `${anoAtual}-01-01`;
        return {
            startDate: localStorage.getItem('plano_cronologico_start_date') || dataPadrao,
            daysPerWeek: parseInt(localStorage.getItem('plano_cronologico_days_per_week') || '7', 10),
            targetDays: 365,
            autoCatchup: localStorage.getItem('plano_cronologico_auto_catchup') !== 'false'
        };
    }

    static saveConfigs(cfg) {
        if (cfg.startDate) localStorage.setItem('plano_cronologico_start_date', cfg.startDate);
        if (cfg.daysPerWeek) localStorage.setItem('plano_cronologico_days_per_week', cfg.daysPerWeek.toString());
        if (cfg.autoCatchup !== undefined) localStorage.setItem('plano_cronologico_auto_catchup', cfg.autoCatchup ? 'true' : 'false');
    }

    static isBlocoLido(blocoDia) {
        const val = localStorage.getItem(`plano_PlanoCronologico_bloco_${blocoDia}`);
        return val === 'true';
    }

    static setBlocoLido(blocoDia, lido) {
        localStorage.setItem(`plano_PlanoCronologico_bloco_${blocoDia}`, lido ? 'true' : 'false');
    }

    static getModulo(moduloId) {
        return MODULOS_CRONOLOGICOS.find(m => m.id === moduloId) || MODULOS_CRONOLOGICOS[0];
    }

    static getModuloPorBloco(blocoDia) {
        const bloco = BLOCOS_CRONOLOGICOS[blocoDia - 1];
        if (!bloco) return MODULOS_CRONOLOGICOS[0];
        return this.getModulo(bloco.m);
    }

    /**
     * Calcula a agenda completa de datas dos 365 blocos com base na data de início e dias por semana.
     * Suporta 7 dias (todos os dias), 6 dias (segunda a sábado) ou 5 dias (segunda a sexta).
     */
    static calcularAgenda() {
        const cfg = this.getConfigs();
        const [startY, startM, startD] = cfg.startDate.split('-').map(Number);
        let curDate = new Date(startY, startM - 1, startD, 12, 0, 0);

        const agenda = [];
        for (let i = 0; i < 365; i++) {
            // Avança até encontrar um dia ativo na máscara semanal
            while (true) {
                const dayOfWeek = curDate.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
                if (cfg.daysPerWeek === 7) {
                    break;
                } else if (cfg.daysPerWeek === 6) {
                    // Descanso aos domingos (dayOfWeek === 0)
                    if (dayOfWeek !== 0) break;
                } else if (cfg.daysPerWeek === 5) {
                    // Descanso sábados e domingos
                    if (dayOfWeek !== 0 && dayOfWeek !== 6) break;
                }
                curDate.setDate(curDate.getDate() + 1);
            }

            const bloco = BLOCOS_CRONOLOGICOS[i];
            const dataAgendada = new Date(curDate);
            agenda.push({
                blocoDia: i + 1,
                data: dataAgendada,
                dataFmt: `${String(dataAgendada.getDate()).padStart(2, '0')}/${String(dataAgendada.getMonth() + 1).padStart(2, '0')}`,
                dataIso: dataAgendada.toISOString().split('T')[0],
                diaSemanaFmt: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][dataAgendada.getDay()],
                ...bloco
            });

            curDate.setDate(curDate.getDate() + 1);
        }
        return agenda;
    }

    /**
     * Calcula as métricas panorâmicas e aderência temporal
     */
    static calcularMetricas() {
        const agenda = this.calcularAgenda();
        const hojeZero = new Date();
        hojeZero.setHours(23, 59, 59, 999);

        let totalLidos = 0;
        let lidosAteHoje = 0;
        let programadosAteHoje = 0;
        let primeiroBlocoNaoLido = null;
        let blocoDeHoje = null;

        // Métricas por módulo
        const progressoModulos = MODULOS_CRONOLOGICOS.map(m => ({
            ...m,
            totalBlocos: m.diaFim - m.diaInicio + 1,
            blocosLidos: 0,
            percentual: 0
        }));

        agenda.forEach((item, idx) => {
            const lido = this.isBlocoLido(item.blocoDia);
            const modInfo = progressoModulos.find(m => m.id === item.m);

            if (lido) {
                totalLidos++;
                if (modInfo) modInfo.blocosLidos++;
            } else if (primeiroBlocoNaoLido === null) {
                primeiroBlocoNaoLido = item;
            }

            const itemDateZero = new Date(item.data);
            itemDateZero.setHours(0, 0, 0, 0);

            const hojeComeco = new Date();
            hojeComeco.setHours(0, 0, 0, 0);

            if (itemDateZero.getTime() === hojeComeco.getTime()) {
                blocoDeHoje = item;
            }

            if (item.data <= hojeZero) {
                programadosAteHoje++;
                if (lido) lidosAteHoje++;
            }
        });

        progressoModulos.forEach(m => {
            m.percentual = Math.round((m.blocosLidos / m.totalBlocos) * 100);
        });

        // Índice de Aderência Temporal (IA)
        const ia = programadosAteHoje > 0 
            ? (lidosAteHoje / programadosAteHoje)
            : 1.0;

        const percentualGlobal = ((totalLidos / 365) * 100).toFixed(1).replace('.', ',');
        const atraso = Math.max(0, programadosAteHoje - lidosAteHoje);
        const dataFimProjetada = agenda[agenda.length - 1].data;

        // Módulo ativo atual (primeiro com blocos incompletos ou o último se tudo concluído)
        const moduloAtivo = progressoModulos.find(m => m.percentual < 100) || progressoModulos[progressoModulos.length - 1];

        return {
            agenda,
            totalLidos,
            totalBlocos: 365,
            percentualGlobal,
            programadosAteHoje,
            lidosAteHoje,
            atraso,
            ia: ia.toFixed(2),
            iaValor: ia,
            emDia: atraso === 0,
            blocoDeHoje: blocoDeHoje || primeiroBlocoNaoLido || agenda[0],
            proximoPendente: primeiroBlocoNaoLido,
            moduloAtivo,
            progressoModulos,
            dataFimProjetadaFmt: `${String(dataFimProjetada.getDate()).padStart(2, '0')}/${String(dataFimProjetada.getMonth() + 1).padStart(2, '0')}/${dataFimProjetada.getFullYear()}`
        };
    }

    /**
     * Motor de Recálculo suave (Catch-up):
     * Redistribui os blocos pendentes a partir da data de hoje
     */
    static executarCatchUp() {
        const metricas = this.calcularMetricas();
        if (metricas.atraso === 0) {
            return { sucesso: false, msg: "Seu plano já está em dia! Não há atrasos para redistribuir." };
        }

        const hojeIso = new Date().toISOString().split('T')[0];
        // Encontra o primeiro bloco não lido
        let primeiroNaoLido = null;
        for (let i = 1; i <= 365; i++) {
            if (!this.isBlocoLido(i)) {
                primeiroNaoLido = i;
                break;
            }
        }

        if (!primeiroNaoLido) {
            return { sucesso: false, msg: "Todas as leituras já foram concluídas!" };
        }

        // Atualiza a data de início da projeção para que o bloco pendente seja reagendado para hoje
        this.saveConfigs({ startDate: hojeIso });

        return {
            sucesso: true,
            msg: `Cronograma recalculado com sucesso! Os ${365 - metricas.totalLidos} blocos restantes foram reorganizados a partir de hoje.`
        };
    }

    /**
     * Extrai os capítulos de uma referência bíblica para o leitor
     */
    static extrairCapitulosDoBloco(blocoDia) {
        const bloco = BLOCOS_CRONOLOGICOS[blocoDia - 1];
        if (!bloco) return [{ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' }];

        const abrevMap = {
            'gn':'gn','genesis':'gn','ex':'ex','exodo':'ex','lv':'lv','levitico':'lv','nm':'nm','numeros':'nm',
            'dt':'dt','deuteronomio':'dt','js':'js','josue':'js','jz':'jz','juizes':'jz','rt':'rt','rute':'rt',
            '1sm':'1sm','2sm':'2sm','1rs':'1rs','2rs':'2rs','1cr':'1cr','2cr':'2cr',
            'ed':'ed','esdras':'ed','ne':'ne','neemias':'ne','et':'et','ester':'et','job':'job','jó':'job','jo':'joao','joao':'joao',
            'sl':'sl','salmo':'sl','salmos':'sl','pv':'pv','proverbios':'pv','ec':'ec','eclesiastes':'ec','ct':'ct','cantares':'ct',
            'is':'is','isaias':'is','jr':'jr','jeremias':'jr','lm':'lm','lamentacoes':'lm','ez':'ez','ezequiel':'ez',
            'dn':'dn','daniel':'dn','os':'os','oseias':'os','jl':'jl','joel':'jl','am':'am','amos':'am',
            'ob':'ob','obadias':'ob','jn':'jn','jonas':'jn','mq':'mq','miqueias':'mq','na':'na','naum':'na',
            'hc':'hc','habacuque':'hc','sf':'sf','sofonias':'sf','ag':'ag','ageu':'ag','zc':'zc','zacarias':'zc','ml':'ml','malaquias':'ml',
            'mt':'mt','mateus':'mt','mc':'mc','marcos':'mc','lc':'lc','lucas':'lc','at':'atos','atos':'atos',
            'rm':'rm','romanos':'rm','1co':'1co','2co':'2co','gl':'gl','galatas':'gl','ef':'ef','efesios':'ef',
            'fp':'fp','filipenses':'fp','cl':'cl','colossenses':'cl','1ts':'1ts','2ts':'2ts','1tm':'1tm','2tm':'2tm',
            'tt':'tt','tito':'tt','fm':'fm','filemon':'fm','hb':'hb','hebreus':'hb','tg':'tg','tiago':'tg',
            '1pe':'1pe','2pe':'2pe','1jo':'1jo','2jo':'2jo','3jo':'3jo','jd':'jd','judas':'jd','ap':'ap','apocalipse':'ap'
        };

        const partes = bloco.ref.split(';').map(p => p.trim());
        const caps = [];

        partes.forEach(parte => {
            // Suporta "Gn 1-3", "1Sm 19-20", "Sl 59", "Jo 1:1-18", "Sl 119:1-88", "1Rs 1"
            const match = parte.match(/^([1-3]?[A-Za-záàâãéêíóôõúçJó]+)\s*(\d+)(?::\d+(?:-\d+)?)?(?:-(\d+))?/i);
            if (match) {
                let rawLivro = match[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                let startCap = parseInt(match[2], 10);
                let endCap = match[3] ? parseInt(match[3], 10) : startCap;
                let abrev = abrevMap[rawLivro] || rawLivro;

                // Diferenciação se for Jó vs João
                if (rawLivro === 'jo' && bloco.m === 1) {
                    abrev = 'job';
                }

                for (let c = startCap; c <= endCap; c++) {
                    let gIdx = 1;
                    if (typeof window !== 'undefined' && window.planoTracker && window.planoTracker.getG) {
                        gIdx = window.planoTracker.getG(abrev, c);
                    }
                    let nLivro = abrev;
                    if (typeof window !== 'undefined' && window.nomesLivros && window.nomesLivros[abrev]) {
                        nLivro = window.nomesLivros[abrev];
                    }

                    caps.push({
                        abrev: abrev,
                        cap: c,
                        g: gIdx,
                        nomeLivro: nLivro
                    });
                }
            }
        });

        if (caps.length === 0) {
            caps.push({ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' });
        }
        return caps;
    }
}

// Exporta globalmente no navegador
if (typeof window !== 'undefined') {
    window.MODULOS_CRONOLOGICOS = MODULOS_CRONOLOGICOS;
    window.BLOCOS_CRONOLOGICOS = BLOCOS_CRONOLOGICOS;
    window.PlanoCronologicoEngine = PlanoCronologicoEngine;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MODULOS_CRONOLOGICOS, BLOCOS_CRONOLOGICOS, PlanoCronologicoEngine };
}
