export const PROJECTS_DATA = {
    title: {
        line1: "Featured",
        line2: "Projects."
    },
    links: {
        github: "https://github.com/tiendatnguyenxuan-dev",
    },
    description: "Real-world backend and full-stack projects demonstrating distributed architecture, system integration, and clean code.",
    projects: [
        {
            title: "Drone-Assisted Food Delivery Microservices",
            description: "5 Spring Boot microservices built with Clean Architecture, JWT/RBAC security, Saga Pattern & Transactional Outbox over RabbitMQ, plus Idempotency Keys and Resilience4j fault tolerance.",
            tags: ["Java", "Spring Boot", "MySQL", "RabbitMQ", "Resilience4j", "Docker"],
            links: {
                demo: "#",
                github: "https://github.com/foodfast-delivery-microservice/FastfoodDelivery-microservice-monorepo"
            },
            image: "bg-emerald-900/10"
        },
        {
            title: "AI Trip Planner",
            description: "AI-powered travel planning platform featuring a 6-stage AI orchestration pipeline integrating 2+ LLM providers with structured prompting, JSON validation, retry, and fallback mechanisms.",
            tags: ["Spring Boot", "FastAPI", "React", "MySQL", "Docker"],
            links: {
                demo: "https://ai-trip-planner-dun-psi.vercel.app/",
                github: "https://github.com/tiendatnguyenxuan-dev/AI-Trip-Planner"
            },
            image: "bg-emerald-900/10"
        },
        {
            title: "Bus Booking & Management System",
            description: "A comprehensive web app for searching routes, booking tickets, and managing schedules. Features RESTful APIs, VNPay integration, and an E2E admin dashboard with multi-criteria filtering.",
            tags: ["Spring Boot", "Next.js", "VNPay", "Tailwind CSS"],
            links: {
                demo: "#",
                github: "https://github.com/tiendat1631/booking_springboot/tree/main"
            },
            image: "bg-blue-900/10"
        }
    ]
}
