import { useState } from "react";
import { Github, Rocket, Clock, Code } from "lucide-react";
import { completedProjects, ongoingProjects } from "../data/projects";

export const ProjectsSection = () => {
    const [activeTab, setActiveTab] = useState<"completed" | "ongoing">("completed");

    return (
        <section id="projects" className="py-24 relative bg-background text-foreground">
            {/* Background Elements to match other sections */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="flex items-center justify-center gap-4 mb-16">
                    <span className="text-primary font-bold text-4xl">03.</span>
                    <h2 className="text-4xl md:text-5xl font-bold">Projects & Extracurriculars</h2>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center justify-center gap-2 mb-12">
                    <button
                        onClick={() => setActiveTab("completed")}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-all ${activeTab === "completed"
                            ? "bg-primary text-primary-foreground glow-box"
                            : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                            }`}
                    >
                        <Rocket className="w-4 h-4" />
                        Completed
                    </button>
                    <button
                        onClick={() => setActiveTab("ongoing")}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-all ${activeTab === "ongoing"
                            ? "bg-primary text-primary-foreground glow-box"
                            : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                            }`}
                    >
                        <Clock className="w-4 h-4" />
                        In Progress
                    </button>
                </div>

                {/* Projects Grid */}
                {activeTab === "completed" ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                        {completedProjects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:glow-box hover:-translate-y-2 duration-300"
                            >
                                {/* Banner */}
                                <div className={`h-40 ${project.banner} relative overflow-hidden`}>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="font-mono text-4xl font-bold text-foreground/10 group-hover:text-foreground/20 transition-colors select-none">
                                            {"</>"}
                                        </div>
                                    </div>
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-3 bg-secondary text-foreground rounded-lg hover:scale-110 transition-transform border border-border shadow-lg"
                                            aria-label="View GitHub Repo"
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-muted-foreground hover:text-primary transition-colors lg:hidden"
                                            aria-label="View on GitHub"
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                    </div>
                                    <p className="text-muted-foreground text-sm mb-4 lg:line-clamp-2 lg:group-hover:line-clamp-none leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 bg-secondary text-xs font-mono text-muted-foreground rounded border border-border/50"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto animate-fade-in">
                        {ongoingProjects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:glow-box"
                            >
                                {/* Banner */}
                                <div className={`h-32 ${project.banner} relative overflow-hidden`}>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Code className="w-12 h-12 text-foreground/10 group-hover:text-foreground/20 transition-colors" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-mono rounded-full border border-primary/20">
                                            {project.status}
                                        </span>
                                    </div>

                                    <p className="text-muted-foreground text-sm mb-4 lg:line-clamp-2 lg:group-hover:line-clamp-none leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 bg-secondary text-xs font-mono text-muted-foreground rounded border border-border/50"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
