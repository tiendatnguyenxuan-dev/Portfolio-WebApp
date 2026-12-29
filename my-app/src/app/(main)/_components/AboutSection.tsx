"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { ABOUT_DATA } from "@/constants/about"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
    return (
    <section id="about" className="container mx-auto px-4 md:px-8 relative z-10 min-h-screen flex flex-col justify-center pt-35 md:pt-24 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left Column: Sticky Title */}
            <div className="lg:col-span-4 lg:relative">
                <div className="lg:sticky lg:top-32 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="font-heading text-5xl md:text-7xl font-bold mb-6">
                            About <br /> <span className="text-primary">Me.</span>
                        </h2>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                            {ABOUT_DATA.intro}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Right Column: Bio Content */}
            <div className="lg:col-span-8 space-y-20 md:space-y-32">
                <div className="space-y-8 pt-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="prose prose-lg dark:prose-invert"
                    >
                        <p className="text-primary text-sm font-mono tracking-widest uppercase mb-8">01. The Story</p>

                        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
                            {/* Profile Image */}
                            <div className="w-full md:w-1/3 aspect-3/4 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center relative overflow-hidden group">
                                <Image
                                    src="/pic1.jpg"
                                    alt="Profile Image"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                            </div>

                            {/* Bio Text */}
                            <div className="flex-1 space-y-6">
                                {ABOUT_DATA.story.paragraphs.map((paragraph, index) => (
                                    <p key={index} className="text-muted-foreground text-lg leading-relaxed">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-16">
                            {ABOUT_DATA.cards.map((card, index) => (
                                <Card key={index} variant="glass" className="hover:border-primary/50">
                                    <CardContent>
                                        <card.icon className={`size-8 mb-4 ${card.iconColor}`} />
                                        <h3 className="font-heading font-bold text-lg mb-2">{card.title}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {card.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Experience & Education Timeline */}
                        <div className="not-prose">
                            <p className="text-primary text-sm font-mono tracking-widest uppercase mb-8">
                                Experience &amp; Education
                            </p>
                            <div className="relative border-l border-primary/25 pl-8 space-y-10">
                                {ABOUT_DATA.timeline.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="relative"
                                    >
                                        {/* Timeline Dot */}
                                        <span className="absolute -left-[37px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-primary">
                                            {index === 0 && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                            )}
                                        </span>

                                        <Card variant="glass" className="hover:border-primary/50 transition-colors">
                                            <CardContent className="p-6">
                                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                    <h3 className="font-heading font-bold text-lg text-foreground">
                                                        {item.role}
                                                    </h3>
                                                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                                        {item.period}
                                                    </span>
                                                </div>
                                                <p className="text-sm font-semibold text-foreground/85 mb-2">
                                                    {item.institution}
                                                </p>
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    </section>
    )
}
