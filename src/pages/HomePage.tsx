import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { ArrowRight, Star, CheckCircle2 } from "lucide-react"
import { courses } from "../data/courses"
import { services } from "../data/services"
import { Button } from "../components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { PartnerLogos } from "../components/PartnerLogos"
import { ParticleCanvas } from "../components/ParticleCanvas"

const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" as const }
}

const team = [
    { name: "Anke Audenaert", role: "Co-founder & CEO", img: "https://uploads.teachablecdn.com/attachments/Gbm0o1M7TEqM4ZJIYexR_Anke_Audenaert.png" },
    { name: "Rebecca Wolpinsky", role: "Co-founder & COO", img: "https://uploads.teachablecdn.com/attachments/ElYsM6ECQDykxGc2bP0U_Rebecca_Wolpinsky.png" },
    { name: "Josh Wolpinsky", role: "VP, Development & Operations", img: "https://uploads.teachablecdn.com/attachments/RzDT50RIT8a5RwTUiYpn_Josh_Wolpinsky.png" },
    { name: "Eileen Doll", role: "Sr. Director, Program Development", img: "https://uploads.teachablecdn.com/attachments/TaOB9gYRLK6cYNAvGCiR_Eileen_Doll.png" },
    { name: "Bart Arconti", role: "Manager, Learning Systems", img: "https://uploads.teachablecdn.com/attachments/EhuWnKHtT8i4HJpJhQI6_Bart_Arconti.png" },
    { name: "Caitlin Rose", role: "Senior Program Manager", img: "https://uploads.teachablecdn.com/attachments/Ap6bQRBwSEicqe1xxfFY_Caitlin_Rose.png" }
]

export function HomePage() {
    return (
        <div className="flex w-full flex-col">
            {/* ===== HERO ===== */}
            <section className="relative flex min-h-screen items-center overflow-hidden -mt-16 md:-mt-20 bg-[#050d1a]">
                {/* Interactive particle constellation */}
                <ParticleCanvas />

                <div className="container relative z-10 px-6 mx-auto max-w-6xl pt-32 md:pt-36 pb-28 pointer-events-none">
                    <motion.div
                        className="max-w-3xl"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Build skills today for{" "}
                            <span className="text-accent">the world of tomorrow</span>
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-gray-400 sm:text-xl font-light leading-relaxed">
                            Award-winning courses built with world-class organizations.
                            Join over <span className="font-medium text-white">1.5 million</span> learners transforming their careers.
                        </p>
                        <div className="mt-10 pointer-events-auto">
                            <a href="#students">
                                <Button className="rounded-full bg-accent px-8 py-6 text-primary hover:bg-teal-light text-base font-bold group flex items-center gap-2 transition-all duration-200 hover:scale-[1.03]">
                                    Explore Courses
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </a>
                        </div>

                        {/* Proof Points */}
                        <div className="mt-20 flex gap-12 sm:gap-16">
                            {[
                                { value: "1.5M+", label: "Learners" },
                                { value: "50+", label: "Courses" },
                                { value: "4.8/5", label: "Avg. Rating" },
                            ].map((stat) => (
                                <div key={stat.label} className="flex flex-col">
                                    <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{stat.value}</span>
                                    <span className="text-sm text-gray-500 mt-1 font-medium">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Curved section divider */}
                <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
                        <path d="M0 60V20C240 0 480 0 720 10C960 20 1200 40 1440 30V60H0Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* ===== PARTNERS MARQUEE ===== */}
            <section className="bg-white py-12 overflow-hidden relative">
                <p className="text-center text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-6">Trusted by leading organizations</p>
                <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
                    <PartnerLogos />
                </div>
            </section>

            {/* ===== STUDENTS / COURSES ===== */}
            <section id="students" className="bg-gray-50/50 py-20 lg:py-28 scroll-mt-20">
                <div className="container px-6 mx-auto max-w-7xl">
                    <motion.div className="max-w-3xl mb-12" {...fadeUpParams}>
                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-3">For Students</p>
                        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-primary">
                            Our top courses
                        </h2>
                        <p className="mt-4 text-base text-gray-600 sm:text-lg max-w-2xl">
                            Professional certificates and specializations developed with industry leaders like Meta, Google, and TikTok.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {courses.map((course, i) => (
                            <motion.div
                                key={course.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, ease: "easeOut" as const, delay: (i % 6) * 0.08 }}
                            >
                                <Link to={`/students/${course.slug}`} className="block h-full group">
                                    <Card variant="interactive" className="h-full border-gray-200/80 bg-white rounded-2xl flex flex-col justify-between">
                                        <CardHeader>
                                            <div className="flex items-center justify-between mb-2">
                                                <Badge
                                                    variant="secondary"
                                                    className={`
                                                      ${course.type === 'Professional Certificate' ? 'bg-primary/10 text-primary' : ''}
                                                      ${course.type === 'Specialization' ? 'bg-accent/10 text-accent' : ''}
                                                      ${course.type === 'Course' ? 'bg-secondary/10 text-secondary' : ''}
                                                      font-medium border-0 px-2.5 py-0.5 text-xs
                                                    `}
                                                >
                                                    {course.type}
                                                </Badge>
                                                <div className="flex items-center text-xs font-semibold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-md">
                                                    <Star className="h-3 w-3 fill-current mr-0.5" />
                                                    {course.rating}
                                                </div>
                                            </div>
                                            <CardTitle className="text-lg leading-snug group-hover:text-accent transition-colors duration-200 font-bold">
                                                {course.title}
                                            </CardTitle>
                                            <CardDescription className="text-sm mt-2 line-clamp-2 text-gray-600 leading-relaxed">
                                                {course.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardFooter className="flex justify-between items-center text-xs text-gray-600 border-t border-gray-100 pt-4 mt-auto">
                                            <span className="font-medium">{course.duration} &bull; {course.students} Learners</span>
                                            <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-accent transition-colors" />
                                        </CardFooter>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div className="mt-12 text-center" {...fadeUpParams}>
                        <a
                            href="https://www.coursera.org/partners/aptly"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button variant="outline" className="rounded-full px-6 py-5 border-gray-200 hover:border-primary hover:bg-primary/5 hover:text-primary font-semibold">
                                Browse all courses on Coursera
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* ===== ORGANIZATIONS / SERVICES ===== */}
            <section id="organizations" className="bg-white py-20 lg:py-28 scroll-mt-20">
                <div className="container px-6 mx-auto max-w-7xl">
                    <motion.div className="max-w-3xl mb-16 text-center mx-auto" {...fadeUpParams}>
                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-3">For Organizations</p>
                        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-primary">
                            Services that power world-class learning
                        </h2>
                        <p className="mt-4 text-base text-gray-600 sm:text-lg max-w-2xl mx-auto">
                            Partner with our award-winning team to create, support, and deliver inclusive educational experiences at scale.
                        </p>
                    </motion.div>

                    <div className="space-y-24 lg:space-y-32">
                        {services.map((service, idx) => {
                            const isEven = idx % 2 !== 0
                            return (
                                <div
                                    key={service.slug}
                                    className={`flex flex-col gap-12 lg:gap-16 items-center ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                                >
                                    <motion.div
                                        className="w-full lg:w-1/2"
                                        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-80px" }}
                                        transition={{ duration: 0.7, ease: "easeOut" as const }}
                                    >
                                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-3">{service.shortTitle}</p>
                                        <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4 leading-tight">
                                            {service.title}
                                        </h3>
                                        <p className="text-base text-gray-600 leading-relaxed mb-6 max-w-lg">
                                            {service.description}
                                        </p>
                                        <ul className="space-y-3 mb-8 text-gray-700">
                                            {service.features.map((feature, i) => (
                                                <li key={i} className="flex items-center text-sm">
                                                    <CheckCircle2 className="h-5 w-5 text-accent mr-2 flex-shrink-0" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link to={`/organizations/${service.slug}`}>
                                            <Button className="rounded-full bg-primary px-6 py-5 text-white hover:bg-secondary text-sm font-semibold group">
                                                Learn More
                                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </Button>
                                        </Link>
                                    </motion.div>

                                    <motion.div
                                        className="w-full lg:w-1/2"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true, margin: "-80px" }}
                                        transition={{ duration: 0.7, ease: "easeOut" as const }}
                                    >
                                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg border border-gray-100">
                                            <img
                                                src={service.image}
                                                alt={service.title}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => { e.currentTarget.src = "/placeholder-image.svg" }}
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ===== ABOUT ===== */}
            <section id="about" className="bg-gray-50/50 py-20 lg:py-28 scroll-mt-20">
                <div className="container px-6 mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                        <motion.div
                            className="overflow-hidden rounded-2xl shadow-lg border border-gray-100"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: "easeOut" as const }}
                        >
                            <img
                                src="https://uploads.teachablecdn.com/attachments/c55s4o8T82lIRwPycOoB_Aptly14.jpg"
                                alt="Aptly Founders"
                                className="w-full object-cover aspect-[4/3] h-full"
                                loading="lazy"
                                decoding="async"
                                onError={(e) => { e.currentTarget.src = "/placeholder-image.svg" }}
                            />
                        </motion.div>

                        <motion.div
                            className="flex flex-col justify-center"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: "easeOut" as const }}
                        >
                            <p className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Our Story</p>
                            <h2 className="text-3xl font-bold sm:text-4xl text-primary mb-6 leading-tight">
                                Pioneering online learning.
                            </h2>
                            <div className="text-gray-600 space-y-4 text-base leading-relaxed">
                                <p>
                                    Aptly is an award-winning network of creators and producers of online education programs.
                                    We've partnered with industry titans like Meta, Google, and Coursera to build courses that matter.
                                </p>
                                <p>
                                    We believe that education must navigate digital disruption, providing learners with job-ready
                                    skills for the modern economy.
                                </p>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-4 items-center">
                                <a href="mailto:careers@aptly.co" className="text-sm font-semibold text-primary hover:text-accent transition-colors flex items-center gap-1">
                                    Join our team <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                                <span className="text-gray-300 hidden sm:inline">|</span>
                                <a href="mailto:info@aptly.co" className="text-sm font-semibold text-primary hover:text-accent transition-colors flex items-center gap-1">
                                    General Inquiries <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Team Grid */}
                    <motion.div className="mt-24 max-w-4xl mx-auto" {...fadeUpParams}>
                        <h3 className="text-xl font-bold text-primary mb-10 text-center">Meet the Team</h3>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
                            {team.map((member, i) => (
                                <div key={i} className="flex flex-col items-center text-center group">
                                    <div className="w-20 h-20 mb-3 rounded-full overflow-hidden bg-gray-100 transition-transform duration-300 group-hover:scale-105 border-2 border-white shadow-sm">
                                        <img
                                            src={member.img}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                            decoding="async"
                                            onError={(e) => { e.currentTarget.src = "/placeholder-avatar.svg" }}
                                        />
                                    </div>
                                    <h4 className="text-xs font-bold text-primary">{member.name}</h4>
                                    <p className="text-[11px] text-gray-600 mt-1 tracking-wide uppercase leading-tight">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section className="bg-primary text-white py-20 lg:py-24 relative overflow-hidden">
                {/* Subtle decorative elements */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="container px-6 mx-auto text-center max-w-2xl relative z-10">
                    <motion.div {...fadeUpParams}>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to get started?</h2>
                        <p className="text-white/80 text-base sm:text-lg mb-10 leading-relaxed">
                            Get in touch with our team to discuss how Aptly can help your organization create world-class learning experiences.
                        </p>
                        <Link to="/contact">
                            <Button className="rounded-full bg-accent px-8 py-6 text-primary hover:bg-white text-base font-bold transition-all hover:scale-105">
                                Contact Us Today
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
