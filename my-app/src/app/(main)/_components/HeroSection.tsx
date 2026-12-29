'use client'

import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { ArrowDown, Download, Linkedin, Mail } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import Link from 'next/link'
import { HERO_DATA } from '@/constants/hero'

export default function HeroSection() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden selection:bg-primary/20 pt-24 lg:pt-0">
            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-4 md:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    
                    {/* Left Column: Text Content */}
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                        
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-medium mb-8 backdrop-blur-sm"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            {HERO_DATA.badge}
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tight mb-6 leading-[1.1]"
                        >
                            {HERO_DATA.headline.prefix} <span className="text-foreground">{HERO_DATA.headline.highlight}</span> <br />
                            <span className="bg-linear-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent bg-size-[200%_auto] animate-gradient">
                                {HERO_DATA.headline.suffix}
                            </span>
                        </motion.h1>

                        {/* Subheadline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-muted-foreground text-lg md:text-xl max-w-xl mb-8 leading-relaxed font-sans mx-auto lg:mx-0"
                        >
                            {HERO_DATA.bio.greeting} <span className="text-foreground font-semibold">{HERO_DATA.bio.name}</span>. {HERO_DATA.bio.description}
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-wrap items-center gap-3 mb-10 w-full justify-center lg:justify-start"
                        >
                            <Button size="lg" className="h-12 px-7 text-base font-semibold rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105" asChild>
                                <a href={HERO_DATA.links.cv} target="_blank" rel="noopener noreferrer">
                                    <Download className="mr-2 size-4" />
                                    Download CV
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" className="h-12 px-7 text-base font-medium rounded-full border-primary/20 hover:bg-primary/5 hover:border-primary/50 transition-all" asChild>
                                <Link href={HERO_DATA.links.projects}>
                                    View My Work
                                    <ArrowDown className="ml-2 size-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="ghost" className="h-12 px-6 text-base font-medium rounded-full hover:bg-primary/5 hover:text-primary transition-all" asChild>
                                <Link href={HERO_DATA.links.contact}>
                                    Contact Me
                                </Link>
                            </Button>
                        </motion.div>

                        {/* Quick Stats Strip */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.35 }}
                            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-lg mb-10 py-4 px-5 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm"
                        >
                            {HERO_DATA.stats.map((stat, idx) => (
                                <div key={idx} className="flex flex-col items-center lg:items-start">
                                    <span className="text-xl md:text-2xl font-bold font-heading text-primary">
                                        {stat.value}
                                    </span>
                                    <span className="text-xs text-muted-foreground font-medium">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex items-center gap-6 text-muted-foreground w-full justify-center lg:justify-start"
                        >
                            <Link href={HERO_DATA.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-primary transition-colors no-underline">
                                <SiGithub className="size-6" />
                            </Link>
                            <Link href={HERO_DATA.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors no-underline">
                                <Linkedin className="size-6" />
                            </Link>
                            <Link href={HERO_DATA.links.email} aria-label="Email" className="hover:text-primary transition-colors no-underline">
                                <Mail className="size-6" />
                            </Link>
                            <div className="h-px w-12 bg-border"></div>
                            <span className="text-sm font-medium uppercase tracking-wider opacity-70">Socials</span>
                        </motion.div>
                    </div>

                    {/* Right Column: Java Spring Boot Code Card */}
                    <div className="relative hidden lg:block">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                             {/* Floating Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
                            
                            {/* Java IDE Code Card */}
                            <motion.div 
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <div className="relative z-10 w-full max-w-lg mx-auto rounded-2xl bg-card border border-primary/20 shadow-2xl shadow-primary/10 overflow-hidden flex flex-col">
                                     {/* IDE Header */}
                                    <div className="h-11 bg-muted/50 border-b border-border/50 flex items-center justify-between px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="size-3 rounded-full bg-red-500/80" />
                                            <div className="size-3 rounded-full bg-yellow-500/80" />
                                            <div className="size-3 rounded-full bg-green-500/80" />
                                        </div>
                                        <span className="text-xs font-mono text-muted-foreground">
                                            {HERO_DATA.codeSnippet.fileName}
                                        </span>
                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary">
                                            Spring Boot
                                        </span>
                                    </div>
                                     {/* Java Code Content */}
                                    <div className="p-6 font-mono text-xs xl:text-sm leading-relaxed text-muted-foreground flex-1 space-y-0.5">
                                        <p><span className="token-annotation">@Service</span></p>
                                        <p>
                                            <span className="token-keyword">public class</span>{' '}
                                            <span className="token-type">{HERO_DATA.codeSnippet.className}</span>{' '}
                                            <span className="token-punct">&#123;</span>
                                        </p>
                                        <p className="pl-4 pt-1">
                                            <span className="token-keyword">private final</span>{' '}
                                            <span className="token-type">String</span> name = <span className="token-string">&quot;{HERO_DATA.codeSnippet.data.name}&quot;</span>;
                                        </p>
                                        <p className="pl-4">
                                            <span className="token-keyword">private final</span>{' '}
                                            <span className="token-type">String</span> domain = <span className="token-string">&quot;{HERO_DATA.codeSnippet.data.domain}&quot;</span>;
                                        </p>
                                        <p className="pl-4">
                                            <span className="token-keyword">private final</span>{' '}
                                            <span className="token-type">List&lt;String&gt;</span> stack = <span className="token-type">List</span>.of<span className="token-punct">(</span>
                                        </p>
                                        <p className="pl-8">
                                            {HERO_DATA.codeSnippet.data.stack.slice(0, 3).map((item, idx) => (
                                                <span key={item}>
                                                    <span className="token-string">&quot;{item}&quot;</span>
                                                    {idx < 2 ? ', ' : ','}
                                                </span>
                                            ))}
                                        </p>
                                        <p className="pl-8">
                                            {HERO_DATA.codeSnippet.data.stack.slice(3).map((item, idx, arr) => (
                                                <span key={item}>
                                                    <span className="token-string">&quot;{item}&quot;</span>
                                                    {idx < arr.length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </p>
                                        <p className="pl-4"><span className="token-punct">);</span></p>
                                        <p className="pl-4 pt-3"><span className="token-annotation">@Transactional</span></p>
                                        <p className="pl-4">
                                            <span className="token-keyword">public</span>{' '}
                                            <span className="token-type">SettlementResult</span>{' '}
                                            <span className="text-foreground">reconcile</span>
                                            <span className="token-punct">(</span>
                                            <span className="token-type">Payment</span> tx
                                            <span className="token-punct">) &#123;</span>
                                        </p>
                                        <p className="pl-8">
                                            <span className="token-keyword">return</span> ledgerService.verifyAndSync<span className="token-punct">(</span>tx<span className="token-punct">);</span>
                                        </p>
                                        <p className="pl-4"><span className="token-punct">&#125;</span></p>
                                        <p><span className="token-punct">&#125;</span></p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
