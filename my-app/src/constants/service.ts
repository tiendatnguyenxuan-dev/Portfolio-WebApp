import { GitBranch, ShieldCheck, Layers } from "lucide-react"

export const SERVICES_DATA = {
    description: "How I design, build, and collaborate on production backend systems.",
    services: [
        {
            title: "Clean Architecture & APIs",
            description: "Structuring maintainable Java Spring Boot services with clear separation of concerns, predictable RESTful contracts, and Swagger documentation.",
            icon: Layers,
            features: ["Clean Architecture", "RESTful API Design", "Swagger / OpenAPI"]
        },
        {
            title: "Financial Integrity & Reliability",
            description: "Handling payment workflows, settlement reconciliation, transaction validation, and audit logging with fault-tolerant patterns like Idempotency and Resilience4j.",
            icon: ShieldCheck,
            features: ["Audit & Reconciliation", "Idempotency & Retry", "Data Consistency"]
        },
        {
            title: "Team Workflow & Delivery",
            description: "Working effectively in enterprise teams using Git Flow, thorough code reviews, Docker containerization, and GitLab CI/CD pipelines.",
            icon: GitBranch,
            features: ["Git Flow & Code Review", "Docker & GitLab CI/CD", "Functional Testing"]
        }
    ]
}
