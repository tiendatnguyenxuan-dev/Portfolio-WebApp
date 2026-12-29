import { Layout, Server, Layers } from "lucide-react"

export const SERVICES_DATA = {
    description: "Combining backend engineering depth with financial domain experience to deliver reliable systems.",
    services: [
        {
            title: "Backend Development",
            description: "Designing scalable RESTful APIs, handling complex financial & accounting business logic, and optimizing databases with Java, Spring Boot, MySQL, and MongoDB.",
            icon: Server,
            features: ["RESTful APIs", "Database Design", "Clean Architecture"]
        },
        {
            title: "System Integration & Microservices",
            description: "Building fault-tolerant distributed services and integrating billing, payment, and reconciliation workflows using RabbitMQ, Saga Pattern, and Resilience4j.",
            icon: Layers,
            features: ["System Integration", "Microservices", "Audit & Reconciliation"]
        },
        {
            title: "Frontend Development",
            description: "Building responsive admin dashboards and modern web interfaces using React, Next.js, TypeScript, Tailwind CSS, and JSF/PrimeFaces.",
            icon: Layout,
            features: ["Responsive Design", "Admin Dashboards", "API Integration"]
        }
    ]
}
