export interface Project {
    id: number;
    title: string;
    description: string;
    banner: string;
    tags: string[];
    githubUrl?: string;
    status?: "In Progress" | "Planning" | "Completed";
}

export interface Experience {
    id: number;
    company: string;
    logo: string;
    position: string;
    duration: string;
    location: string;
    summary: string;
}

export interface Technology {
    name: string;
    icon: React.ReactNode;
    url: string;
}
