import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import myLogo from "../assets/mylogo.png";

const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
];

export const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"
                } py-4`}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">
                    <a href="#home" className="flex items-center gap-2 group">
                        <img src={myLogo} alt="Logo" className="w-12 h-12 rounded-lg object-contain group-hover:scale-110 transition-transform" />
                        <span className="font-mono font-bold text-lg select-none">Erik Hai</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors relative group py-2"
                            >
                                <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity absolute -left-4">{"</"}</span>
                                {item.label}
                                <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity absolute -right-4">{">"}</span>
                            </a>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden pb-4 border-t border-border pt-4 animate-fade-in bg-background/95 backdrop-blur-xl rounded-b-xl border-b shadow-xl px-4 absolute left-0 right-0 top-full">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block py-3 font-mono text-sm text-muted-foreground hover:text-primary transition-colors hover:bg-secondary/50 px-4 rounded-lg"
                            >
                                <span className="text-primary mr-2">{"</"}</span>
                                {item.label}
                                <span className="text-primary mr-2">{">"}</span>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};
