import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Newspaper, Linkedin, ArrowRight } from "lucide-react"
import { Button } from "../components/ui/button"

const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" as const }
}

export function BlogPage() {
    return (
        <div className="flex w-full flex-col min-h-[70vh]">
            {/* Hero */}
            <section className="bg-white py-16 lg:py-24 border-b border-gray-100 flex-1 flex flex-col justify-center">
                <div className="container px-6 mx-auto text-center max-w-3xl">
                    <motion.div {...fadeUpParams}>
                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-4">Blog</p>
                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-primary">
                            Insights & Ideas
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 sm:text-xl max-w-2xl mx-auto">
                            Follow our latest thinking on instructional design, online learning trends, and student success.
                        </p>

                        <div className="mt-16 bg-gray-50/50 border border-gray-100 rounded-3xl p-12 lg:p-16 flex flex-col items-center">
                            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                                <Newspaper className="h-10 w-10 text-accent" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary mb-3">Coming Soon</h2>
                            <p className="text-gray-600 max-w-md text-center mb-10">
                                We're rebuilding our blog with entirely new content. For now, you can explore our
                                previous writing and follow our updates on LinkedIn.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
                                <a href="https://linkedin.com/company/aptly-network" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                    <Button className="w-full sm:w-auto rounded-full bg-[#0077b5] hover:bg-[#005e93] text-white px-8 py-6 flex items-center gap-2 font-medium">
                                        <Linkedin className="h-4 w-4" />
                                        Follow on LinkedIn
                                    </Button>
                                </a>
                                <Link to="/#students" className="w-full sm:w-auto">
                                    <Button variant="outline" className="w-full sm:w-auto rounded-full border-gray-200 px-8 py-6 text-primary hover:text-accent font-medium group">
                                        Browse our courses
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
