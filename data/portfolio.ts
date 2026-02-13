import { Code2, Database, Layout, Server, Terminal } from "lucide-react";

export const PROFILE = {
    name: "Maria Vivanco",
    role: "Desarrolladora Full Stack | .NET",
    bio: "Especializado en construir arquitecturas robustas con Spring Boot y .NET, y experiencias de usuario fluidas. Capaz de adaptarme a cualquier stack moderno (Angular, React/Next.js).",
    socials: {
        github: "https://github.com/Fernanda-cy",
        linkedin: "https://www.linkedin.com/in/fernanda-vivanco-2044053a4/",
        email: "mailto:fernandavivancoarone@gmail.com"
    },
    cv: "/cv.pdf",
    image: "/images/yoGPT.png"
};

export const EXPERIENCE = [
    {
        company: "Empresa Tecnológica",
        role: "Desarrollador Full Stack Senior",
        period: "2023 - Presente",
        description: "Liderazgo técnico en proyectos de migración a microservicios. Implementación de CI/CD pipelines y mentoring de desarrolladores junior."
    },
    {
        company: "Startup Innovadora",
        role: "Desarrollador Backend",
        period: "2021 - 2023",
        description: "Diseño y desarrollo de APIs RESTful de alto rendimiento usando .NET Core. Optimización de consultas SQL reduciendo tiempos de respuesta en un 40%."
    }
];

export const SKILLS = [
    { category: "Backend", items: ["Java", "Spring Boot", "C# .NET"], icon: Server },
    { category: "Frontend", items: ["Angular", "React", "JavaScript", "Next.js", "Tailwind CSS", "Bootstrap", "HTML", "CSS"], icon: Layout },
    { category: "Database", items: ["SQL Server", "MySQL", "MongoDB", "SQL lite"], icon: Database },
    { category: "Tools", items: ["Git", "Postman", "Docker"], icon: Terminal },
];

export const PROJECTS = [
    {
        title: "FinanzasPersonales",
        description: "Sistema integral para control de gastos e ingresos. Implementa seguridad con JWT y dashboards interactivos.",
        tech: ["Java", "Spring Boot", "Angular", "Tailwind CSS", "MySQL"],
        github: "https://github.com/Fernanda-cy/FinanzasPersonales",
        demo: null,
        highlight: "Arquitectura RESTful segura",
        image: "/images/finanzas.png"
    },
    {
        title: "ReservaViajes",
        description: "Plataforma de gestión de reservas en tiempo real. Enfocada en la integridad transaccional y optimización de consultas.",
        tech: [".NET Framework", "C#", "SQL Server", "ASP.NET MVC", "Tailwind CSS"],
        github: "https://github.com/Fernanda-cy/ReservaViajes",
        demo: null,
        highlight: "Optimización de SQL y uso de procedimientos almacenados",
        image: "/images/viajes.png"
    },
    {
        title: "GestionEstudiantes",
        description: "CRUD basico para la gestion de estudiantes",
        tech: [".NET Core", "C#", "SQL Server", "ASP.NET MVC", "Tailwind CSS"],
        github: "https://github.com/Fernanda-cy/GestionEstudiante",
        demo: null,
        highlight: "Uso de patrones de diseño",
        image: "/images/estudiante.png"
    }
];