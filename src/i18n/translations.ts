export type Lang = "pt" | "en";

export interface LangOption {
  code: Lang;
  label: string;
}

export const LANG_OPTIONS: LangOption[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
];

export type BioPart =
  | { type: "text"; value: string }
  | { type: "link"; href: string; label: string }
  | { type: "break" };

export type ManifestoVariant = "headline" | "headline-italic" | "lyric" | "body";

export interface ManifestoParagraph {
  text: string;
  variant: ManifestoVariant;
}

export interface Copy {
  meta: {
    title: string;
    description: string;
  };
  header: {
    siteName: string;
  };
  nav: {
    slides: string[];
  };
  bio: {
    eyebrow: string;
    close: string;
    siteLabel: string;
    felipe: BioPart[];
    juliana: BioPart[];
  };
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    explore: string;
  };
  ar: {
    kicker: string;
    name: string;
    subtitleLine1: string;
    subtitleLine2: string;
    direction: string;
    directors: string[];
    since: string;
    sinceYear: string;
    story1: string;
    story2: string;
    story3Before: string;
    story3Between: string;
    story3After: string;
    mission: string;
    missionText: string;
    projectLink: string;
  };
  labirintus: {
    kicker: string;
    nameLine1: string;
    nameLine2: string;
    membersLabel: string;
    members: string[];
    intro: string;
    practice: string;
    quote: string;
    manifestoCta: string;
  };
  manifesto: {
    kicker: string;
    paragraphs: ManifestoParagraph[];
    footnote: string;
    scrollHint: string;
  };
  file: {
    kicker: string;
    title: string;
    selectedBefore: string;
    selectedCount: string;
    selectedMid: string;
    selectedCategory: string;
    selectedAfter: string;
    workTitle: string;
    displayBefore: string;
    displayArtists: string;
    displayMid: string;
    displayDates: string;
    groupName: string;
    teaserAlt: string;
    posterAlt: string;
  };
  synopsis: {
    kicker: string;
    title: string;
    p1Before: string;
    p1Hyphae: string;
    p1After: string;
    p2Before: string;
    p2Title: string;
    p2After: string;
    p3: string;
    quote: string;
    imageAlt: string;
  };
  interlab: {
    kicker: string;
    name: string;
    program: string;
    p1Before: string;
    p1Lead: string;
    p1After: string;
    p2Before: string;
    p2Title: string;
    p2After: string;
    p3: string;
    tags: string[];
    publications: string;
    books: string[];
  };
  events: {
    kicker: string;
    title: string;
    years: string;
    photos: string[];
  };
}

const FELIPE_SITE = "https://feliperaizer.art";
const RIO_OPENING = "https://www.youtube.com/watch?v=N_qXm9HY9Ro";
const PEDRA = "https://www.youtube.com/watch?v=yjpFPaGpwiU";
const CRISTO = "https://youtu.be/2STmHsZiUr4?si=cGpFwlSbTe5-yl1h";

export const COPY: Record<Lang, Copy> = {
  pt: {
    meta: {
      title: "Portfolios e Missões",
      description:
        "Um projeto de incubação cultural que envolve pesquisa acadêmica, criação participativa em instituições de ensino públicas para jovens, adultos e idosos, com exibição pública em evento para comunidade.",
    },
    header: {
      siteName: "Portfolios & Missões",
    },
    nav: {
      slides: [
        "Início",
        "A+R Produções",
        "Grupo Labirintus",
        "Manifesto",
        "FILE 2026 · Micélio",
        "Micélio · Sinopse",
        "InterLab21CCM",
        "Eventos",
      ],
    },
    bio: {
      eyebrow: "Trajetória",
      close: "Fechar trajetória",
      siteLabel: "Site:",
      felipe: [
        {
          type: "text",
          value:
            "Felipe Raizer consolidou-se como artista visual, pesquisador e educador, com doutorado em andamento em Comunicação e Semiótica (PUC-SP), onde integra grupos de pesquisa desenvolvendo investigações sobre as dinâmicas das transformações urbanas, o abandono nas cidades e processos artístico-comunicacionais pautados por um pensamento ecológico e voltados para criações sensíveis e críticas para crises da urgência climática. Em sua trajetória artística, realizou exposições individuais em Portugal e participou de mais de 25 mostras coletivas em instituições e galerias no Brasil e na Europa. Ao longo de sua carreira, foi contemplado com importantes bolsas e premiações, como o Prêmio Funarte Artes Visuais (2011), a bolsa CAPES de mestrado (2011), a bolsa Erasmus+ pela Universidade de Lisboa, com sua realização em Palma de Mallorca na Espanha (2019), e recentemente, a bolsa de doutorado do CNPq (2024-2028).",
        },
        { type: "break" },
        { type: "text", value: "Site: " },
        { type: "link", href: FELIPE_SITE, label: "feliperaizer.art" },
      ],
      juliana: [
        {
          type: "text",
          value:
            "Juliana Amorim acumula mais de 35 projetos audiovisuais e de videomapping realizados no Brasil e na Europa, entre eles a produção de conteúdo e projeção da ",
        },
        {
          type: "link",
          href: RIO_OPENING,
          label: "Cerimônia de Abertura dos Jogos Olímpicos Rio 2016",
        },
        { type: "text", value: " (Rio de Janeiro, 2016); " },
        { type: "link", href: PEDRA, label: '"Pedra das Culturas"' },
        {
          type: "text",
          value:
            ", com Fernando Salis e patrocínio Santander (Rio de Janeiro, 2014); projeção de abertura dos Jogos Mundiais Militares (Rio de Janeiro, 2011); a projeção no ",
        },
        { type: "link", href: CRISTO, label: "Cristo Redentor" },
        {
          type: "text",
          value:
            ", premiada em Cannes Lions e Clio Awards (Rio de Janeiro, 2010); a coordenação de produção na Batuque Filmes (Luanda, Angola, 2015), com trabalhos publicitários e a pré-produção de um documentário para o Banco Mundial; a coordenação de produção audiovisual do Style Out Loud (Lisboa, Portugal, 2018); e Mythologica, na Galeria Mutuo (Barcelona, 2018). Mais recentemente, ampliou sua atuação para design e tecnologia, criando e gestionando produtos digitais.",
        },
      ],
    },
    cover: {
      kicker: "Realizadores Culturais do Projeto Zonas de Transição",
      title: "Portfolios",
      subtitle: "& Missões",
      explore: "Explorar",
    },
    ar: {
      kicker: "01 — Realizador Cultural",
      name: "A+R",
      subtitleLine1: "Produções",
      subtitleLine2: "Culturais",
      direction: "Direção",
      directors: [
        "Felipe Raizer Moreira",
        "Juliana do Nascimento Santos Amorim",
      ],
      since: "Desde",
      sinceYear: "2015",
      story1:
        "A A+R Produções Culturais nasceu em 2015, da parceria entre Felipe Raizer e Juliana Amorim. Como empresa, a A+R teve seu primeiro grande projeto na produção de vídeo, projeção e conteúdo para a cerimônia de abertura dos Jogos Olímpicos Rio 2016.",
      story2:
        "Pouco depois, a parceria entrou em um período de pausa, motivado pela mudança de Felipe Raizer para Portugal e de Juliana Amorim para a Espanha — cada um seguindo, individualmente, trajetórias sólidas nas áreas de produção cultural, audiovisual e educação.",
      story3Before:
        "Atualmente, a parceria A+R atua na criação, organização e realização de projetos culturais, exposições, formações profissionais e produções audiovisuais, além de criações interativas sob medida, reunindo, em um mesmo projeto, a experiência acumulada por ",
      story3Between: " e ",
      story3After: " ao longo de mais de 15 anos.",
      mission: "Missão",
      missionText:
        "Promover a cultura, a educação e a comunicação por meio da criação e realização de projetos, eventos e produções audiovisuais que valorizem experiências transformadoras, integrem pessoas e ampliem o alcance de iniciativas artísticas e institucionais.",
      projectLink: "Projeto Zonas de Transição",
    },
    labirintus: {
      kicker: "02 — Coletivo de Arte",
      nameLine1: "Grupo",
      nameLine2: "Labirintus",
      membersLabel: "Integrantes Fixos",
      members: [
        "Lúcia Leão — líder",
        "Felipe Raizer",
        "Dânica Machado",
        "Juliana Amorim",
        "Tania Regina da Silva",
        "Eduardo Felipe Weinhardt Pires",
        "Paula Mayumi Fonseca",
        "Flávia de Paiva Coelho",
      ],
      intro:
        "O Grupo Labirintus é uma extensão do Grupo de Pesquisa Interlab21_CCM, formado por profissionais das artes, comunicação, arquitetura, filosofia e curadoria.",
      practice:
        "Atua de forma colaborativa, em sintonia com princípios de escuta ativa, pesquisa-criação e engajamento territorial.",
      quote:
        '"Nossa tapeçaria é herdeira de Ariadne e, com ela, buscamos compreender e construir sentidos plurais."',
      manifestoCta: "Ler Manifesto",
    },
    manifesto: {
      kicker: "Manifesto",
      paragraphs: [
        { text: "Somos o Grupo Labirintus.", variant: "headline" },
        { text: "Labirintus é travessia.", variant: "headline-italic" },
        {
          text: "É processo, inquietude e reencantamento do existir.",
          variant: "lyric",
        },
        {
          text: "É o desejo de escavar sentidos, de abrir brechas no cimento duro da indiferença.",
          variant: "body",
        },
        {
          text: "Caminhamos por entre as camadas do cotidiano, onde o ambiente grita por entre abandonos, sobras, ruinas e silêncios. Vamos em busca de derivas, valorizamos os imprevistos, os movimentos e a reinvenção.",
          variant: "body",
        },
        {
          text: "Nossa luta é inspirada nos direitos e na diminuição das desigualdades.",
          variant: "lyric",
        },
        {
          text: "Não buscamos saídas fáceis, nem respostas prontas. Nossa tapeçaria é herdeira de Ariadne e, com ela, buscamos compreender e construir sentidos plurais.",
          variant: "body",
        },
        {
          text: "Nosso interesse é promover diálogos, criar situações de encontros. Em nossos projetos, visamos a justiça social, a luta pelos direitos, o enfrentamento da crise climática a educação e a saúde para todos. Procuramos abrir espaços para a escuta dos invisibilizados, para as histórias de vida e as poéticas da ocupação. Para isso, mapeamos desejos, espaços, temporalidades e geologias.",
          variant: "body",
        },
        {
          text: "Nossas práticas conjugam desenhos, escritas, fotografias, documentos e audiovisuais, instalações, esculturas, jogos, colagens, assemblages, remixagens e arte generativa.",
          variant: "body",
        },
        {
          text: "Vasculhamos dobras do descaso, corredores cegos onde a vida foi esquecida.",
          variant: "lyric",
        },
        {
          text: "Nosso caminhar desvela territórios de abandonos — não como fim, mas como ponto de partida de diálogos e mudanças.",
          variant: "body",
        },
        {
          text: "Nossas poéticas são construídas em camadas estéticas, éticas e políticas e nossos movimentos buscam o descortinar de dimensões invisibilizadas.",
          variant: "body",
        },
        { text: "Acreditamos na estética como potência crítica.", variant: "lyric" },
        {
          text: "Na arte como possibilidade de desorientação produtiva.",
          variant: "lyric",
        },
        {
          text: "Na sensibilidade como gesto político. E na educação como um caminho a ser vivido coletivamente.",
          variant: "lyric",
        },
        {
          text: "Nossa força reside na esperança de transformar, de transmutar e de encontrar o que vibra esquecido, abandonado.",
          variant: "body",
        },
        { text: "Somos o Grupo Labirintus.", variant: "headline" },
        { text: "Labirintus é travessia.", variant: "headline-italic" },
      ],
      footnote:
        "*O Grupo Labirintus é uma extensão do Grupo de Pesquisa Interlab21_CCM, formado por profissionais das artes, comunicação, arquitetura, filosofia e curadoria. Atua de forma colaborativa, em sintonia com princípios de escuta ativa, pesquisa-criação e engajamento territorial.",
      scrollHint: "Role para ler",
    },
    file: {
      kicker: "02.2 — Seleção Internacional 2026",
      title: "Micélio",
      selectedBefore: "O Grupo Labirintus foi um dos ",
      selectedCount: "4 grupos brasileiros",
      selectedMid: " selecionados na categoria ",
      selectedCategory: "LED Show",
      selectedAfter:
        " do FILE — Festival Internacional de Linguagem Eletrônica 2026.",
      workTitle: '"Micélio"',
      displayBefore:
        " será exibido na fachada do Edifício FIESP, Avenida Paulista — o maior painel de LED de artes digitais da América Latina — ao lado de ",
      displayArtists: "18 coletivos e artistas de todo o mundo.",
      displayMid: " As apresentações ocorrem diariamente entre ",
      displayDates: "agosto e outubro de 2026.",
      groupName: "Grupo Labirintus",
      teaserAlt: "Micélio — video arte do Grupo Labirintus",
      posterAlt: "FILE 2026 — Electronic Language International Festival",
    },
    synopsis: {
      kicker: "02.3 — Sinopse da Obra",
      title: "Micélio",
      p1Before:
        "Nesta obra, a cidade é o substrato em decomposição. O processo de captura fotográfica atua como as ",
      p1Hyphae: "hifas",
      p1After:
        " — os filamentos dos fungos —, explorando as texturas urbanas para extrair dados. Essas imagens não são armazenadas como arquivos estáticos, mas convertidas em um banco de dados visual dinâmico, que opera como uma rede micelial digital.",
      p2Before:
        "Assim como os fungos digerem a matéria fora de seus corpos para absorvê-la, ",
      p2Title: "Micélio",
      p2After:
        ' "digere" as imagens da cidade — desconstruindo concreto, luz e asfalto — para reorganizá-las em novas topografias. O referente original desaparece, dando lugar a um emaranhado de linhas e fluxos que pulsam com uma inteligência descentralizada.',
      p3: "A obra convida o espectador a visualizar uma fabulação do invisível: o fluxo de informação que sustenta a vida urbana, tal qual o micélio sustenta a floresta. O que era dado torna-se nutriente estético; estruturas lineares tornam-se correntes de crescimento e expansão.",
      quote:
        '"Uma celebração da interconectividade, onde a tecnologia revela a natureza simbiótica e fluida do espaço que habitamos."',
      imageAlt: "Micélio — filamentos neon",
    },
    interlab: {
      kicker: "03 — Grupo de Pesquisa",
      name: "InterLab21CCM",
      program: "PUC-SP · Programa de Pós-Graduação em Comunicação e Semiótica",
      p1Before: "O Grupo InterLab21CCM, liderado pela ",
      p1Lead: "Prof. Dra. Lucia Leão",
      p1After:
        ", é dedicado ao desenvolvimento de investigações na interface entre comunicação, cultura, educação, política, divulgação científica, saúde e artes. Com atuação interdisciplinar e colaborativa, o grupo articula pesquisa, criação e circulação de conhecimento.",
      p2Before: "Sua trajetória tem início em 1999, com o Grupo de Estudos InterLab: ",
      p2Title: "Labirintos do Pensamento Contemporâneo",
      p2After:
        ", consolidando-se com reconhecimento institucional na PUC-SP e credenciamento no CNPq.",
      p3: "Ao longo de sua história, o grupo mantém-se como espaço de pensamento, colaboração e invenção, contribuindo de forma relevante para o campo da comunicação e da cultura.",
      tags: [
        "Cibercultura",
        "Hipermídia",
        "Imaginário",
        "Novas Mídias",
        "Arte Digital",
        "Pesquisa-Criação",
        "Ecologia",
        "Ecosofia",
      ],
      publications: "Produção Editorial de Referência",
      books: [
        "Processos do Imaginário",
        "O Labirinto da Hipermídia",
        "O chip e o caleidoscópio",
        "Derivas: cartografias do ciberespaço",
        "Cibercultura 2.0",
        "A Estética do Labirinto",
        "InterLab: Labirintos do Pensamento Contemporâneo",
      ],
    },
    events: {
      kicker: "03.2 — Realizações",
      title: "Encontros & Eventos",
      years: "2013–2026",
      photos: [
        "Conjugando Saberes — Alexandre Heberte — 2026",
        "Conjugando Saberes — Kleiton Bassi — 2026",
        "Novas Materialidades na Cadeia Produtiva da Arte — 2026",
        "VI Encontro de Pesquisa CCM_InterLab21 — 2021",
        "Encontro de Pesquisa CCM-InterLab21 — Narrativas Políticas — 2023",
        "Compós 2021 — 30º Encontro Anual — PUC-SP",
        "Aula Magna — Ryuta Imafuku — 2020",
        "Aula Magna — Valentina Bulo — 2020",
        "CreativeTime Summit 2018 — Sobre Arquipélagos e Outros Imaginários",
      ],
    },
  },
  en: {
    meta: {
      title: "Portfolios and Missions",
      description:
        "A cultural incubation project that brings together academic research, participatory creation in public schools for young people, adults, and elders, and a public showing for the community.",
    },
    header: {
      siteName: "Portfolios & Missions",
    },
    nav: {
      slides: [
        "Home",
        "A+R Produções",
        "Grupo Labirintus",
        "Manifesto",
        "FILE 2026 · Micélio",
        "Micélio · Synopsis",
        "InterLab21CCM",
        "Events",
      ],
    },
    bio: {
      eyebrow: "Biography",
      close: "Close biography",
      siteLabel: "Site:",
      felipe: [
        {
          type: "text",
          value:
            "Felipe Raizer has established himself as a visual artist, researcher, and educator, currently pursuing a doctorate in Communication and Semiotics (PUC-SP), where he is part of research groups investigating the dynamics of urban transformation, abandonment in cities, and artistic-communicational processes guided by ecological thinking and aimed at sensitive, critical creations for crises of climate urgency. In his artistic trajectory, he has held solo exhibitions in Portugal and taken part in more than 25 group shows at institutions and galleries in Brazil and Europe. Throughout his career he has received important grants and awards, including the Funarte Visual Arts Prize (2011), a CAPES master’s grant (2011), an Erasmus+ grant from the University of Lisbon, carried out in Palma de Mallorca, Spain (2019), and more recently a CNPq doctoral grant (2024–2028).",
        },
        { type: "break" },
        { type: "text", value: "Site: " },
        { type: "link", href: FELIPE_SITE, label: "feliperaizer.art" },
      ],
      juliana: [
        {
          type: "text",
          value:
            "Juliana Amorim has completed more than 35 audiovisual and videomapping projects in Brazil and Europe, including content production and projection for the ",
        },
        {
          type: "link",
          href: RIO_OPENING,
          label: "Opening Ceremony of the Rio 2016 Olympic Games",
        },
        { type: "text", value: " (Rio de Janeiro, 2016); " },
        { type: "link", href: PEDRA, label: "“Pedra das Culturas”" },
        {
          type: "text",
          value:
            ", with Fernando Salis and Santander sponsorship (Rio de Janeiro, 2014); the opening projection of the Military World Games (Rio de Janeiro, 2011); the projection on ",
        },
        { type: "link", href: CRISTO, label: "Christ the Redeemer" },
        {
          type: "text",
          value:
            ", awarded at Cannes Lions and the Clio Awards (Rio de Janeiro, 2010); production coordination at Batuque Filmes (Luanda, Angola, 2015), with advertising work and pre-production of a documentary for the World Bank; audiovisual production coordination for Style Out Loud (Lisbon, Portugal, 2018); and Mythologica at Galeria Mutuo (Barcelona, 2018). More recently, she expanded her practice into design and technology, creating and managing digital products.",
        },
      ],
    },
    cover: {
      kicker: "Cultural Producers of the Zonas de Transição Project",
      title: "Portfolios",
      subtitle: "& Missions",
      explore: "Explore",
    },
    ar: {
      kicker: "01 — Cultural Producer",
      name: "A+R",
      subtitleLine1: "Cultural",
      subtitleLine2: "Productions",
      direction: "Direction",
      directors: [
        "Felipe Raizer Moreira",
        "Juliana do Nascimento Santos Amorim",
      ],
      since: "Since",
      sinceYear: "2015",
      story1:
        "A+R Produções Culturais was founded in 2015 as a partnership between Felipe Raizer and Juliana Amorim. As a company, A+R’s first major project was producing video, projection, and content for the opening ceremony of the Rio 2016 Olympic Games.",
      story2:
        "Soon after, the partnership entered a pause, as Felipe Raizer moved to Portugal and Juliana Amorim to Spain — each pursuing, individually, solid paths in cultural production, audiovisual work, and education.",
      story3Before:
        "Today, the A+R partnership creates, organizes, and carries out cultural projects, exhibitions, professional training, and audiovisual productions, as well as custom interactive works, bringing together in a single project the experience gathered by ",
      story3Between: " and ",
      story3After: " over more than 15 years.",
      mission: "Mission",
      missionText:
        "To promote culture, education, and communication through the creation and realization of projects, events, and audiovisual productions that value transformative experiences, bring people together, and expand the reach of artistic and institutional initiatives.",
      projectLink: "Zonas de Transição Project",
    },
    labirintus: {
      kicker: "02 — Art Collective",
      nameLine1: "Grupo",
      nameLine2: "Labirintus",
      membersLabel: "Core Members",
      members: [
        "Lúcia Leão — lead",
        "Felipe Raizer",
        "Dânica Machado",
        "Juliana Amorim",
        "Tania Regina da Silva",
        "Eduardo Felipe Weinhardt Pires",
        "Paula Mayumi Fonseca",
        "Flávia de Paiva Coelho",
      ],
      intro:
        "Grupo Labirintus is an extension of the Interlab21_CCM Research Group, made up of professionals from the arts, communication, architecture, philosophy, and curatorship.",
      practice:
        "It works collaboratively, in keeping with principles of active listening, research-creation, and territorial engagement.",
      quote:
        "“Our tapestry is heir to Ariadne, and with her we seek to understand and build plural meanings.”",
      manifestoCta: "Read Manifesto",
    },
    manifesto: {
      kicker: "Manifesto",
      paragraphs: [
        { text: "We are Grupo Labirintus.", variant: "headline" },
        { text: "Labirintus is a crossing.", variant: "headline-italic" },
        {
          text: "It is process, restlessness, and the re-enchantment of being.",
          variant: "lyric",
        },
        {
          text: "It is the desire to excavate meanings, to open cracks in the hard cement of indifference.",
          variant: "body",
        },
        {
          text: "We walk through the layers of everyday life, where the environment cries out amid abandonment, leftovers, ruins, and silences. We seek drifts, we value the unforeseen, movement, and reinvention.",
          variant: "body",
        },
        {
          text: "Our struggle is inspired by rights and by the reduction of inequalities.",
          variant: "lyric",
        },
        {
          text: "We do not seek easy exits or ready-made answers. Our tapestry is heir to Ariadne, and with her we seek to understand and build plural meanings.",
          variant: "body",
        },
        {
          text: "Our interest is to foster dialogue and create situations of encounter. In our projects we aim for social justice, the struggle for rights, confronting the climate crisis, and education and health for all. We seek to open spaces for listening to those made invisible, for life stories and the poetics of occupation. To that end, we map desires, spaces, temporalities, and geologies.",
          variant: "body",
        },
        {
          text: "Our practices bring together drawings, writings, photographs, documents and audiovisuals, installations, sculptures, games, collages, assemblages, remixes, and generative art.",
          variant: "body",
        },
        {
          text: "We search the folds of neglect, blind corridors where life was forgotten.",
          variant: "lyric",
        },
        {
          text: "Our walking unveils territories of abandonment — not as an end, but as a starting point for dialogue and change.",
          variant: "body",
        },
        {
          text: "Our poetics are built in aesthetic, ethical, and political layers, and our movements seek to unveil dimensions that have been made invisible.",
          variant: "body",
        },
        {
          text: "We believe in aesthetics as a critical force.",
          variant: "lyric",
        },
        {
          text: "In art as a possibility of productive disorientation.",
          variant: "lyric",
        },
        {
          text: "In sensitivity as a political gesture. And in education as a path to be lived collectively.",
          variant: "lyric",
        },
        {
          text: "Our strength lies in the hope of transforming, of transmuting, and of finding what still vibrates, forgotten, abandoned.",
          variant: "body",
        },
        { text: "We are Grupo Labirintus.", variant: "headline" },
        { text: "Labirintus is a crossing.", variant: "headline-italic" },
      ],
      footnote:
        "*Grupo Labirintus is an extension of the Interlab21_CCM Research Group, made up of professionals from the arts, communication, architecture, philosophy, and curatorship. It works collaboratively, in keeping with principles of active listening, research-creation, and territorial engagement.",
      scrollHint: "Scroll to read",
    },
    file: {
      kicker: "02.2 — International Selection 2026",
      title: "Micélio",
      selectedBefore: "Grupo Labirintus was one of ",
      selectedCount: "4 Brazilian groups",
      selectedMid: " selected in the ",
      selectedCategory: "LED Show",
      selectedAfter:
        " category of FILE — Electronic Language International Festival 2026.",
      workTitle: "“Micélio”",
      displayBefore:
        " will be shown on the facade of the FIESP Building on Avenida Paulista — the largest LED panel for digital arts in Latin America — alongside ",
      displayArtists: "18 collectives and artists from around the world.",
      displayMid: " Screenings take place daily between ",
      displayDates: "August and October 2026.",
      groupName: "Grupo Labirintus",
      teaserAlt: "Micélio — video art by Grupo Labirintus",
      posterAlt: "FILE 2026 — Electronic Language International Festival",
    },
    synopsis: {
      kicker: "02.3 — Work Synopsis",
      title: "Micélio",
      p1Before:
        "In this work, the city is the decomposing substrate. The photographic capture process acts like ",
      p1Hyphae: "hyphae",
      p1After:
        " — the filaments of fungi — exploring urban textures to extract data. These images are not stored as static files, but converted into a dynamic visual database that operates as a digital mycelial network.",
      p2Before:
        "Just as fungi digest matter outside their bodies in order to absorb it, ",
      p2Title: "Micélio",
      p2After:
        " “digests” images of the city — deconstructing concrete, light, and asphalt — to reorganize them into new topographies. The original referent disappears, giving way to a tangle of lines and flows that pulse with a decentralized intelligence.",
      p3: "The work invites the viewer to visualize a fabulation of the invisible: the flow of information that sustains urban life, just as mycelium sustains the forest. What was data becomes aesthetic nutrient; linear structures become currents of growth and expansion.",
      quote:
        "“A celebration of interconnectivity, where technology reveals the symbiotic and fluid nature of the space we inhabit.”",
      imageAlt: "Micélio — neon filaments",
    },
    interlab: {
      kicker: "03 — Research Group",
      name: "InterLab21CCM",
      program: "PUC-SP · Graduate Program in Communication and Semiotics",
      p1Before: "The InterLab21CCM Group, led by ",
      p1Lead: "Prof. Dr. Lucia Leão",
      p1After:
        ", is dedicated to research at the interface of communication, culture, education, politics, science communication, health, and the arts. Working in an interdisciplinary and collaborative way, the group brings together research, creation, and the circulation of knowledge.",
      p2Before:
        "Its history begins in 1999 with the InterLab Study Group: ",
      p2Title: "Labyrinths of Contemporary Thought",
      p2After:
        ", later consolidating with institutional recognition at PUC-SP and accreditation with CNPq.",
      p3: "Throughout its history, the group has remained a space of thought, collaboration, and invention, contributing significantly to the fields of communication and culture.",
      tags: [
        "Cyberculture",
        "Hypermedia",
        "Imaginary",
        "New Media",
        "Digital Art",
        "Research-Creation",
        "Ecology",
        "Ecosophy",
      ],
      publications: "Key Editorial Production",
      books: [
        "Processos do Imaginário",
        "O Labirinto da Hipermídia",
        "O chip e o caleidoscópio",
        "Derivas: cartografias do ciberespaço",
        "Cibercultura 2.0",
        "A Estética do Labirinto",
        "InterLab: Labirintos do Pensamento Contemporâneo",
      ],
    },
    events: {
      kicker: "03.2 — Activities",
      title: "Meetings & Events",
      years: "2013–2026",
      photos: [
        "Conjugando Saberes — Alexandre Heberte — 2026",
        "Conjugando Saberes — Kleiton Bassi — 2026",
        "New Materialities in the Art Production Chain — 2026",
        "6th CCM_InterLab21 Research Meeting — 2021",
        "CCM-InterLab21 Research Meeting — Political Narratives — 2023",
        "Compós 2021 — 30th Annual Meeting — PUC-SP",
        "Inaugural Lecture — Ryuta Imafuku — 2020",
        "Inaugural Lecture — Valentina Bulo — 2020",
        "CreativeTime Summit 2018 — On Archipelagos and Other Imaginaries",
      ],
    },
  },
};
