const elementos = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right'
);

document.body.classList.add('reveal-loaded');

const observador = new IntersectionObserver( 
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isintersecting) {
                entrada.target.classList.add('show');

            observador.unobserve(entrada.target);
        }   
        }   );  
        },
    {         
        threshold: 0.15
    }

        );
       




const botaoContato = document.getElementById("botao-contato");

botaoContato.addEventListener("click", function () {
    const email = "hcaua781@gmail.com";
    const assunto = "Contato pelo portfólio";

    const linkGmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(assunto)}`;

    window.open(linkGmail, "_blank");
});



/* ==============================
   CONFIGURAÇÃO DOS PROJETOS
============================== */

const projects = [
    {
        number: "01",
        title: "Login Moderno",
        category: "todos",
        description:
            "Interface de login moderna e responsiva, com validação de formulário e efeitos visuais.",

        image: "imagens/login.png",
        imageAlt: "Prévia do site Login Moderno",

        technologies: ["HTML", "CSS", "JavaScript"],

        site: "https://SEU-LINK-DO-SITE.com",
        github: "https://github.com/chzinif?tab=repositories"
    },

    {
        number: "02",
        title: "Tela de login",
        category: "todos",
        description:
            "Aplicação de tela de login com validação de formulário, autenticação de usuário e design responsivo.",

        image: "imagens/financeiro.png",
        imageAlt: "Prévia do Controle Financeiro",

        technologies: ["HTML", "CSS", "JavaScript"],

        site: "https://chzinif.github.io/modern-login/",
        github: "https://github.com/chzinif?tab=repositories"
    },

    {
        number: "03",
        title: "LINKBIO",
        category: "todos",
        description:
            "aplicação para criar uma página de links personalizada, permitindo que os usuários compartilhem seus links favoritos em um único lugar.",

        image: "https://img.magnific.com/vetores-premium/icone-de-cadeia_1076610-26264.jpg?semt=ais_hybrid&w=740&q=80",
        imageAlt: "Prévia do projeto React",

        technologies: ["HTML", "CSS", "JavaScript"],

        site: "https://chzinif.github.io/GGLinks/",
        github: "https://github.com/chzinif?tab=repositories"
    }
];


/* ==============================
   ELEMENTOS DO HTML
============================== */

const projectsGrid = document.getElementById("projectsGrid");
const projectsEmpty = document.getElementById("projectsEmpty");
const filterButtons = document.querySelectorAll(".filter-btn");


/* ==============================
   VALIDAR LINKS 
============================== */

function isValidProjectLink(url) {
    try {
        const parsedUrl = new URL(url);

        return (
            parsedUrl.protocol === "https:" ||
            parsedUrl.protocol === "http:"
        );
    } catch {
        return false;
    }
}


/* ==============================
   CRIAR UM CARTÃO mODELO DE PROJETO
============================== */

function createProjectCard(project) {
    const card = document.createElement("article");

    card.className = "project-card";

    const technologies = project.technologies
        .map(technology => `
            <span class="tech-tag">
                ${technology}
            </span>
        `)
        .join("");

    const siteLink = isValidProjectLink(project.site)
        ? `
            <a
                class="project-link primary"
                href="${project.site}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir ${project.title}"
            >
                Ver projeto ↗
            </a>
        `
        : "";

    const githubLink = isValidProjectLink(project.github)
        ? `
            <a
                class="project-link"
                href="${project.github}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver código de ${project.title}"
            >
                Código-fonte ↗
            </a>
        `
        : "";

    card.innerHTML = `
        <div class="project-preview">

            <div class="browser-bar">
                <span class="browser-dot red"></span>
                <span class="browser-dot yellow"></span>
                <span class="browser-dot green"></span>

                <span class="browser-address">
                    ${project.title}
                </span>
            </div>

            <a
                class="project-image-link"
                href="${siteLink ? project.site : "#"}"
                ${siteLink ? 'target="_blank" rel="noopener noreferrer"' : ""}
                ${siteLink ? "" : 'aria-disabled="true"'}
                ${siteLink ? "" : 'tabindex="-1"'}
            >
                <img
                    class="project-image"
                    src="${project.image}"
                    alt="${project.imageAlt}"
                    loading="lazy"
                >
            </a>

        </div>

        <div class="project-content">

            <div class="project-topline">
                <span class="project-number">
                    / ${project.number}
                </span>

                <span class="project-category">
                    ${project.category}
                </span>
            </div>

            <h3 class="project-title">
                ${project.title}
            </h3>

            <p class="project-description">
                ${project.description}
            </p>

            <div class="project-techs">
                ${technologies}
            </div>

            <div class="project-actions">
                ${siteLink}
                ${githubLink}
            </div>

        </div>
    `;

    return card;
}


/* ==============================
   MOSTRAR PROJETOS
============================== */

function renderProjects(category = "todos") {
    const filteredProjects = category === "todos"
        ? projects
        : projects.filter(project =>
            project.technologies.includes(category)
        );

    projectsGrid.replaceChildren();

    filteredProjects.forEach(project => {
        const card = createProjectCard(project);
        projectsGrid.appendChild(card);
    });

    projectsEmpty.hidden = filteredProjects.length > 0;
}


/* ==============================
   FILTROS FUNCIONAIS
============================== */

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach(item => {
            const isActive = item === button;

            item.classList.toggle("active", isActive);
            item.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

        renderProjects(category);
    });
});


/* ==============================
   INICIAR A GALERIA
============================== */

renderProjects();



