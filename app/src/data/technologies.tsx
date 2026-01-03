import { Technology } from "../types";
import {
    Code, FileCode, Server, Code2, Coffee, Send, SquareTerminal,
    Terminal, Wind, Layers, Beaker, Leaf, Smartphone, Database,
    Box, GitBranch, Settings, Flame, MessageSquare, Github, GitGraph
} from "lucide-react";
import React from "react";

export const technologies: Technology[] = [
    { name: "Bitbucket", icon: React.createElement(GitGraph, { className: "w-6 h-6" }), url: "https://bitbucket.org/" },
    { name: "C", icon: React.createElement(SquareTerminal, { className: "w-6 h-6" }), url: "https://en.cppreference.com/w/c" },
    { name: "Dart", icon: React.createElement(Send, { className: "w-6 h-6" }), url: "https://dart.dev/" },
    { name: "Django", icon: React.createElement(Layers, { className: "w-6 h-6" }), url: "https://www.djangoproject.com/" },
    { name: "Docker", icon: React.createElement(Box, { className: "w-6 h-6" }), url: "https://www.docker.com/" },
    { name: "Firebase", icon: React.createElement(Flame, { className: "w-6 h-6" }), url: "https://firebase.google.com/" },
    { name: "Flask", icon: React.createElement(Beaker, { className: "w-6 h-6" }), url: "https://flask.palletsprojects.com/" },
    { name: "Flutter", icon: React.createElement(Smartphone, { className: "w-6 h-6" }), url: "https://flutter.dev/" },
    { name: "GitHub", icon: React.createElement(Github, { className: "w-6 h-6" }), url: "https://github.com/" },
    { name: "Java", icon: React.createElement(Coffee, { className: "w-6 h-6" }), url: "https://www.java.com/" },
    { name: "MongoDB", icon: React.createElement(Database, { className: "w-6 h-6" }), url: "https://www.mongodb.com/" },
    { name: "Node.js", icon: React.createElement(Server, { className: "w-6 h-6" }), url: "https://nodejs.org/" },
    { name: "PostgreSQL", icon: React.createElement(Database, { className: "w-6 h-6" }), url: "https://www.postgresql.org/" },
    { name: "Python", icon: React.createElement(Code2, { className: "w-6 h-6" }), url: "https://www.python.org/" },
    { name: "RabbitMQ", icon: React.createElement(MessageSquare, { className: "w-6 h-6" }), url: "https://www.rabbitmq.com/" },
    { name: "React", icon: React.createElement(Code, { className: "w-6 h-6" }), url: "https://react.dev/" },
    { name: "Spring Boot", icon: React.createElement(Leaf, { className: "w-6 h-6" }), url: "https://spring.io/projects/spring-boot" },
    { name: "SQLite", icon: React.createElement(Database, { className: "w-6 h-6" }), url: "https://www.sqlite.org/" },
    { name: "Tailwind CSS", icon: React.createElement(Wind, { className: "w-6 h-6" }), url: "https://tailwindcss.com/" },
    { name: "TypeScript", icon: React.createElement(FileCode, { className: "w-6 h-6" }), url: "https://www.typescriptlang.org/" },
];
