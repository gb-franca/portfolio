const CONFIG = {
    email: "gabrielfranca08@gmail.com", // Atualize com seu e-mail real
    github: "https://github.com/gb-franca",
    linkedin: "https://www.linkedin.com/in/gabriel-fran%C3%A7a-628074228/" // Atualize com seu LinkedIn
};

const I18N = {
    pt: {
    // Apresentação
    availability: "Aberto a oportunidades",
    role: "Engenheiro de Software",
    tagline: "Curioso por natureza, encontrei na programação uma forma de transformar ideias em realidade.",

    // Navegação
    nav_about: "01. Sobre",
    nav_exp: "02. Experiência",
    nav_projects: "03. Projetos",
    nav_stack: "04. Stack",
    nav_highlights: "05. Destaques",

    // Ações
    copy_email: "Copiar e-mail",
    copied: "Copiado!",
    press_cmd: "Comandos",
    theme_light: "Tema claro",
    theme_dark: "Tema escuro",
    language_action: "English",

    // Sobre
    sec_about: "01. Sobre",

    about_p: "Estudo Tecnologia da Informação na UFRN e faço estágio em Engenharia de Software no Hospital Universitário Onofre Lopes (HUOL/EBSERH).",

    about_p2: "Gosto de entender como as pessoas trabalham e descobrir onde uma mudança no sistema pode facilitar o dia a dia de quem o usa.",

    metric_desc: "Secretário do Capítulo Estudantil da IEEE Computer Society na UFRN.",

    // Interesses pessoais
    hobbies_title: "Fora do código",
    hobby_1: "Games",
    hobby_2: "Cultura geek",
    hobby_3: "Esportes",
    hobby_4: "Café e boa comida",

    // Experiência
    sec_exp: "02. Experiência",
    technologies_label: "Tecnologias utilizadas",

    // Projetos
    sec_projects: "03. Projetos",
    filter_all: "Todos",

    // Stack
    sec_stack: "04. Stack",

    // Destaques
    sec_highlights: "05. Destaques",
    highlight_view_event: "Conhecer evento",

    // Modal de projetos
    modal_problem: "Problema",
    modal_contribution: "Minha contribuição",
    modal_arch: "Arquitetura da solução",
    modal_results: "Resultados e aprendizados",
    modal_view_code: "Ver no GitHub",
    modal_view_site: "Acessar site",

    // Rodapé
    footer_text: "Desenvolvido por Gabriel França com HTML, CSS, JavaScript e algumas xícaras de café. ☕"
    },

   en: {
    // Introduction
    availability: "Open to opportunities",
    role: "Software Engineer",
    tagline: "Curious by nature, I found in programming a way to bring ideas to life.",

    // Navigation
    nav_about: "01. About",
    nav_exp: "02. Experience",
    nav_projects: "03. Projects",
    nav_stack: "04. Tech Stack",
    nav_highlights: "05. Highlights",

    // Actions
    copy_email: "Copy email",
    copied: "Copied!",
    press_cmd: "Commands",
    theme_light: "Light mode",
    theme_dark: "Dark mode",
    language_action: "Português",

    // About
    sec_about: "01. About",

    about_p: "I'm studying Information Technology at UFRN and working as a Software Engineering Intern at Hospital Universitário Onofre Lopes (HUOL/EBSERH).",

    about_p2: "I enjoy understanding how people work and finding ways to make their everyday tasks easier through software.",

    metric_desc: "Secretary of the IEEE Computer Society Student Branch Chapter at UFRN.",

    // Personal interests
    hobbies_title: "Beyond the code",
    hobby_1: "Gaming",
    hobby_2: "Geek culture",
    hobby_3: "Sports",
    hobby_4: "Coffee and good food",

    // Experience
    sec_exp: "02. Experience",
    technologies_label: "Technologies used",

    // Projects
    sec_projects: "03. Projects",
    filter_all: "All",

    // Tech Stack
    sec_stack: "04. Tech Stack",

    // Highlights
    sec_highlights: "05. Highlights",
    highlight_view_event: "View event",

    // Project modal
    modal_problem: "The problem",
    modal_contribution: "My contribution",
    modal_arch: "Solution architecture",
    modal_results: "Results and lessons learned",
    modal_view_code: "View on GitHub",
    modal_view_site: "Visit website",

    // Footer
    footer_text: "Built by Gabriel França with HTML, CSS, JavaScript, and a few cups of coffee. ☕"
    }
};

const EXPERIENCES = [
    {
        date: "Out 2026 – Atual",
        role: {
            pt: "Estagiário de Engenharia de Software",
            en: "Software Engineering Intern"
        },
        org: "Hospital Universitário Onofre Lopes · EBSERH",
        desc: {
            pt: "Atuo na manutenção e evolução do AGHU (Aplicativo de Gestão para Hospitais Universitários), principal sistema de gestão hospitalar do HUOL. Também desenvolvo e mantenho aplicações web internas voltadas à otimização dos processos administrativos dos setores do hospital, utilizando PHP e Laravel com arquitetura MVC.",

            en: "I work on the maintenance and enhancement of AGHU, HUOL's primary hospital management system. I also develop and maintain internal web applications designed to streamline administrative workflows across hospital departments, using PHP and Laravel with the MVC architectural pattern."
        },
        technologies: [
            "PHP",
            "Laravel",
            "MVC",
            "MySQL",
            "PostgreSQL"
        ]
    },

    {
        date: "Mai 2026 – Nov 2026",
        role: {
            pt: "UI/UX Designer",
            en: "UI/UX Designer"
        },
        org: "Projeto INICIA · STI/UFRN",
        desc: {
            pt: "Projetei interfaces para uma plataforma acadêmica desenvolvida em colaboração com a Superintendência de Tecnologia da Informação da UFRN. O projeto auxilia estudantes do BTI no planejamento semestral, reunindo informações sobre disciplinas, metodologias de ensino, critérios de avaliação e conteúdos multimídia produzidos pelos próprios professores.",

            en: "Designed interfaces for an academic platform developed in collaboration with UFRN's Information Technology Department (STI). The platform helps Information Technology students plan their semesters by providing access to course information, teaching methods, assessment criteria, and multimedia resources created by faculty members."
        },
        technologies: [
            "Figma",
            "UI Design",
            "UX Design",
            "Prototyping"
        ]
    },

    {
        date: "2025 – 2026",
        role: {
            pt: "Desenvolvedor Web Freelancer",
            en: "Freelance Web Developer"
        },
        org: "LAIRE · UFRN",
        desc: {
            pt: "Desenvolvi e publiquei três portais institucionais — LAIRE, RespiraSaúde e e-ASMA — utilizando WordPress e Elementor. Os projetos foram concebidos para ampliar o acesso a conteúdos científicos, materiais educativos e informações sobre saúde, aproximando a produção acadêmica da comunidade.",

            en: "Developed and launched three institutional websites — LAIRE, RespiraSaúde, and e-ASMA — using WordPress and Elementor. These projects aimed to expand access to scientific content, educational resources, and health information, bringing academic research closer to the community."
        },
        technologies: [
            "WordPress",
            "Elementor"
        ]
    }
];

const PROJECTS = [
    {
        id: "techx-natal-2026",
        title: "TechX Natal 2026",
        category: "Web",
        tags: ["Front-end", "Landing Page", "Vercel"],

        desc: {
            pt: "Site oficial do TechX Natal 2026, evento de tecnologia promovido pela IEEE Computer Society na UFRN, dedicado à interdisciplinaridade da Ciência de Dados.",

            en: "Official website for TechX Natal 2026, a technology event organized by the IEEE Computer Society at UFRN, exploring the interdisciplinary applications of Data Science."
        },

        problem: {
            pt: "A organização do TechX Natal 2026 precisava de um canal digital que centralizasse as informações do evento, fortalecesse sua divulgação e facilitasse o acesso dos participantes às atividades, aos benefícios e às informações de participação.",

            en: "The TechX Natal 2026 organizing team needed a digital platform to centralize event information, support promotional efforts, and provide participants with easy access to activities, benefits, and participation details."
        },

        solution: {
            pt: "Desenvolvi uma landing page alinhada à identidade visual do evento, estruturando as informações em seções que apresentam a proposta da edição, as atividades, os benefícios e as instituições parceiras. A interface foi pensada para proporcionar uma navegação intuitiva e destacar as principais oportunidades oferecidas aos participantes.",

            en: "I developed a landing page aligned with the event's visual identity, organizing content into sections covering the event's theme, activities, benefits, and partner institutions. The interface was designed to provide intuitive navigation and highlight the main opportunities available to participants."
        },

        arch: [
            "Web Interface",
            "Static Assets",
            "Vercel"
        ],

        github: null,
        website: "https://techxnatal.vercel.app/"
    }
];

const HIGHLIGHTS = [
    {
        id: "gorn-2026",
        title: "GO!RN 2026",
        type: "exhibition",
        role: {
            pt: "Expositor",
            en: "Exhibitor"
        },
        date: {
            pt: "2026",
            en: "2026"
        },
        location: "Natal, RN",
        image: "assets/img/highlights/GORN.jpeg",
        imagePosition: "center",
        imageAlt: {
            pt: "Gabriel França apresentando seu projeto no GO!RN 2026",
            en: "Gabriel França showcasing his project at GO!RN 2026"
        },
        desc: {
            pt: "Apresentei no GO!RN a solução desenvolvida com minha equipe durante o Hackathon do Sol, compartilhando com os visitantes do evento a proposta do projeto e os resultados alcançados durante a competição.",
            en: "Showcased the solution my team and I developed during Hackathon do Sol at GO!RN, presenting our project's concept and the results achieved during the competition to event attendees."
        },
        website: null
    },
    {
        id: "hackathon-do-sol-2026",
        title: "Hackathon do Sol 2026",
        type: "achievement",
        role: {
            pt: "Finalista",
            en: "Finalist"
        },
        date: {
            pt: "Junho de 2026",
            en: "June 2026"
        },
        location: "Natal, RN",
        image: "assets/img/highlights/finalista-hackton-sol.jpg",
        imagePosition: "center",
        imageAlt: {
            pt: "Participação no Hackathon do Sol 2026",
            en: "Participation in Hackathon do Sol 2026"
        },
        desc: {
            pt: "Cheguei ao Hackathon do Sol sem equipe e saí como finalista. Durante a competição, formei um time com pessoas que acabara de conhecer e, juntos, desenvolvemos uma solução tecnológica que ficou entre as finalistas do evento.",
            en: "I arrived at Hackathon do Sol without a team and left as a finalist. During the competition, I teamed up with people I had just met, and together we built a technology solution that reached the finals."
        },
        website: "https://hackathondosol.com.br/"
    },
    {
        id: "techx-natal-2026",
        title: "TechX Natal 2026",
        type: "community",
        role: {
            pt: "Mestre de cerimônias",
            en: "Master of Ceremonies"
        },
        date: {
            pt: "Maio de 2026",
            en: "May 2026"
        },
        location: "UFRN · Natal, RN",
        image: "assets/img/highlights/mestre-cerimonia.jpeg",
        imagePosition: "center",
        imageAlt: {
            pt: "Gabriel França como mestre de cerimônias do TechX Natal 2026",
            en: "Gabriel França hosting TechX Natal 2026"
        },
        desc: {
            pt: "Atuei como mestre de cerimônias do TechX Natal 2026, conduzindo dois dias de programação promovidos pela IEEE Computer Society. Também participei dos bastidores como desenvolvedor do site oficial do evento.",
            en: "Served as Master of Ceremonies at TechX Natal 2026, hosting two days of activities organized by the IEEE Computer Society. I also contributed behind the scenes as the developer of the event's official website."
        },
        website: "https://techxnatal.vercel.app/"
    },
    {
        id: "proeidi-ufrn",
        title: "proEIDI",
        type: "volunteering",
        role: {
            pt: "Monitor voluntário",
            en: "Volunteer Teaching Assistant"
        },
        date: {
            pt: "Março de 2025 – Junho 2026",
            en: "March 2025 – June 2026"
        },
        location: "UFRN · Natal, RN",
        image: "assets/img/highlights/monitor-proeidi.jpeg",
        imagePosition: "center",
        imageAlt: {
            pt: "Gabriel França atuando na inclusão digital de pessoas idosas no proEIDI",
            en: "Gabriel França supporting digital inclusion for older adults at proEIDI"
        },
        desc: {
            pt: "Atuei como monitor voluntário em um projeto de extensão da UFRN dedicado à inclusão digital de pessoas idosas, auxiliando no ensino de smartphones, computação e inteligência artificial, com foco na autonomia digital dos participantes.",
            en: "I was volunteer as a teaching assistant in a university outreach program at UFRN dedicated to digital inclusion for older adults, helping participants develop independence in using smartphones, computers, and artificial intelligence."
        },
        website: null
    }
];

const STACK = [
    {
        category: { pt: "Backend", en: "Backend" },
        items: [
            { name: "PHP" },
            { name: "Laravel" }
        ]
    },
    {
        category: { pt: "Front-end", en: "Front-end" },
        items: [
            { name: "HTML5" },
            { name: "CSS3" },
            { name: "JavaScript" }
        ]
    },
    {
        category: { pt: "Bancos de dados", en: "Databases" },
        items: [
            { name: "MySQL" },
            { name: "PostgreSQL" }
        ]
    },
    {
        category: { pt: "CMS & Portais", en: "CMS & Websites" },
        items: [
            { name: "WordPress" },
            { name: "Elementor" }
        ]
    },
    {
        category: { pt: "Design de produto", en: "Product design" },
        items: [
            { name: "Figma" },
            { name: "UI Design" },
            { name: "UX Design" },
            { name: "Prototyping" }
        ]
    },
    {
        category: { pt: "Práticas e arquitetura", en: "Practices and architecture" },
        items: [
            { name: "MVC" },
            { name: "Scrum" }
        ]
    },
    {
        category: { pt: "Ambiente e ferramentas", en: "Environment and tools" },
        items: [
            { name: "Git" },
            { name: "Linux/Ubuntu" }
        ]
    }
];
