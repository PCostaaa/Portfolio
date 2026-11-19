/* ==========================================================================
   Translations
   English is written directly in index.html (default language, and what
   visitors without JavaScript see). Portuguese lives here, keyed by the
   element's data-i18n / data-i18n-attr key.

   The "en" block only holds strings that are set from JavaScript and
   therefore don't exist in the markup.
   ========================================================================== */

const TRANSLATIONS = {
    en: {
        "menu.open": "Open menu",
        "menu.close": "Close menu",
        "lang.switch": "Mudar para português",
        "copy.done": "Email address copied to clipboard",
    },

    pt: {
        // JavaScript-only strings
        "menu.open": "Abrir menu",
        "menu.close": "Fechar menu",
        "lang.switch": "Switch to English",
        "copy.done": "Endereço de email copiado",

        // Meta & global
        "meta.description":
            "Pedro Costa, Web Developer em Sintra, Portugal. WordPress, React, Next.js, Vue.js e design UI/UX — projetos, experiência e contacto.",
        "skip": "Saltar para o conteúdo",
        "logo.label": "Pedro Costa, voltar ao topo",
        "theme.toggle": "Alternar modo escuro",
        "cv.file": "./assets/docs/Pedro-Costa-CV-PT.pdf",

        // Navigation
        "nav.label": "Principal",
        "nav.about": "Sobre",
        "nav.experience": "Experiência",
        "nav.skills": "Competências",
        "nav.projects": "Projetos",
        "nav.design": "Design",
        "nav.contact": "Contacto",

        // Hero
        "hero.badge": "Disponível para novas oportunidades",
        "hero.lead":
            "Levo ideias desde protótipos em Figma até código front-end pronto para produção, com WordPress, React, Next.js e Vue.js.",
        "hero.cta": "Ver projetos",
        "hero.cv": "Descarregar CV",
        "hero.photoAlt": "Retrato de Pedro Costa",
        "hero.stackLabel": "Principais tecnologias",
        "socials.label": "Redes sociais",
        "socials.github": "Perfil no GitHub",
        "socials.linkedin": "Perfil no LinkedIn",
        "socials.behance": "Perfil no Behance",
        "socials.email": "Enviar-me um email",

        // About
        "about.eyebrow": "Fica a conhecer-me",
        "about.title": "Sobre mim",
        "about.photoAlt": "Pedro Costa a sorrir, de t-shirt branca",
        "about.expTitle": "Experiência",
        "about.expText": "Developer WordPress na ActiveMedia + 6 anos em telecomunicações",
        "about.eduTitle": "Formação",
        "about.eduText": "Curso de Web Development + 6 certificações Udemy",
        "about.langTitle": "Línguas",
        "about.langText": "Português (nativo), Inglês (C1)",
        "about.p1":
            "Sou web developer com experiência profissional em WordPress e projetos em React, Next.js e Vue.js, assegurando todo o fluxo desde a prototipagem em Figma até ao código front-end em produção. Dou importância aos pequenos detalhes que tornam uma interface clara, rápida e agradável de usar.",
        "about.p2":
            "Antes de entrar no desenvolvimento web, passei quase seis anos em infraestruturas de telecomunicações. Essa experiência deu-me uma forte disciplina, rigor e visão analítica, que hoje aplico na resolução eficiente de problemas de código e na otimização de sistemas.",

        // Experience
        "exp.eyebrow": "O meu percurso",
        "exp.title": "Experiência",
        "exp.work": "Profissional",
        "exp.job1.date": "ago 2026 — out 2026",
        "exp.job1.title": "Junior Developer (Freelancer)",
        "exp.job1.p1":
            "Desenvolvimento e manutenção integral de websites em WordPress: conversão de maquetes de Figma em blocos Gutenberg, criação de Custom Post Types e Taxonomias (ACF Pro) e desenvolvimento de child themes.",
        "exp.job1.p2":
            "Diagnóstico, refatoração de código e otimização de performance e estrutura (UX/UI) em projetos existentes de clientes.",
        "exp.job2.date": "nov 2024 — jun 2025",
        "exp.job2.title": "Pré-Oficial de Eletricista",
        "exp.job2.p1":
            "Gestão eficaz de tempo, conciliando trabalho técnico prático no terreno com estudo intensivo a tempo inteiro.",
        "exp.job3.date": "dez 2018 — jul 2024",
        "exp.job3.title": "Técnico de Telecomunicações",
        "exp.job3.p1":
            "Realização de diagnósticos técnicos avançados, documentação rigorosa e atendimento em ambientes de elevada pressão e prazos exigentes.",
        "exp.job3.p2":
            "Gestão autónoma de prioridades em infraestruturas críticas, com metodologias analíticas que hoje aplico diretamente à resolução de bugs e arquitetura de software.",
        "exp.education": "Formação e certificações",
        "exp.edu1.title": "Curso de Formação Profissional em Web Development",
        "exp.edu2.title": "Curso Técnico Profissional de Gestão de Equipamentos Informáticos",

        // Skills
        "skills.eyebrow": "Com o que trabalho",
        "skills.title": "Competências",
        "skills.backend": "Backend e Dados",
        "skills.prototyping": "Prototipagem",
        "skills.responsive": "Design Responsivo e Mobile-First",
        "skills.tools": "Ferramentas e Práticas",
        "skills.agile": "Metodologias Agile",
        "skills.ai": "IA",
        "skills.aiAssisted": "Desenvolvimento assistido por IA",

        // Projects
        "projects.eyebrow": "Trabalho recente",
        "projects.title": "Projetos",
        "projects.tech": "Tecnologias",
        "projects.live": "Demo ao vivo",
        "projects.github": "Ver no GitHub",
        "projects.demo": "Ver demo",
        "projects.oasis.alt": "Dashboard de administração do The Wild Oasis com estatísticas de reservas e gráfico de vendas",
        "projects.oasis.demoWebsite": "Demo do website",
        "projects.oasis.demoDashboard": "Demo do dashboard",
        "projects.oasis.kind": "Full-stack · Projeto de curso (Udemy)",
        "projects.oasis.desc":
            "Plataforma dupla — painel de administração e site de reservas — com backend sincronizado, autenticação segura e gestão de dados em tempo real.",
        "projects.oasis.dashboardCode": "Código do dashboard",
        "projects.oasis.websiteCode": "Código do website",
        "projects.contacts.cover": "Gestor de Contactos",
        "projects.contacts.kind": "Avaliação técnica",
        "projects.contacts.desc":
            "Aplicação de gestão de contactos entregue do zero a produto funcional e testado: autenticação, guardas de rota, validação de formulários e testes automatizados.",
        "projects.beats.alt": "Hero da landing page SF Beats com o título Beats that hit different",
        "projects.beats.kind": "Landing page · Produtor musical",
        "projects.beats.desc":
            "Landing page totalmente responsiva para um produtor musical, com catálogo de beats, detalhe de cada beat e uma secção de contacto protegida por login Google.",
        "projects.eventhive.alt": "Página inicial da plataforma de gestão de eventos Eventhive",
        "projects.eventhive.kind": "Full-stack · Projeto final de curso",
        "projects.eventhive.desc":
            "Sistema de gestão de eventos com login seguro, painel de administração, CRUD completo de eventos e carrinho de compras funcional para bilhetes.",

        // More projects
        "more.title": "Mais projetos",
        "more.intro": "Projetos de curso e de prática — todos com vídeo de demonstração.",
        "more.quiz.alt": "Ecrã inicial do React Quiz",
        "more.quiz.kind": "Projeto do curso de React",
        "more.quiz.desc":
            "Quiz interativo com perguntas cronometradas, acompanhamento de progresso e pontuação dinâmica, com o estado gerido através de useReducer e Context API.",
        "more.artist.alt": "Página inicial do website do artista musical",
        "more.artist.kind": "Caso prático do curso",
        "more.artist.title": "Website de Artista Musical",
        "more.artist.desc":
            "Website completo para um artista musical, com apresentação visual, elementos de e-commerce e promoção de eventos, com integração PHP.",
        "more.wp.alt": "Website do artista musical recriado em WordPress",
        "more.wp.title": "Artista Musical em WordPress",
        "more.wp.desc":
            "O mesmo website do artista musical recriado em WordPress com o editor Gutenberg, para praticar outra tecnologia.",
        "more.js.alt": "Pig Game, um jogo de dados para dois jogadores",
        "more.js.title": "Mini-projetos em JavaScript",
        "more.js.desc":
            "Três pequenos projetos focados em manipulação do DOM, gestão de eventos e estado de jogo: um jogo de adivinhar números, uma janela modal e um jogo de dados para dois jogadores.",
        "video.close": "Fechar vídeo",

        // Design (Behance)
        "design.eyebrow": "Design UX/UI",
        "design.title": "Trabalhos de design",
        "design.intro":
            "Casos de estudo em Figma — da investigação e moodboards a design systems e protótipos de alta fidelidade totalmente interligados, alguns levados até código funcional.",
        "design.view": "Ver no Behance",
        "design.liveSite": "Ver site",
        "design.profile": "Ver perfil completo no Behance",
        "design.tag.branding": "Identidade de marca",
        "design.nota.alt": "Catálogo de cursos da Nōta com pesquisa em destaque, filtros por categoria e cartões de cursos",
        "design.nota.kind": "Plataforma de aprendizagem · Design e desenvolvimento",
        "design.nota.desc":
            "Plataforma de aprendizagem desenhada em Figma e desenvolvida de raiz em React: pesquisa e filtros de cursos, leitor de vídeo com navegação entre aulas, quizzes com pontuação, acompanhamento de progresso e certificados de conclusão.",
        "design.grndflr.alt": "Logótipo GRNDFLR ao lado de um telemóvel com a página inicial da loja",
        "design.grndflr.kind": "Marca e UI/UX · WordPress",
        "design.grndflr.desc":
            "Projeto conceptual: identidade de marca, design system e interface de e-commerce responsiva para a GRNDFLR, uma marca fictícia de streetwear de Lisboa.",
        "design.pulse.alt": "Dashboard de analytics Pulse em dois ecrãs de portátil",
        "design.pulse.kind": "Dashboard de analytics SaaS",
        "design.pulse.desc":
            "Dashboard SaaS conceptual com design system completo: moodboard, guia de estilos, 14 componentes reutilizáveis e 7 ecrãs que cobrem toda a experiência do produto.",
        "design.wavground.alt": "Ecrãs da app Wavground: perfil de produtor e página inicial com beats em destaque",
        "design.wavground.kind": "Marketplace de beats · App mobile",
        "design.wavground.desc":
            "App mobile conceptual para compradores de beats e produtores independentes, com biblioteca de componentes completa, sistema de estilos e protótipo interativo.",

        // Contact & footer
        "contact.eyebrow": "Fala comigo",
        "contact.title": "Vamos construir algo juntos",
        "contact.intro":
            "Tens um projeto em mente, uma pergunta, ou só queres dizer olá? A minha caixa de email está sempre aberta.",
        "contact.copy": "Copiar endereço de email",
        "footer.label": "Rodapé",
        "footer.rights": "Todos os direitos reservados.",
    },
};
