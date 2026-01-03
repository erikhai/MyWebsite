import { useState, useRef } from "react";
import { User, Code, Briefcase } from "lucide-react";
import { technologies } from "../data/technologies";

const AboutCard = () => (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-500 h-full">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-secondary/50">
            <div className="w-3.5 h-3.5 rounded-full bg-destructive" />
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
            <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
            <span className="ml-4 font-mono text-base text-muted-foreground">about.md</span>
        </div>
        <div className="p-8 md:p-12 h-full">
            <div className="flex flex-col xl:flex-row gap-16 items-center">
                <div className="flex-shrink-0 mx-auto xl:mx-0 hidden md:block">
                    <div className="w-80 h-80 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/50 flex items-center justify-center glow-box group md:hover:scale-105 transition-transform duration-300">
                        <Briefcase className="w-40 h-40 text-primary md:group-hover:scale-110 transition-transform" />
                    </div>
                </div>
                <div className="space-y-6 text-muted-foreground leading-relaxed text-xl">
                    <p><span className="text-primary font-mono">{">"}</span> Hai! I'm a passionate software engineer who graduated from the University Of Sydney.</p>
                    <p><span className="text-primary font-mono">{">"}</span> I enjoy building solutions that makes a real difference.</p>
                    <p><span className="text-primary font-mono">{">"}</span> My experience spans web, mobile, and machine learning projects in collaborative, agile environments.</p>
                    <p><span className="text-primary font-mono">{">"}</span> When I am not coding, you can find me going for a run, hanging out with friends or watching movies.</p>
                </div>
            </div>
        </div>
    </div>
);

const TechCard = () => {
    const [hoveredTech, setHoveredTech] = useState<string | null>(null);
    return (
        <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-500 h-full">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-secondary/50">
                <div className="w-3.5 h-3.5 rounded-full bg-destructive" />
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
                <span className="ml-4 font-mono text-base text-muted-foreground">stack.md</span>
            </div>
            <div className="p-8 md:p-12 h-full">
                <h3 className="font-mono text-lg md:text-xl mb-8 text-primary flex items-center gap-3 whitespace-nowrap">
                    {"Technologies I work with"}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                    {technologies.map((tech, index) => (
                        <a
                            key={tech.name}
                            href={tech.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setHoveredTech(tech.name)}
                            onMouseLeave={() => setHoveredTech(null)}
                            className={`relative p-4 bg-secondary/50 border border-border rounded-xl font-mono text-xs transition-all duration-300 cursor-pointer group overflow-hidden block ${hoveredTech === tech.name
                                ? "border-primary/50 glow-box scale-105 bg-secondary"
                                : "hover:border-primary/30"
                                }`}
                            style={{ animationDelay: `${index * 20}ms` }}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent transition-opacity duration-300 ${hoveredTech === tech.name ? "opacity-100" : "opacity-0"}`} />
                            <div className="relative flex flex-col items-center gap-2 text-center">
                                <span className="text-xl group-hover:scale-110 transition-transform duration-300">{tech.icon}</span>
                                <span className={`transition-colors duration-300 ${hoveredTech === tech.name ? "text-primary" : "text-muted-foreground"}`}>{tech.name}</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const AboutSection = () => {
    // Desktop State
    const [activeTab, setActiveTab] = useState<"about" | "tech">("about");

    // Mobile State
    const [activeSlide, setActiveSlide] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const container = e.currentTarget;
        const scrollPosition = container.scrollLeft;
        const width = container.offsetWidth;
        // Calculate current slide index (0 or 1)
        const slideIndex = Math.round(scrollPosition / width);
        setActiveSlide(slideIndex);
    };

    const scrollToSlide = (index: number) => {
        if (scrollContainerRef.current) {
            const width = scrollContainerRef.current.offsetWidth;
            scrollContainerRef.current.scrollTo({ left: width * index, behavior: 'smooth' });
        }
    };

    return (
        <section id="about" className="min-h-screen flex items-center py-24 relative overflow-hidden bg-background text-foreground">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="flex items-center justify-center gap-4 mb-10 lg:mb-20">
                    <span className="text-primary font-bold text-4xl">01.</span>
                    <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
                </div>

                {/* DESKTOP: Tab Switcher */}
                <div className="hidden lg:flex items-center justify-center gap-4 mb-16">
                    <button
                        onClick={() => setActiveTab("about")}
                        className={`flex items-center gap-3 px-8 py-4 rounded-lg font-mono text-base transition-all ${activeTab === "about"
                            ? "bg-primary text-primary-foreground glow-box"
                            : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                            }`}
                    >
                        <User className="w-5 h-5" />
                        whoami
                    </button>
                    <button
                        onClick={() => setActiveTab("tech")}
                        className={`flex items-center gap-3 px-8 py-4 rounded-lg font-mono text-base transition-all ${activeTab === "tech"
                            ? "bg-primary text-primary-foreground glow-box"
                            : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                            }`}
                    >
                        <Code className="w-5 h-5" />
                        tech_stack
                    </button>
                </div>

                {/* DESKTOP: Content Area */}
                <div className="hidden lg:block max-w-7xl mx-auto">
                    {activeTab === "about" ? (
                        <div key="about" className="animate-fade-in"><AboutCard /></div>
                    ) : (
                        <div key="tech" className="animate-fade-in"><TechCard /></div>
                    )}
                </div>

                {/* MOBILE: Swipeable Content Area */}
                <div className="lg:hidden w-full">
                    {/* Horizontal Scroll Snap Container */}
                    <div
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        className="flex overflow-x-auto snap-x snap-mandatory pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    >
                        <div className="min-w-full snap-center px-1">
                            <AboutCard />
                        </div>
                        <div className="min-w-full snap-center px-1">
                            <TechCard />
                        </div>
                    </div>

                    {/* Page/Slide Indicators */}
                    <div className="flex justify-center items-center gap-3 mt-4">
                        <button
                            onClick={() => scrollToSlide(0)}
                            className={`h-2 rounded-full transition-all duration-300 ${activeSlide === 0 ? "bg-primary w-8" : "bg-primary/20 w-2"}`}
                            aria-label="View About Me"
                        />
                        <button
                            onClick={() => scrollToSlide(1)}
                            className={`h-2 rounded-full transition-all duration-300 ${activeSlide === 1 ? "bg-primary w-8" : "bg-primary/20 w-2"}`}
                            aria-label="View Tech Stack"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
