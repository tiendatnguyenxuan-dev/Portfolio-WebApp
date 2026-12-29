import { GraduationCap, Code2, Target } from "lucide-react"

export const ABOUT_DATA = {
    intro: "Junior Backend Developer (Java) with production experience in Enterprise Financial & Accounting Systems.",
    story: {
        imagePlaceholder: "Profile Image",
        paragraphs: [
            "I am Nguyen Xuan Tien Dat, a Backend Software Engineer specializing in Java (Spring Boot), MongoDB, and MySQL, currently pursuing my Information Technology Engineering degree at Sai Gon University (2022 – 2027).",
            "Beyond academics, I work on production accounting and payment systems at Long Van System Solution, delivering reliable backend solutions for real-world financial workflows."
        ]
    },
    cards: [
        {
            icon: GraduationCap,
            title: "Education",
            description: "Engineer of Information Technology at Sai Gon University (2022 – 2027). Academic Encouragement Scholarship.",
            iconColor: "text-primary"
        },
        {
            icon: Target,
            title: "Objective",
            description: "Seeking a Junior Backend Developer (Java) role in Enterprise & Banking projects to build reliable, scalable systems.",
            iconColor: "text-chart-4"
        }
    ],
    timeline: [
        {
            period: "Sep 2026 - Present",
            role: "Java Backend Developer",
            institution: "Long Van System Solution",
            description: "CashBook & Payment System: Billing & contract payment integration, employee debt & partial settlement, advance payment workflows, daily/weekly reconciliation, and audit logging."
        },
        {
            period: "Mar 2026 - Jul 2026",
            role: "Developer Internship",
            institution: "ICLC Vietnam",
            description: "DigiSchool Arena: Developed 20+ RESTful APIs with NestJS, TypeScript, and MySQL; implemented real-time competition leaderboards with Socket.IO and Redis."
        },
        {
            period: "2022 - 2027",
            role: "Engineer of Information Technology",
            institution: "Sai Gon University",
            description: "Academic Encouragement Scholarship (Third Year). IELTS 5.5. Coursework: OOP, Data Structures & Algorithms, Database Systems, Software Architecture."
        }
    ]
}
