import { useEffect, useRef, useState } from "react";
import { Building2, Calendar, MapPin } from "lucide-react";
import { experiences } from "../data/experience";

export const ExperienceSection = () => {
    const [visibleItems, setVisibleItems] = useState<number[]>([]);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.getAttribute("data-index"));
                        setVisibleItems((prev) => [...new Set([...prev, index])]);
                    }
                });
            },
            { threshold: 0.2 } // Lowered threshold slightly for better mobile trigger
        );

        itemRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section id="experience" className="py-24 relative bg-background text-foreground overflow-hidden">
            {/* Background Elements - copied from About for consistency */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="flex items-center justify-center gap-4 mb-20">
                    <span className="text-primary font-bold text-4xl">02.</span>
                    <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
                </div>

                {/* Timeline */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Timeline Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-primary/20 to-transparent transform md:-translate-x-1/2" />

                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            ref={(el) => { itemRefs.current[index] = el }}
                            data-index={index}
                            className={`relative mb-16 last:mb-0 transition-all duration-700 ease-out ${visibleItems.includes(index)
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-10"
                                }`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className={`flex items-start gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                                {/* Timeline Node */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary glow-box z-10 mt-6" />

                                {/* Content Card */}
                                <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] w-full ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                                    <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all hover:glow-box group">
                                        {/* Company Header */}
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                                            <div className="w-14 h-14 rounded-lg bg-secondary/50 border border-primary/30 flex items-center justify-center font-mono font-bold text-primary text-l group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                                {exp.logo}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-xl text-foreground mb-1">{exp.position}</h3>
                                                <div className="flex items-center gap-2 text-primary font-mono text-sm">
                                                    <Building2 className="w-4 h-4" />
                                                    {exp.company}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Meta Info */}
                                        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm text-muted-foreground font-mono">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-primary/70" />
                                                {exp.duration}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4 text-primary/70" />
                                                {exp.location}
                                            </div>
                                        </div>

                                        {/* Summary */}
                                        <p className="text-muted-foreground leading-relaxed text-base">
                                            {exp.summary}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
