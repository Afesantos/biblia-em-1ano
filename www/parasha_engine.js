/**
 * MOTOR DO PLANO DE LEITURA BÍBLICA: PLANO PARASHÁ (TORÁ / PENTATEUCO)
 * 54 Porções Semanais (Parashat Hashavua) distribuídas pelos 5 Livros da Torá:
 * Bereshit (Gênesis), Shemot (Êxodo), Vayikra (Levítico), Bemidbar (Números) e Devarim (Deuteronômio).
 * Alinhado ao Calendário Judaico (Ciclo Anual de Simchat Torá com 7 Aliyot Semanais).
 * @ 2026 - Bíblia em 1 Ano
 */

const LIVROS_TORA_META = {
    'BERESHIT': {
        id: 'BERESHIT',
        nome: 'Gênesis',
        nomeHebraico: 'בְּרֵאשִׁית',
        hebraico: 'בְּרֵאשִׁית',
        abrev: 'gn',
        caps: 50,
        parashiotCount: 12,
        icone: '🌱',
        cor: '#059669',
        corBg: 'rgba(5, 150, 105, 0.12)',
        subtitulo: 'Origens e Aliança Patriarcal',
        significado: 'No princípio',
        tema: 'A Criação do mundo, Adão e Eva, a Arca de Noé, Abraão, Isaque, Jacó e José no Egito.',
        descricao: 'A Criação do mundo, Adão e Eva, a Arca de Noé, Abraão, Isaque, Jacó e José no Egito.'
    },
    'SHEMOT': {
        id: 'SHEMOT',
        nome: 'Êxodo',
        nomeHebraico: 'שְׁמוֹת',
        hebraico: 'שְׁמוֹת',
        abrev: 'ex',
        caps: 40,
        parashiotCount: 11,
        icone: '🔥',
        cor: '#dc2626',
        corBg: 'rgba(220, 38, 38, 0.12)',
        subtitulo: 'Redenção e Aliança no Sinai',
        significado: 'Nomes',
        tema: 'A libertação da escravidão no Egito, as 10 Pragas, a Páscoa, a Sarça Ardente e o Tabernáculo.',
        descricao: 'A libertação da escravidão no Egito, as 10 Pragas, a Páscoa, a Sarça Ardente e o Tabernáculo.'
    },
    'VAYIKRA': {
        id: 'VAYIKRA',
        nome: 'Levítico',
        nomeHebraico: 'וַיִּקְרָא',
        hebraico: 'וַיִּקְרָא',
        abrev: 'lv',
        caps: 27,
        parashiotCount: 10,
        icone: '🕯️',
        cor: '#7c3aed',
        corBg: 'rgba(124, 58, 237, 0.12)',
        subtitulo: 'Santidade, Sacrifícios e Festas',
        significado: 'E Ele chamou',
        tema: 'As leis de santidade, o serviço sacerdotal de Arão, Yom Kipur e o calendário sagrado.',
        descricao: 'As leis de santidade, o serviço sacerdotal de Arão, Yom Kipur e o calendário sagrado.'
    },
    'BEMIDBAR': {
        id: 'BEMIDBAR',
        nome: 'Números',
        nomeHebraico: 'בְּמִדְבַּר',
        hebraico: 'בְּמִדְבַּר',
        abrev: 'nm',
        caps: 36,
        parashiotCount: 10,
        icone: '⛺',
        cor: '#d97706',
        corBg: 'rgba(217, 119, 6, 0.12)',
        subtitulo: 'Jornada no Deserto e Provações',
        significado: 'No deserto',
        tema: 'Os censos das tribos, os 40 anos de peregrinação, a Bênção Sacerdotal e a fidelidade divina.',
        descricao: 'Os censos das tribos, os 40 anos de peregrinação, a Bênção Sacerdotal e a fidelidade divina.'
    },
    'DEVARIM': {
        id: 'DEVARIM',
        nome: 'Deuteronômio',
        nomeHebraico: 'דְּבָרִים',
        hebraico: 'דְּבָרִים',
        abrev: 'dt',
        caps: 34,
        parashiotCount: 11,
        icone: '📜',
        cor: '#0284c7',
        corBg: 'rgba(2, 132, 199, 0.12)',
        subtitulo: 'Recapitulação da Lei e Bênçãos',
        significado: 'Palavras',
        tema: 'As exortações finais de Moisés, o Shemá Israel, bênçãos e maldições e a sucessão de Josué.',
        descricao: 'As exortações finais de Moisés, o Shemá Israel, bênçãos e maldições e a sucessão de Josué.'
    }
};

const PARASHIOT_DATA = [
    // BERESHIT (Gênesis 1 - 12)
    { id: 1, livroKey: 'BERESHIT', nomeHebraico: 'בְּרֵאשִׁית', nomeTransliterado: 'Bereshit', significado: 'No princípio', ref: 'Gn 1:1 – 6:8', abrev: 'gn', startCap: 1, endCap: 6, url: 'https://www.bibliaonline.com.br/acf/gn/1/1-6:8', temaCentral: 'Criação do mundo, Adão e Eva, a Queda, Caim e Abel e as primeiras gerações.' },
    { id: 2, livroKey: 'BERESHIT', nomeHebraico: 'נֹחַ', nomeTransliterado: 'Noach', significado: 'Noé', ref: 'Gn 6:9 – 11:32', abrev: 'gn', startCap: 6, endCap: 11, url: 'https://www.bibliaonline.com.br/acf/gn/6/9-11:32', temaCentral: 'A Arca, o Dilúvio, a aliança do arco-íris e a Torre de Babel.' },
    { id: 3, livroKey: 'BERESHIT', nomeHebraico: 'לֶךְ־לְךָ', nomeTransliterado: 'Lech Lecha', significado: 'Vai-te / Sai', ref: 'Gn 12:1 – 17:27', abrev: 'gn', startCap: 12, endCap: 17, url: 'https://www.bibliaonline.com.br/acf/gn/12/1-17:27', temaCentral: 'Chamado de Abraão, promessa da terra e o pacto da circuncisão.' },
    { id: 4, livroKey: 'BERESHIT', nomeHebraico: 'וַיֵּרָא', nomeTransliterado: 'Vayera', significado: 'E apareceu', ref: 'Gn 18:1 – 22:24', abrev: 'gn', startCap: 18, endCap: 22, url: 'https://www.bibliaonline.com.br/acf/gn/18/1-22:24', temaCentral: 'Três anjos, destruição de Sodoma, nascimento de Isaque e o sacrifício no Moriá.' },
    { id: 5, livroKey: 'BERESHIT', nomeHebraico: 'חַיֵּי שָׂרָה', nomeTransliterado: 'Chayei Sarah', significado: 'A vida de Sara', ref: 'Gn 23:1 – 25:18', abrev: 'gn', startCap: 23, endCap: 25, url: 'https://www.bibliaonline.com.br/acf/gn/23/1-25:18', temaCentral: 'Morte de Sara, compra da caverna de Macpela, noivado de Isaque e Rebeca.' },
    { id: 6, livroKey: 'BERESHIT', nomeHebraico: 'תּוֹלְדֹת', nomeTransliterado: 'Toldot', significado: 'Gerações', ref: 'Gn 25:19 – 28:9', abrev: 'gn', startCap: 25, endCap: 28, url: 'https://www.bibliaonline.com.br/acf/gn/25/19-28:9', temaCentral: 'Nascimento de Jacó e Esaú, venda da primogenitura e bênção patriarcal.' },
    { id: 7, livroKey: 'BERESHIT', nomeHebraico: 'וַיֵּצֵא', nomeTransliterado: 'Vayetzei', significado: 'E ele saiu', ref: 'Gn 28:10 – 32:3', abrev: 'gn', startCap: 28, endCap: 32, url: 'https://www.bibliaonline.com.br/acf/gn/28/10-32:3', temaCentral: 'Sonho da escada em Betel, anos com Labão, casamentos e filhos de Jacó.' },
    { id: 8, livroKey: 'BERESHIT', nomeHebraico: 'וַיִּשְׁלַח', nomeTransliterado: 'Vayishlach', significado: 'E ele enviou', ref: 'Gn 32:4 – 36:43', abrev: 'gn', startCap: 32, endCap: 36, url: 'https://www.bibliaonline.com.br/acf/gn/32/4-36:43', temaCentral: 'Luta de Jacó com o anjo (nome Israel), reencontro com Esaú e Diná.' },
    { id: 9, livroKey: 'BERESHIT', nomeHebraico: 'וַיֵּשֶׁב', nomeTransliterado: 'Vayeshev', significado: 'E ele habitou', ref: 'Gn 37:1 – 40:23', abrev: 'gn', startCap: 37, endCap: 40, url: 'https://www.bibliaonline.com.br/acf/gn/37/1-40:23', temaCentral: 'Sonhos de José, venda ao Egito, Judá e Tamar e prisão de José.' },
    { id: 10, livroKey: 'BERESHIT', nomeHebraico: 'מִקֵּץ', nomeTransliterado: 'Miketz', significado: 'Ao fim de', ref: 'Gn 41:1 – 44:17', abrev: 'gn', startCap: 41, endCap: 44, url: 'https://www.bibliaonline.com.br/acf/gn/41/1-44:17', temaCentral: 'Sonhos do Faraó, ascensão de José a governador e chegada dos irmãos.' },
    { id: 11, livroKey: 'BERESHIT', nomeHebraico: 'וַיִּגַּשׁ', nomeTransliterado: 'Vayigash', significado: 'E ele aproximou-se', ref: 'Gn 44:18 – 47:27', abrev: 'gn', startCap: 44, endCap: 47, url: 'https://www.bibliaonline.com.br/acf/gn/44/18-47:27', temaCentral: 'Intercessão por Benjamim, revelação de José e assentamento em Gósen.' },
    { id: 12, livroKey: 'BERESHIT', nomeHebraico: 'וַיְחִי', nomeTransliterado: 'Vayechi', significado: 'E ele viveu', ref: 'Gn 47:28 – 50:26', abrev: 'gn', startCap: 47, endCap: 50, url: 'https://www.bibliaonline.com.br/acf/gn/47/28-50:26', temaCentral: 'Bênçãos de Jacó sobre as doze tribos e mortes de Jacó e José.' },

    // SHEMOT (Êxodo 13 - 23)
    { id: 13, livroKey: 'SHEMOT', nomeHebraico: 'שְׁמוֹת', nomeTransliterado: 'Shemot', significado: 'Nomes', ref: 'Êx 1:1 – 6:1', abrev: 'ex', startCap: 1, endCap: 6, url: 'https://www.bibliaonline.com.br/acf/ex/1/1-6:1', temaCentral: 'Escravidão no Egito, nascimento de Moisés e a Sarça Ardente.' },
    { id: 14, livroKey: 'SHEMOT', nomeHebraico: 'וָאֵרָא', nomeTransliterado: "Va'eira", significado: 'E apareci', ref: 'Êx 6:2 – 9:35', abrev: 'ex', startCap: 6, endCap: 9, url: 'https://www.bibliaonline.com.br/acf/ex/6/2-9:35', temaCentral: 'Renovação do pacto divino e o envio das primeiras 7 pragas.' },
    { id: 15, livroKey: 'SHEMOT', nomeHebraico: 'בֹּא', nomeTransliterado: 'Bo', significado: 'Entra / Vai', ref: 'Êx 10:1 – 13:16', abrev: 'ex', startCap: 10, endCap: 13, url: 'https://www.bibliaonline.com.br/acf/ex/10/1-13:16', temaCentral: 'Últimas 3 pragas, instituição de Pêssach e partida do Egito.' },
    { id: 16, livroKey: 'SHEMOT', nomeHebraico: 'בְּשַׁלַּח', nomeTransliterado: 'Beshalach', significado: 'Ao enviar', ref: 'Êx 13:17 – 17:16', abrev: 'ex', startCap: 13, endCap: 17, url: 'https://www.bibliaonline.com.br/acf/ex/13/17-17:16', temaCentral: 'Abertura do Mar Vermelho, Maná no deserto e batalha contra Amaleque.' },
    { id: 17, livroKey: 'SHEMOT', nomeHebraico: 'יִתְרוֹ', nomeTransliterado: 'Yitro', significado: 'Jetro', ref: 'Êx 18:1 – 20:23', abrev: 'ex', startCap: 18, endCap: 20, url: 'https://www.bibliaonline.com.br/acf/ex/18/1-20:23', temaCentral: 'Conselhos de Jetro e Outorga da Torá / Dez Mandamentos no Sinai.' },
    { id: 18, livroKey: 'SHEMOT', nomeHebraico: 'מִשְׁפָּטִים', nomeTransliterado: 'Mishpatim', significado: 'Juízos', ref: 'Êx 21:1 – 24:18', abrev: 'ex', startCap: 21, endCap: 24, url: 'https://www.bibliaonline.com.br/acf/ex/21/1-24:18', temaCentral: 'Estatutos civis, éticos, leis de justiça e ratificação da Aliança.' },
    { id: 19, livroKey: 'SHEMOT', nomeHebraico: 'תְּרוּמָה', nomeTransliterado: 'Terumah', significado: 'Oferta', ref: 'Êx 25:1 – 27:19', abrev: 'ex', startCap: 25, endCap: 27, url: 'https://www.bibliaonline.com.br/acf/ex/25/1-27:19', temaCentral: 'Ofertas e instruções estruturais para a construção do Tabernáculo.' },
    { id: 20, livroKey: 'SHEMOT', nomeHebraico: 'תְּצַוֶּה', nomeTransliterado: 'Tetzaveh', significado: 'E tu ordenarás', ref: 'Êx 27:20 – 30:10', abrev: 'ex', startCap: 27, endCap: 30, url: 'https://www.bibliaonline.com.br/acf/ex/27/20-30:10', temaCentral: 'O azeite puro, vestes do Sumo Sacerdote e consagração sacerdotal.' },
    { id: 21, livroKey: 'SHEMOT', nomeHebraico: 'כִּי תִשָּׂא', nomeTransliterado: 'Ki Tisa', significado: 'Quando fizeres contagem', ref: 'Êx 30:11 – 34:35', abrev: 'ex', startCap: 30, endCap: 34, url: 'https://www.bibliaonline.com.br/acf/ex/30/11-34:35', temaCentral: 'Pecado do Bezerro de Ouro, intercessão de Moisés e segundas tábuas.' },
    { id: 22, livroKey: 'SHEMOT', nomeHebraico: 'וַיַּקְהֵל', nomeTransliterado: 'Vayakhel', significado: 'E reuniu', ref: 'Êx 35:1 – 38:20', abrev: 'ex', startCap: 35, endCap: 38, url: 'https://www.bibliaonline.com.br/acf/ex/35/1-38:20', temaCentral: 'Reunião do povo, lembrança do Shabat e confecção do Tabernáculo.' },
    { id: 23, livroKey: 'SHEMOT', nomeHebraico: 'פְקוּדֵי', nomeTransliterado: 'Pekudei', significado: 'Contas', ref: 'Êx 38:21 – 40:38', abrev: 'ex', startCap: 38, endCap: 40, url: 'https://www.bibliaonline.com.br/acf/ex/38/21-40:38', temaCentral: 'Prestação de contas, montagem final e a Glória preenche o Tabernáculo.' },

    // VAYIKRA (Levítico 24 - 33)
    { id: 24, livroKey: 'VAYIKRA', nomeHebraico: 'וַיִּקְרָא', nomeTransliterado: 'Vayikra', significado: 'E Ele chamou', ref: 'Lv 1:1 – 5:26', abrev: 'lv', startCap: 1, endCap: 5, url: 'https://www.bibliaonline.com.br/acf/lv/1/1-5:26', temaCentral: 'Leis dos sacrifícios: holocausto, cereal, paz, pecado e culpa.' },
    { id: 25, livroKey: 'VAYIKRA', nomeHebraico: 'צַו', nomeTransliterado: 'Tzav', significado: 'Ordena', ref: 'Lv 6:1 – 8:36', abrev: 'lv', startCap: 6, endCap: 8, url: 'https://www.bibliaonline.com.br/acf/lv/6/1-8:36', temaCentral: 'Instruções sacerdotais para os ritos e investidura de Arão.' },
    { id: 26, livroKey: 'VAYIKRA', nomeHebraico: 'שְּׁמִינִי', nomeTransliterado: 'Shemini', significado: 'Oitavo dia', ref: 'Lv 9:1 – 11:47', abrev: 'lv', startCap: 9, endCap: 11, url: 'https://www.bibliaonline.com.br/acf/lv/9/1-11:47', temaCentral: 'Inauguração do altar, morte de Nadabe e Abiú e leis de Caxrut.' },
    { id: 27, livroKey: 'VAYIKRA', nomeHebraico: 'תַּזְרִיעַ', nomeTransliterado: 'Tazria', significado: 'Se ela conceber', ref: 'Lv 12:1 – 13:59', abrev: 'lv', startCap: 12, endCap: 13, url: 'https://www.bibliaonline.com.br/acf/lv/12/1-13:59', temaCentral: "Leis de purificação pós-parto e diagnóstico de Tzara'at." },
    { id: 28, livroKey: 'VAYIKRA', nomeHebraico: 'מְּצֹרָע', nomeTransliterado: 'Metzora', significado: 'O leproso', ref: 'Lv 14:1 – 15:33', abrev: 'lv', startCap: 14, endCap: 15, url: 'https://www.bibliaonline.com.br/acf/lv/14/1-15:33', temaCentral: "Ritos de purificação de Tzara'at e impurezas corporais." },
    { id: 29, livroKey: 'VAYIKRA', nomeHebraico: 'אַחֲרֵי מוֹת', nomeTransliterado: 'Acharei Mot', significado: 'Depois da morte', ref: 'Lv 16:1 – 18:30', abrev: 'lv', startCap: 16, endCap: 18, url: 'https://www.bibliaonline.com.br/acf/lv/16/1-18:30', temaCentral: 'O serviço solene de Yom Kipur e decretos sobre moralidade sexual.' },
    { id: 30, livroKey: 'VAYIKRA', nomeHebraico: 'קְדֹשִׁים', nomeTransliterado: 'Kedoshim', significado: 'Santos sede', ref: 'Lv 19:1 – 20:27', abrev: 'lv', startCap: 19, endCap: 20, url: 'https://www.bibliaonline.com.br/acf/lv/19/1-20:27', temaCentral: 'O chamado à santidade: amor ao próximo, justiça e ética social.' },
    { id: 31, livroKey: 'VAYIKRA', nomeHebraico: 'אֱמֹר', nomeTransliterado: 'Emor', significado: 'Fala', ref: 'Lv 21:1 – 24:23', abrev: 'lv', startCap: 21, endCap: 24, url: 'https://www.bibliaonline.com.br/acf/lv/21/1-24:23', temaCentral: 'Pureza dos sacerdotes e o calendário das Festas Solenes de Deus.' },
    { id: 32, livroKey: 'VAYIKRA', nomeHebraico: 'בְּהַר', nomeTransliterado: 'Behar', significado: 'No monte', ref: 'Lv 25:1 – 26:2', abrev: 'lv', startCap: 25, endCap: 26, url: 'https://www.bibliaonline.com.br/acf/lv/25/1-26:2', temaCentral: 'Ano sabático da terra (Shemitá), o ano do Jubileu e resgates.' },
    { id: 33, livroKey: 'VAYIKRA', nomeHebraico: 'בְּחֻקֹּתַי', nomeTransliterado: 'Bechukotai', significado: 'Nos meus estatutos', ref: 'Lv 26:3 – 27:34', abrev: 'lv', startCap: 26, endCap: 27, url: 'https://www.bibliaonline.com.br/acf/lv/26/3-27:34', temaCentral: 'Bênçãos pela obediência e admoestações para a quebra da Aliança.' },

    // BEMIDBAR (Números 34 - 43)
    { id: 34, livroKey: 'BEMIDBAR', nomeHebraico: 'בְּמִדְבַּר', nomeTransliterado: 'Bemidbar', significado: 'No deserto', ref: 'Nm 1:1 – 4:20', abrev: 'nm', startCap: 1, endCap: 4, url: 'https://www.bibliaonline.com.br/acf/nm/1/1-4:20', temaCentral: 'Censo das 12 tribos, acampamento ao redor da tenda e levitas.' },
    { id: 35, livroKey: 'BEMIDBAR', nomeHebraico: 'נָשׂא', nomeTransliterado: 'Nasso', significado: 'Faz levantamento', ref: 'Nm 4:21 – 7:89', abrev: 'nm', startCap: 4, endCap: 7, url: 'https://www.bibliaonline.com.br/acf/nm/4/21-7:89', temaCentral: 'O nazireu, a Bênção Sacerdotal e ofertas dos príncipes.' },
    { id: 36, livroKey: 'BEMIDBAR', nomeHebraico: 'בְּהַעֲלֹתְךָ', nomeTransliterado: "Beha'alotcha", significado: 'Quando acenderes', ref: 'Nm 8:1 – 12:16', abrev: 'nm', startCap: 8, endCap: 12, url: 'https://www.bibliaonline.com.br/acf/nm/8/1-12:16', temaCentral: 'A Menorá, trombetas, murmuração por carne e queixa de Miriã.' },
    { id: 37, livroKey: 'BEMIDBAR', nomeHebraico: 'שְׁלַח־לְךָ', nomeTransliterado: 'Shelach Lecha', significado: 'Envia para ti', ref: 'Nm 13:1 – 15:41', abrev: 'nm', startCap: 13, endCap: 15, url: 'https://www.bibliaonline.com.br/acf/nm/13/1-15:41', temaCentral: 'Os 12 espias em Canaã, o decreto dos 40 anos e tzitzit.' },
    { id: 38, livroKey: 'BEMIDBAR', nomeHebraico: 'קֹרַח', nomeTransliterado: 'Korach', significado: 'Coré', ref: 'Nm 16:1 – 18:32', abrev: 'nm', startCap: 16, endCap: 18, url: 'https://www.bibliaonline.com.br/acf/nm/16/1-18:32', temaCentral: 'Rebelião de Coré, juízo divino e florescimento do cajado de Arão.' },
    { id: 39, livroKey: 'BEMIDBAR', nomeHebraico: 'חֻקַּת', nomeTransliterado: 'Chukat', significado: 'Estatuto', ref: 'Nm 19:1 – 22:1', abrev: 'nm', startCap: 19, endCap: 22, url: 'https://www.bibliaonline.com.br/acf/nm/19/1-22:1', temaCentral: 'A Vaca Vermelha, água da rocha em Meribá e a serpente de bronze.' },
    { id: 40, livroKey: 'BEMIDBAR', nomeHebraico: 'בָּלָק', nomeTransliterado: 'Balak', significado: 'Balaque', ref: 'Nm 22:2 – 25:9', abrev: 'nm', startCap: 22, endCap: 25, url: 'https://www.bibliaonline.com.br/acf/nm/22/2-25:9', temaCentral: 'Balaão contratado para amaldiçoar Israel; profecias de bênção.' },
    { id: 41, livroKey: 'BEMIDBAR', nomeHebraico: 'פִּינְחָס', nomeTransliterado: 'Pinchas', significado: 'Finéias', ref: 'Nm 25:10 – 30:1', abrev: 'nm', startCap: 25, endCap: 30, url: 'https://www.bibliaonline.com.br/acf/nm/25/10-30:1', temaCentral: 'Zelo sacerdotal de Finéias, censo e sucessão de Josué.' },
    { id: 42, livroKey: 'BEMIDBAR', nomeHebraico: 'מַטּוֹת', nomeTransliterado: 'Matot', significado: 'Tribos', ref: 'Nm 30:2 – 32:42', abrev: 'nm', startCap: 30, endCap: 32, url: 'https://www.bibliaonline.com.br/acf/nm/30/2-32:42', temaCentral: 'Leis de votos e juramentos, guerra contra Midiã e partilha além-Jordão.' },
    { id: 43, livroKey: 'BEMIDBAR', nomeHebraico: 'מַסְעֵי', nomeTransliterado: 'Massei', significado: 'Jornadas', ref: 'Nm 33:1 – 36:13', abrev: 'nm', startCap: 33, endCap: 36, url: 'https://www.bibliaonline.com.br/acf/nm/33/1-36:13', temaCentral: 'As 42 etapas no deserto, limites territoriais e cidades de refúgio.' },

    // DEVARIM (Deuteronômio 44 - 54)
    { id: 44, livroKey: 'DEVARIM', nomeHebraico: 'דְּבָרִים', nomeTransliterado: 'Devarim', significado: 'Palavras', ref: 'Dt 1:1 – 3:22', abrev: 'dt', startCap: 1, endCap: 3, url: 'https://www.bibliaonline.com.br/acf/dt/1/1-3:22', temaCentral: 'Moisés recapitula a história no deserto e designação de juízes.' },
    { id: 45, livroKey: 'DEVARIM', nomeHebraico: 'וָאֶתְחַנַּן', nomeTransliterado: "Va'etchanan", significado: 'E supliquei', ref: 'Dt 3:23 – 7:11', abrev: 'dt', startCap: 3, endCap: 7, url: 'https://www.bibliaonline.com.br/acf/dt/3/23-7:11', temaCentral: 'Súplica de Moisés, os Dez Mandamentos e o Shemá Israel.' },
    { id: 46, livroKey: 'DEVARIM', nomeHebraico: 'עֵקֶב', nomeTransliterado: 'Ekev', significado: 'Como consequência', ref: 'Dt 7:12 – 11:25', abrev: 'dt', startCap: 7, endCap: 11, url: 'https://www.bibliaonline.com.br/acf/dt/7/12-11:25', temaCentral: "Bênçãos por obedecer: 'nem só de pão viverá o homem' e a boa terra." },
    { id: 47, livroKey: 'DEVARIM', nomeHebraico: 'רְאֵה', nomeTransliterado: "Re'eh", significado: 'Vê', ref: 'Dt 11:26 – 16:17', abrev: 'dt', startCap: 11, endCap: 16, url: 'https://www.bibliaonline.com.br/acf/dt/11/26-16:17', temaCentral: 'A escolha entre bênção e maldição, santuário central e dízimos.' },
    { id: 48, livroKey: 'DEVARIM', nomeHebraico: 'שֹׁפְטִים', nomeTransliterado: 'Shoftim', significado: 'Juízes', ref: 'Dt 16:18 – 21:9', abrev: 'dt', startCap: 16, endCap: 21, url: 'https://www.bibliaonline.com.br/acf/dt/16/18-21:9', temaCentral: 'Magistrados, profetas verdadeiros vs falsos e regras de guerra.' },
    { id: 49, livroKey: 'DEVARIM', nomeHebraico: 'כִּי־תֵצֵא', nomeTransliterado: 'Ki Tetzei', significado: 'Quando saíres', ref: 'Dt 21:10 – 25:19', abrev: 'dt', startCap: 21, endCap: 25, url: 'https://www.bibliaonline.com.br/acf/dt/21/10-25:19', temaCentral: 'Preceitos éticos, civis e familiares (74 mitzvot práticas).' },
    { id: 50, livroKey: 'DEVARIM', nomeHebraico: 'כִּי־תָבוֹא', nomeTransliterado: 'Ki Tavo', significado: 'Quando entrares', ref: 'Dt 26:1 – 29:8', abrev: 'dt', startCap: 26, endCap: 29, url: 'https://www.bibliaonline.com.br/acf/dt/26/1-29:8', temaCentral: 'Primícias (Bikurim), bênçãos em Gerizim e maldições em Ebal.' },
    { id: 51, livroKey: 'DEVARIM', nomeHebraico: 'נִצָּבִים', nomeTransliterado: 'Nitzavim', significado: 'Estais postos', ref: 'Dt 29:9 – 30:20', abrev: 'dt', startCap: 29, endCap: 30, url: 'https://www.bibliaonline.com.br/acf/dt/29/9-30:20', temaCentral: "Aliança com todas as gerações: 'Escolhe, pois, a vida'." },
    { id: 52, livroKey: 'DEVARIM', nomeHebraico: 'וַיֵּלֶךְ', nomeTransliterado: 'Vayelech', significado: 'E ele foi', ref: 'Dt 31:1 – 31:30', abrev: 'dt', startCap: 31, endCap: 31, url: 'https://www.bibliaonline.com.br/acf/dt/31/1-31:30', temaCentral: 'Últimos dias de Moisés, posse de Josué e o mandamento de Hakhel.' },
    { id: 53, livroKey: 'DEVARIM', nomeHebraico: 'הַאֲזִינוּ', nomeTransliterado: "Ha'azinu", significado: 'Ouvi / Inclinai', ref: 'Dt 32:1 – 32:52', abrev: 'dt', startCap: 32, endCap: 32, url: 'https://www.bibliaonline.com.br/acf/dt/32/1-32:52', temaCentral: 'O Cântico Poético de Moisés exaltando a Rocha divina.' },
    { id: 54, livroKey: 'DEVARIM', nomeHebraico: 'וְזֹאת הַבְּרָכָה', nomeTransliterado: 'Vezot Haberakhah', significado: 'Esta é a bênção', ref: 'Dt 33:1 – 34:12', abrev: 'dt', startCap: 33, endCap: 34, url: 'https://www.bibliaonline.com.br/acf/dt/33/1-34:12', temaCentral: 'Bênçãos finais de Moisés sobre as tribos e sua morte no Monte Nebo.' }
];

const DIAS_SEMANA_NOMES_PARASHA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_NOMES_PARASHA = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const HEADER_PARASHA_EXPLANATION = 
    "A Parashat Hashavua (Porção Semanal) é o sistema cíclico tradicional judaico que divide " +
    "a Torá em 54 porções semanais. A cada semana estuda-se uma Parashá dividida em 7 leituras diárias " +
    "(Aliyot), completando toda a Torá ao longo de um ano judaico, culminando e reiniciando na festa de Simchat Torá.";

const CALENDARIO_JUDAICO_SHABATOT_5786 = {
    1: '2025-10-18', // Bereshit
    2: '2025-10-25', // Noach
    3: '2025-11-01', // Lech-Lecha
    4: '2025-11-08', // Vayera
    5: '2025-11-15', // Chayei Sara
    6: '2025-11-22', // Toldot
    7: '2025-11-29', // Vayetzei
    8: '2025-12-06', // Vayishlach
    9: '2025-12-13', // Vayeshev
    10: '2025-12-20', // Miketz
    11: '2025-12-27', // Vayigash
    12: '2026-01-03', // Vayechi
    13: '2026-01-10', // Shemot
    14: '2026-01-17', // Vaera
    15: '2026-01-24', // Bo
    16: '2026-01-31', // Beshalach
    17: '2026-02-07', // Yitro
    18: '2026-02-14', // Mishpatim
    19: '2026-02-21', // Terumah
    20: '2026-02-28', // Tetzaveh
    21: '2026-03-07', // Ki Tisa
    22: '2026-03-14', // Vayakhel (combinada com Pekudei)
    23: '2026-03-14', // Pekudei
    24: '2026-03-21', // Vayikra
    25: '2026-03-28', // Tzav
    26: '2026-04-11', // Shemini (após Pessach)
    27: '2026-04-18', // Tazria (combinada com Metzora)
    28: '2026-04-18', // Metzora
    29: '2026-04-25', // Acharei Mot (combinada com Kedoshim)
    30: '2026-04-25', // Kedoshim
    31: '2026-05-02', // Emor
    32: '2026-05-09', // Behar (combinada com Bechukotai)
    33: '2026-05-09', // Bechukotai
    34: '2026-05-16', // Bemidbar
    35: '2026-05-30', // Nasso (após Shavuot)
    36: '2026-06-06', // Beha'alotcha
    37: '2026-06-13', // Shelach Lecha
    38: '2026-06-20', // Korach
    39: '2026-06-27', // Chukat (combinada com Balak)
    40: '2026-06-27', // Balak
    41: '2026-07-04', // Pinchas
    42: '2026-07-11', // Matot (combinada com Masei)
    43: '2026-07-11', // Masei
    44: '2026-07-18', // Devarim
    45: '2026-07-25', // Vaetchanan
    46: '2026-08-01', // Ekev
    47: '2026-08-08', // Re'eh
    48: '2026-08-15', // Shoftim
    49: '2026-08-22', // Ki Tetzei
    50: '2026-08-29', // Ki Tavo (Semana Atual)
    51: '2026-09-05', // Nitzavim (combinada com Vayelech)
    52: '2026-09-05', // Vayelech
    53: '2026-09-19', // Ha'azinu
    54: '2026-10-04'  // Vezot Haberakhah (Simchat Torá)
};

class PlanoParashaEngineClass {
    constructor() {
        this.STORAGE_CONFIGS = 'parasha_configs';
        this.STORAGE_LIDOS = 'parasha_dias_lidos';
    }

    getConfigs() {
        try {
            const raw = localStorage.getItem(this.STORAGE_CONFIGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    startDate: parsed.startDate || '2025-10-18',
                    parashiotPerWeek: parseInt(parsed.parashiotPerWeek, 10) || 1
                };
            }
        } catch (e) {}

        return {
            startDate: '2025-10-18', // Início canônico do ciclo judaico 5786 (Shabat Bereshit)
            parashiotPerWeek: 1
        };
    }

    saveConfigs(novasConfigs) {
        const atuais = this.getConfigs();
        const mescladas = { ...atuais, ...novasConfigs };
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
        const map = {};
        if (lido) {
            for (let i = 1; i <= 54; i++) map[i] = true;
        }
        localStorage.setItem(this.STORAGE_LIDOS, JSON.stringify(map));
    }

    getAliyahHoje() {
        const d = new Date().getDay();
        const mapAliyah = [
            { num: 1, diaSemana: 'Domingo', nomeHebraico: 'Yom Rishon', rotulo: '1ª Aliyá', foco: 'Início da Parashá' },
            { num: 2, diaSemana: 'Segunda-feira', nomeHebraico: 'Yom Sheni', rotulo: '2ª Aliyá', foco: 'Continuação da narrativa' },
            { num: 3, diaSemana: 'Terça-feira', nomeHebraico: 'Yom Shlishi', rotulo: '3ª Aliyá', foco: 'Meio da porção' },
            { num: 4, diaSemana: 'Quarta-feira', nomeHebraico: 'Yom Revi\'i', rotulo: '4ª Aliyá', foco: 'Aprofundamento temático' },
            { num: 5, diaSemana: 'Quinta-feira', nomeHebraico: 'Yom Chamishi', rotulo: '5ª Aliyá', foco: 'Desenvolvimento e leis' },
            { num: 6, diaSemana: 'Sexta-feira', nomeHebraico: 'Yom Shishi', rotulo: '6ª Aliyá', foco: 'Preparação para o Shabat' },
            { num: 7, diaSemana: 'Sábado (Shabat)', nomeHebraico: 'Shabat', rotulo: '7ª Aliyá / Leitura Completa', foco: 'Conclusão e Maftir' }
        ];
        return mapAliyah[d] || mapAliyah[0];
    }

    gerarAgenda() {
        const configs = this.getConfigs();
        const agenda = [];
        let ultimoLivroKey = null;

        for (let i = 0; i < PARASHIOT_DATA.length; i++) {
            const p = PARASHIOT_DATA[i];
            const metaLivro = LIVROS_TORA_META[p.livroKey];

            // Obtém a data exata do Shabat conforme o calendário judaico oficial
            const dataIso = CALENDARIO_JUDAICO_SHABATOT_5786[p.id] || '2026-08-29';
            const [anoShabat, mesShabatNum, diaShabatNum] = dataIso.split('-').map(Number);
            const currShabat = new Date(anoShabat, mesShabatNum - 1, diaShabatNum);

            // Domingo da semana (6 dias antes do Shabat)
            const domingoDt = new Date(currShabat.getTime() - 6 * 24 * 60 * 60 * 1000);

            const mesShabat = currShabat.getMonth();
            const diaShabat = currShabat.getDate();

            const dataFmt = `${String(diaShabat).padStart(2, '0')}/${MESES_NOMES_PARASHA[mesShabat]}`;
            const domingoFmt = `${String(domingoDt.getDate()).padStart(2, '0')}/${MESES_NOMES_PARASHA[domingoDt.getMonth()]}`;
            const periodoSemanalFmt = `${domingoFmt} a ${dataFmt} (Shabat)`;

            let bannerNovoLivro = null;
            if (p.livroKey !== ultimoLivroKey) {
                bannerNovoLivro = {
                    key: p.livroKey,
                    nome: metaLivro.nome,
                    nomeHebraico: metaLivro.nomeHebraico,
                    icone: metaLivro.icone,
                    cor: metaLivro.cor,
                    corBg: metaLivro.corBg,
                    subtitulo: metaLivro.subtitulo,
                    descricao: metaLivro.descricao,
                    parashiotCount: metaLivro.parashiotCount
                };
                ultimoLivroKey = p.livroKey;
            }

            agenda.push({
                id: p.id,
                dia: p.id,
                parashaId: p.id,
                livroKey: p.livroKey,
                livro: metaLivro.nome,
                livroMeta: metaLivro,
                livroPrincipal: metaLivro,
                nomeHebraico: p.nomeHebraico,
                nomeTransliterado: p.nomeTransliterado,
                significado: p.significado,
                ref: p.ref,
                abrev: p.abrev,
                startCap: p.startCap,
                endCap: p.endCap,
                url: p.url,
                tema: p.temaCentral,
                temaCentral: p.temaCentral,
                dataIso: dataIso,
                dataFmt: dataFmt,
                diaSemanaFmt: 'Sáb',
                domingoFmt: domingoFmt,
                periodoSemanalFmt: periodoSemanalFmt,
                dataShabatFmt: `${dataFmt} (Shabat)`,
                bannerNovoLivro: bannerNovoLivro
            });
        }

        return agenda;
    }

    calcularMetricas() {
        const agenda = this.gerarAgenda();
        const lidosMap = this.getDiasLidosMap();
        const aliyahInfo = this.getAliyahHoje();

        let diasLidos = 0;
        agenda.forEach(b => {
            if (lidosMap[b.dia]) diasLidos++;
        });

        const totalDias = agenda.length; // 54
        const percentualGlobal = totalDias > 0 ? Math.round((diasLidos / totalDias) * 100) : 0;

        // Encontra a Parashá da semana corrente conforme a data de hoje
        const hojeDt = new Date();
        hojeDt.setHours(0, 0, 0, 0);

        let indexHoje = 0;
        let menorDiff = Infinity;
        agenda.forEach((b, idx) => {
            const p = b.dataIso.split('-').map(Number);
            const dtShabat = new Date(p[0], p[1] - 1, p[2]);
            dtShabat.setHours(23, 59, 59, 999);
            const domDt = new Date(dtShabat.getTime() - 7 * 24 * 60 * 60 * 1000);
            domDt.setHours(0, 0, 0, 0);

            if (hojeDt >= domDt && hojeDt <= dtShabat) {
                indexHoje = idx;
                menorDiff = 0;
            } else {
                const diff = Math.abs(dtShabat.getTime() - hojeDt.getTime());
                if (diff < menorDiff) {
                    menorDiff = diff;
                    indexHoje = idx;
                }
            }
        });

        const blocoDeHoje = agenda[indexHoje] || agenda[0];
        const livroAtivo = blocoDeHoje.livroMeta || blocoDeHoje.livroPrincipal;

        let metaEsperada = indexHoje + 1;
        let atraso = Math.max(0, metaEsperada - diasLidos);
        let emDia = (diasLidos >= metaEsperada);

        const ultimoBloco = agenda[agenda.length - 1];
        const dataFimProjetadaFmt = ultimoBloco ? `${ultimoBloco.dataFmt} (${ultimoBloco.diaSemanaFmt})` : '--';

        // Progresso nos 5 livros da Torá
        const progressoLivros = [];
        ['BERESHIT', 'SHEMOT', 'VAYIKRA', 'BEMIDBAR', 'DEVARIM'].forEach(key => {
            const meta = LIVROS_TORA_META[key];
            const porcoesLivro = agenda.filter(x => x.livroKey === key);
            const lidosLivro = porcoesLivro.filter(x => lidosMap[x.dia]).length;
            const perc = porcoesLivro.length > 0 ? Math.round((lidosLivro / porcoesLivro.length) * 100) : 0;
            progressoLivros.push({
                key,
                nome: meta.nome,
                hebraico: meta.nomeHebraico,
                significado: meta.significado,
                caps: meta.caps,
                totalPorcoes: porcoesLivro.length,
                lidos: lidosLivro,
                percentual: perc,
                icone: meta.icone,
                cor: meta.cor
            });
        });

        return {
            totalDias,
            diasLidos,
            percentualGlobal,
            blocoDeHoje,
            parashaDeHoje: blocoDeHoje,
            aliyahHoje: aliyahInfo,
            livroAtivo,
            emDia,
            atraso,
            dataFimProjetadaFmt,
            progressoLivros,
            agenda
        };
    }

    extrairCapitulosDaParasha(parashaId) {
        const p = PARASHIOT_DATA.find(x => x.id === parashaId);
        if (!p) return [{ abrev: 'gn', cap: 1, g: 1, nomeLivro: 'Gênesis' }];

        const metaLivro = LIVROS_TORA_META[p.livroKey];
        const caps = [];
        for (let c = p.startCap; c <= p.endCap; c++) {
            caps.push({
                abrev: p.abrev,
                cap: c,
                g: (typeof planoTracker !== 'undefined' && planoTracker.getG) ? planoTracker.getG(p.abrev, c) : c,
                nomeLivro: metaLivro ? metaLivro.nome : 'Torá'
            });
        }
        return caps;
    }
}

const PlanoParashaEngine = new PlanoParashaEngineClass();
if (typeof window !== 'undefined') {
    window.PlanoParashaEngine = PlanoParashaEngine;
    window.PARASHIOT_DATA = PARASHIOT_DATA;
    window.LIVROS_TORA_META = LIVROS_TORA_META;
    window.HEADER_PARASHA_EXPLANATION = HEADER_PARASHA_EXPLANATION;
}
