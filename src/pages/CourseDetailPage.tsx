import { motion } from "motion/react"
import { useParams, Link } from "react-router-dom"
import { ArrowRight, Star, ExternalLink, CheckCircle2 } from "lucide-react"
import { courses } from "../data/courses"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/card"
import { Breadcrumb } from "../components/ui/breadcrumb"

const fadeUpParams = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const }
}

export function CourseDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const course = courses.find((c) => c.slug === slug)

    if (!course) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-3xl font-bold text-primary mb-4">Course not found</h1>
                <Link to="/#students">
                    <Button variant="outline" className="rounded-full">Return to Catalog</Button>
                </Link>
            </div>
        )
    }

    const relatedCourses = courses.filter((c) => c.slug !== course.slug).slice(0, 3)

    return (
        <div className="flex w-full flex-col pb-24">
            {/* Header Section */}
            <section className="bg-white border-b border-gray-100 pt-10 pb-16 lg:pb-24">
                <div className="container px-6 mx-auto max-w-5xl">
                    <motion.div {...fadeUpParams}>
                        <Breadcrumb
                            className="mb-8"
                            items={[
                                { label: "Home", href: "/" },
                                { label: "Students", href: "/#students" },
                                { label: course.title },
                            ]}
                        />

                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <Badge variant="outline" className="text-gray-600 border-gray-200 rounded-md font-medium">
                                {course.level}
                            </Badge>
                            <Badge
                                variant="secondary"
                                className={`
                  ${course.type === 'Professional Certificate' ? 'bg-primary/10 text-primary' : ''}
                  ${course.type === 'Specialization' ? 'bg-accent/10 text-accent' : ''}
                  ${course.type === 'Course' ? 'bg-secondary/10 text-secondary' : ''}
                  border-0 rounded-md font-medium
                `}
                            >
                                {course.type}
                            </Badge>
                            <div className="flex items-center text-sm font-medium text-amber-500 ml-2">
                                <Star className="h-4 w-4 fill-current mr-1" />
                                {course.rating} Rating
                            </div>
                        </div>

                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-primary">
                            {course.title}
                        </h1>
                        <p className="mt-4 text-xl sm:text-2xl text-accent font-medium max-w-3xl">
                            {course.subtitle}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-gray-600 pt-4 border-t border-gray-100">
                            <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-accent" /> {course.duration}</span>
                            <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-accent" /> {course.students} Learners</span>
                            <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-accent" /> 100% Online</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="bg-gray-50/30 py-16 lg:py-24">
                <div className="container px-6 mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

                        {/* Left Column (Main Content) */}
                        <motion.div
                            className="lg:col-span-2 space-y-12"
                            {...fadeUpParams}
                            transition={{ ...fadeUpParams.transition, delay: 0.1 }}
                        >
                            {course.programSlug && (
                                <div className="bg-muted/40 border border-muted p-6 rounded-2xl">
                                    <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Part of a Program</h3>
                                    <p className="text-gray-700 text-sm mb-4">
                                        This course is part of the <strong>{course.programName}</strong>. Completing this course counts towards your professional certificate.
                                    </p>
                                    <Link to={`/students/${course.programSlug}`}>
                                        <Button variant="link" className="p-0 h-auto text-accent font-semibold hover:text-primary">
                                            View full program <ArrowRight className="ml-1 h-3 w-3" />
                                        </Button>
                                    </Link>
                                </div>
                            )}

                            <div>
                                <h2 className="text-2xl font-bold text-primary mb-6">About This Course</h2>
                                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
                                    <p className="text-lg mb-6">{course.description}</p>
                                    <p>{course.longDescription}</p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-primary mb-6">What Learners Say</h2>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    {course.testimonials.map((t, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-2xl border-l-4 border-accent shadow-sm">
                                            <div className="flex items-center gap-1 mb-3">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                                                ))}
                                            </div>
                                            <p className="text-gray-700 text-sm italic leading-relaxed mb-6 relative pl-5">
                                                <span className="text-3xl text-accent/30 font-serif absolute -top-1 left-0">&ldquo;</span>
                                                {t.quote}
                                            </p>
                                            <div>
                                                <p className="font-bold text-primary text-sm">{t.name}</p>
                                                <p className="text-xs text-gray-500 mt-1">{t.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column (Sidebar CTA) */}
                        <motion.div
                            className="lg:col-span-1"
                            {...fadeUpParams}
                            transition={{ ...fadeUpParams.transition, delay: 0.2 }}
                        >
                            <div className="sticky top-28 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/20">
                                <h3 className="text-xl font-bold text-primary mb-6">Start learning today</h3>

                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center justify-between p-3 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <img src="https://www.google.com/s2/favicons?domain=coursera.org&sz=64" alt="Coursera" className="w-6 h-6 rounded-full" loading="lazy" decoding="async" />
                                            <span className="font-semibold text-primary">Coursera</span>
                                        </div>
                                        <Badge variant="secondary" className="bg-white">Available</Badge>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50 opacity-60 grayscale cursor-not-allowed">
                                        <div className="flex items-center gap-3">
                                            <img src="https://www.google.com/s2/favicons?domain=edx.org&sz=64" alt="edX" className="w-6 h-6 rounded-full" loading="lazy" decoding="async" />
                                            <span className="font-medium text-gray-600">edX</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50 opacity-60 grayscale cursor-not-allowed">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">A</div>
                                            <span className="font-medium text-gray-600">Aptly</span>
                                        </div>
                                    </div>
                                </div>

                                <a href={course.url} target="_blank" rel="noopener noreferrer" className="block w-full">
                                    <Button className="w-full rounded-full bg-accent hover:bg-teal-light text-primary font-bold py-6 text-base flex items-center justify-center shadow-lg shadow-accent/20">
                                        Enroll Now on Coursera
                                        <ExternalLink className="ml-2 h-4 w-4" />
                                    </Button>
                                </a>
                                <p className="text-xs text-center text-gray-600 mt-4 leading-relaxed">
                                    You will be redirected to Coursera to complete your enrollment.
                                </p>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
                <section className="bg-white py-16 lg:py-24">
                    <div className="container px-6 mx-auto max-w-5xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <h2 className="text-2xl font-bold text-primary mb-8">You might also like</h2>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {relatedCourses.map((rc) => (
                                    <Link key={rc.slug} to={`/students/${rc.slug}`} className="block group">
                                        <Card variant="interactive" className="h-full border-gray-200/80 bg-white rounded-2xl">
                                            <CardHeader>
                                                <div className="flex items-center justify-between mb-2">
                                                    <Badge
                                                        variant="secondary"
                                                        className={`
                                                            ${rc.type === 'Professional Certificate' ? 'bg-primary/10 text-primary' : ''}
                                                            ${rc.type === 'Specialization' ? 'bg-accent/10 text-accent' : ''}
                                                            ${rc.type === 'Course' ? 'bg-secondary/10 text-secondary' : ''}
                                                            border-0 text-xs font-medium
                                                        `}
                                                    >
                                                        {rc.type}
                                                    </Badge>
                                                    <div className="flex items-center text-xs font-semibold text-amber-500">
                                                        <Star className="h-3 w-3 fill-current mr-0.5" />
                                                        {rc.rating}
                                                    </div>
                                                </div>
                                                <CardTitle className="text-lg leading-tight group-hover:text-accent transition-colors font-bold">
                                                    {rc.title}
                                                </CardTitle>
                                                <CardDescription className="text-xs mt-2 line-clamp-2 text-gray-600">
                                                    {rc.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardFooter className="text-xs text-gray-600 border-t border-gray-100 pt-4 mt-auto">
                                                <span className="font-medium">{rc.duration}</span>
                                                <ArrowRight className="ml-auto h-4 w-4 text-gray-400 group-hover:text-accent transition-colors" />
                                            </CardFooter>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}
        </div>
    )
}
