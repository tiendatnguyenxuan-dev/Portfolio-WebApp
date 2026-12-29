import { Database, Layout, Terminal } from "lucide-react"

export const SKILLS_DATA = {
    description: "The languages, frameworks, and tools I use to build reliable backend systems.",
    categories: [
        {
            category: "Backend & Architecture",
            icon: Database,
            iconClass: "text-chart-2",
            items: ["Java 11", "Spring Boot", "RESTful APIs", "Microservices", "Clean Architecture", "RabbitMQ", "Resilience4j", "NestJS"]
        },
        {
            category: "Database & DevOps",
            icon: Terminal,
            iconClass: "text-chart-5",
            items: ["MySQL", "MongoDB", "Redis", "Docker", "Git / GitLab CI/CD", "Postman", "Swagger"]
        },
        {
            category: "Frontend",
            icon: Layout,
            iconClass: "text-chart-4",
            items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "JSF / PrimeFaces", "HTML/CSS"]
        }
    ]
}
