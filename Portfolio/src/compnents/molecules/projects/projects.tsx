import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useFetch } from "../../../hooks/usefetch";
import { ProjectsStyled } from "./projects.styled";

type GitHubRepository = {
    id: number;
    name: string;
    html_url: string;
    description: string | null;
    language: string | null;
};

type FeaturedProject = {
    repositoryName: string;
    name: string;
    description: string;
    technologies: string[];
    preview: "cinema" | "weather" | "tasks" | "colors";
    image?: string;
};

const featuredProjects: FeaturedProject[] = [
    {
        repositoryName: "WallyWoodProject",
        name: "WallyWood",
        description: "A movie discovery project built with TypeScript.",
        technologies: ["TypeScript", "HTML", "SCSS"],
        preview: "cinema",
    },
    {
        repositoryName: "WeatherApp",
        name: "Weather App",
        description: "A JavaScript project for exploring current weather information.",
        technologies: ["JavaScript", "CSS", "HTML"],
        preview: "weather",
    },
    {
        repositoryName: "Todo-App",
        name: "Todo App",
        description: "A lightweight project for organizing everyday tasks.",
        technologies: ["HTML"],
        preview: "tasks",
    },
    {
        repositoryName: "Color-Generator",
        name: "Color Generator",
        description: "A TypeScript project for creating and exploring colors.",
        technologies: ["TypeScript", "CSS", "HTML"],
        preview: "colors",
    },
];

const filters = ["All projects", "TypeScript", "JavaScript"] as const;
type ProjectFilter = (typeof filters)[number];
const githubReposUrl =
    "https://api.github.com/users/clentdavecomendador-pixel/repos?per_page=100&sort=updated";

function Projects() {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All projects");
    const { apiData, isLoading, error } = useFetch<GitHubRepository[]>(githubReposUrl);
    const repositoriesByName = new Map(
        (apiData ?? []).map((repository) => [repository.name, repository] as const)
    );
    const projects = featuredProjects.flatMap((featuredProject) => {
        const repository = repositoriesByName.get(featuredProject.repositoryName);

        if (!repository) return [];

        const githubLanguage = repository.language;
        const additionalLanguage =
            githubLanguage && !featuredProject.technologies.includes(githubLanguage)
                ? [githubLanguage]
                : [];

        return [{
            ...featuredProject,
            id: repository.id,
            repositoryUrl: repository.html_url,
            description: featuredProject.description || repository.description || "",
            technologies: [...featuredProject.technologies, ...additionalLanguage],
        }];
    });
    const visibleProjects = projects.filter((project) =>
        activeFilter === "All projects" || project.technologies.includes(activeFilter)
    );

    return (
        <ProjectsStyled>
            <header className="intro">
                <p className="eyebrow">03 / MY PROJECTS</p>
                <h1>Ideas turned into experiences.</h1>
                <p className="summary">
                    A collection of web projects, creative experiments and the things I’ve learned along the way.
                </p>
            </header>

            <hr className="divider" />

            <div className="project-toolbar">
                <div className="filters" role="group" aria-label="Filter projects">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            className={activeFilter === filter ? "active" : ""}
                            aria-pressed={activeFilter === filter}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                <p className="project-count">
                    {String(visibleProjects.length).padStart(2, "0")} PROJECTS
                </p>
            </div>

            <div className="project-grid">
                {isLoading ? (
                    <p className="project-status">Loading projects...</p>
                ) : error ? (
                    <p className="project-status" role="alert">
                        Could not load projects: {error}
                    </p>
                ) : visibleProjects.length === 0 ? (
                    <p className="project-status">No featured projects were found on GitHub.</p>
                ) : visibleProjects.map((project) => (
                    <article className="project-card" key={project.name}>
                        <div
                            className={`project-preview project-preview--${project.preview}`}
                        >
                            {project.image && (
                                <img src={project.image} alt={`${project.name} preview`} />
                            )}
                            <a
                                className="preview-link"
                                href={project.repositoryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.name} GitHub repository`}
                            >
                                <span aria-hidden="true">↗</span>
                            </a>
                        </div>

                        <div className="project-content">
                            <h2>{project.name}</h2>
                            <p className="description">{project.description}</p>
                            <div className="project-meta">
                                <ul className="technologies" aria-label={`${project.name} technologies`}>
                                    {project.technologies.map((technology) => (
                                        <li key={technology}>{technology}</li>
                                    ))}
                                </ul>
                                <a
                                    className="project-link"
                                    href={project.repositoryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View project <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <section className="closing">
                <div>
                    <h2>Want to make something together?</h2>
                    <p>Let’s turn your next idea into a web experience.</p>
                </div>
                <NavLink to="/contact">Let’s Talk <span aria-hidden="true">→</span></NavLink>
            </section>
        </ProjectsStyled>
    );
}

export default Projects;
