import { Navigation } from "./components/navigation";
import { HeroSection } from "./components/hero";
import { AboutSection } from "./components/about";
import { ExperienceSection } from "./components/experience";
import { ProjectsSection } from "./components/projects";
import { Footer } from "./components/footer";

export default function App() {
    return (
        <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary/30">
            <Navigation />
            <HeroSection />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <Footer />
        </div>
    )
}
