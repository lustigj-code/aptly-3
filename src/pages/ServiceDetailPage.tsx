import { motion } from "motion/react"
import { useParams, Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { services } from "../data/services"
import { Button } from "../components/ui/button"
import { Breadcrumb } from "../components/ui/breadcrumb"

const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" as const }
}

export function ServiceDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const service = services.find((s) => s.slug === slug)

    if (!service) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-3xl font-bold text-primary mb-4">Service not found</h1>
                <Link to="/#organizations">
                    <Button variant="outline" className="rounded-full">Return to Services</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="flex w-full flex-col pb-24">
            {/* Header Section */}
            <section className="bg-white pt-10 pb-16 lg:pb-24 overflow-hidden relative">
                <div className={`absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl ${service.gradient} rounded-full blur-[100px] opacity-40 -translate-y-1/2 translate-x-1/3 pointer-events-none`} />

                <div className="container px-6 mx-auto max-w-5xl relative z-10">
                    <motion.div {...fadeUpParams}>
                        <Breadcrumb
                            className="mb-8"
                            items={[
                                { label: "Home", href: "/" },
                                { label: "Organizations", href: "/#organizations" },
                                { label: service.title },
                            ]}
                        />

                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-4">
                            {service.shortTitle}
                        </p>
                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl text-primary max-w-4xl">
                            {service.title}
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Main Image */}
            <section className="container px-6 mx-auto max-w-6xl -mt-8 relative z-20">
                <motion.div
                    className="aspect-[21/9] w-full overflow-hidden rounded-3xl bg-white shadow-2xl shadow-gray-200/50 border border-gray-100"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" as const }}
                >
                    <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => { e.currentTarget.src = "/placeholder-image.svg" }}
                    />
                </motion.div>
            </section>

            {/* Content Section */}
            <section className="bg-white py-16 lg:py-24">
                <div className="container px-6 mx-auto max-w-4xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* Features Sidebar */}
                        <motion.div
                            className="md:col-span-1"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="text-lg font-bold text-primary mb-6 border-b border-gray-100 pb-4">Key Capabilities</h3>
                            <ul className="space-y-4 text-gray-700">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-start text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-accent mt-1.5 mr-3 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-12 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                <h4 className="font-bold text-primary mb-2">Ready to start?</h4>
                                <p className="text-sm text-gray-600 mb-4">Consult with our team to explore this service.</p>
                                <Link to="/contact">
                                    <Button className="w-full rounded-full bg-primary hover:bg-secondary text-white">
                                        Contact Us
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>

                        {/* Main Long Description */}
                        <motion.div
                            className="md:col-span-2"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed md:text-lg">
                                <p className="text-xl md:text-2xl font-medium text-primary mb-8 leading-snug">
                                    {service.description}
                                </p>
                                <p>{service.longDescription}</p>

                                {service.promoVideoId && (
                                    <div className="mt-12">
                                        <h3 className="text-xl font-bold text-primary mb-6 not-prose">See it in action</h3>
                                        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100 relative group cursor-pointer border border-gray-200 shadow-md">
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-16 h-16 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                                                    <ArrowRight className="h-6 w-6 text-accent" />
                                                </div>
                                            </div>
                                            <img
                                                src={service.image}
                                                alt="Video thumbnail"
                                                className="w-full h-full object-cover opacity-80"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    )
}
