import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="border-t border-border bg-card/30 text-foreground relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute top-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 py-12 md:py-16 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-20">

                    {/* Brand Section */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold font-mono text-primary">Erik Hai</h3>
                        <p className="text-muted-foreground leading-relaxed max-w-sm">
                            Building digital experiences with passion and precision. Always learning, always exploring.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold font-mono">Navigation</h4>
                        <nav className="flex flex-col gap-2 text-muted-foreground">
                            <a href="#hero" className="hover:text-primary transition-colors w-fit">Home</a>
                            <a href="#about" className="hover:text-primary transition-colors w-fit">About</a>
                            <a href="#experience" className="hover:text-primary transition-colors w-fit">Experience</a>
                            <a href="#projects" className="hover:text-primary transition-colors w-fit">Projects</a>
                        </nav>
                    </div>

                    {/* Connect Section */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-mono">Get in Touch</h4>
                        <p className="text-muted-foreground">
                            Have a project in mind or just want to say hi? I'd love to hear from you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="mailto:erik.hai@example.com"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/25 glow-box w-fit"
                            >
                                <Mail className="w-5 h-5" />
                                Say Hello
                            </a>
                            <div className="flex items-center gap-4 mt-2 sm:mt-0">
                                <a
                                    href="https://github.com/erikhai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-secondary rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all border border-border hover:border-primary/30"
                                    aria-label="GitHub"
                                >
                                    <Github className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://linkedin.com/in/erikhai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-secondary rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all border border-border hover:border-primary/30"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
