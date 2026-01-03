import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { taglines } from "../data/taglines";

export const HeroSection = () => {
    const [currentText, setCurrentText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentTagline = taglines[currentIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (currentText.length < currentTagline.length) {
                    setCurrentText(currentTagline.slice(0, currentText.length + 1));
                } else {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                if (currentText.length > 0) {
                    setCurrentText(currentText.slice(0, -1));
                } else {
                    setIsDeleting(false);
                    setCurrentIndex((prev) => (prev + 1) % taglines.length);
                }
            }
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [currentText, currentIndex, isDeleting]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background text-foreground">



            {/* Floating Code Elements */}
            {/* Floating Code Elements */}
            <div className="absolute top-20 left-10 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none">
                {"function FirstLesson() {"}
            </div>
            <div className="absolute top-32 left-16 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "0.5s" }}>
                {"  console.log('Hello, World!');"}
            </div>
            <div className="absolute top-40 left-10 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "1s" }}>
                {"}"}
            </div>

            {/* Java Snippet (Bottom Right) */}
            <div className="absolute bottom-40 right-10 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "2s" }}>
                {"public void firstLesson() {"}
            </div>
            <div className="absolute bottom-28 right-16 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "2.5s" }}>
                {"  System.out.println(\"Hello, World!\");"}
            </div>
            <div className="absolute bottom-20 right-10 text-blue-200/50 font-mono text-lg animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "3s" }}>
                {"}"}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Name */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
                        <span className="text-muted-foreground font-normal">{"<"}</span>
                        <span className="text-muted-foreground font-normal">{"/"}</span>
                        <span className="gradient-text">Erik Hai</span>
                        <span className="text-muted-foreground font-normal">{">"}</span>
                    </h1>

                    {/* Typing Tagline */}
                    <p className="text-xl md:text-2xl text-muted-foreground font-mono mb-8 animate-slide-up h-16 md:h-auto" style={{ animationDelay: "0.2s" }}>
                        A Software Engineer {" "}
                        <span className="text-primary">
                            {currentText}
                            <span className="animate-pulse">|</span>
                        </span>
                        <br />
                    </p>


                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.6s" }}>
                        <a
                            href="https://github.com/erikhai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-secondary hover:bg-muted border border-border rounded-lg transition-all hover:glow-box hover:scale-110 hover:border-primary/50 group"
                        >
                            <Github className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/erik-hai/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-secondary hover:bg-muted border border-border rounded-lg transition-all hover:glow-box hover:scale-110 hover:border-primary/50 group"
                        >
                            <Linkedin className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                        </a>
                        <a
                            href="mailto:erikh4558@gmail.com"
                            className="p-3 bg-secondary hover:bg-muted border border-border rounded-lg transition-all hover:glow-box hover:scale-110 hover:border-primary/50 group"
                        >
                            <Mail className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
