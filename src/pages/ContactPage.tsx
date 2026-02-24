import { useState } from "react"
import { motion } from "motion/react"
import { Mail, Briefcase, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "../components/ui/button"

type FormState = "idle" | "submitting" | "success" | "error"

const fadeUpParams = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" as const }
}

// Replace YOUR_FORM_ID with your actual Formspree form ID
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"

export function ContactPage() {
    const [formState, setFormState] = useState<FormState>("idle")
    const [errors, setErrors] = useState<Record<string, string>>({})

    const validateForm = (formData: FormData): boolean => {
        const newErrors: Record<string, string> = {}
        const name = formData.get("name") as string
        const email = formData.get("email") as string
        const subject = formData.get("subject") as string
        const message = formData.get("message") as string

        if (!name || name.trim().length < 2) {
            newErrors.name = "Please enter your full name."
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address."
        }
        if (!subject || subject.trim().length < 3) {
            newErrors.subject = "Please enter a subject."
        }
        if (!message || message.trim().length < 10) {
            newErrors.message = "Please enter a message (at least 10 characters)."
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        if (!validateForm(formData)) return

        setFormState("submitting")
        setErrors({})

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" },
            })

            if (response.ok) {
                setFormState("success")
            } else {
                setFormState("error")
            }
        } catch {
            setFormState("error")
        }
    }

    return (
        <div className="flex w-full flex-col pb-24">
            {/* Hero */}
            <section className="bg-white pt-16 lg:pt-24 pb-12">
                <div className="container px-6 mx-auto text-center max-w-3xl">
                    <motion.div {...fadeUpParams}>
                        <p className="text-sm font-bold tracking-widest text-accent uppercase mb-4">Contact</p>
                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-primary">
                            Let's work together
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 sm:text-xl max-w-2xl mx-auto">
                            We're always looking for new partners and top talent to join our mission.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="bg-white py-12 lg:py-16">
                <div className="container px-6 mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

                        {/* Left Column: Info */}
                        <motion.div
                            className="flex flex-col gap-10"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" as const }}
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-6">Company Information</h3>
                                <p className="text-gray-600 leading-relaxed max-w-sm mb-8">
                                    Aptly is a distributed team spanning across multiple timezones. We operate entirely
                                    remotely but remain deeply connected.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
                                        <Mail className="h-5 w-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-primary tracking-wide uppercase mb-1">General Inquiries</h4>
                                        <a href="mailto:info@aptly.co" className="text-lg text-gray-600 hover:text-accent transition-colors font-medium">
                                            info@aptly.co
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
                                        <Briefcase className="h-5 w-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-primary tracking-wide uppercase mb-1">Careers</h4>
                                        <a href="mailto:careers@aptly.co" className="text-lg text-gray-600 hover:text-accent transition-colors font-medium">
                                            careers@aptly.co
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
                                        <MapPin className="h-5 w-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-primary tracking-wide uppercase mb-1">HQ Location</h4>
                                        <p className="text-lg text-gray-600 font-medium">
                                            Remote (Global)
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Form */}
                        <motion.div
                            className="bg-gray-50/50 border border-gray-100 p-8 sm:p-10 rounded-3xl"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" as const }}
                        >
                            {formState === "success" ? (
                                <motion.div
                                    className="flex flex-col items-center justify-center text-center py-12"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                >
                                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                                        <CheckCircle2 className="h-8 w-8 text-accent" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-3">Thank you!</h3>
                                    <p className="text-gray-600 max-w-sm">
                                        Your message has been sent. We'll get back to you as soon as possible.
                                    </p>
                                    <Button
                                        onClick={() => setFormState("idle")}
                                        variant="outline"
                                        className="mt-8 rounded-full"
                                    >
                                        Send another message
                                    </Button>
                                </motion.div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold text-primary mb-8">Send us a message</h3>

                                    {formState === "error" && (
                                        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
                                            Something went wrong. Please try again or email us directly at info@aptly.co.
                                        </div>
                                    )}

                                    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label htmlFor="name" className="text-sm font-medium text-primary">Full Name</label>
                                                <input
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    placeholder="Jane Doe"
                                                    className={`w-full flex h-12 rounded-xl border bg-white px-4 py-2 text-sm transition-colors placeholder:text-gray-400 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${errors.name ? 'border-red-400' : 'border-border'}`}
                                                />
                                                {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-sm font-medium text-primary">Email Address</label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    placeholder="jane@example.com"
                                                    className={`w-full flex h-12 rounded-xl border bg-white px-4 py-2 text-sm transition-colors placeholder:text-gray-400 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${errors.email ? 'border-red-400' : 'border-border'}`}
                                                />
                                                {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="subject" className="text-sm font-medium text-primary">Subject</label>
                                            <input
                                                id="subject"
                                                name="subject"
                                                type="text"
                                                required
                                                placeholder="How can we help you?"
                                                className={`w-full flex h-12 rounded-xl border bg-white px-4 py-2 text-sm transition-colors placeholder:text-gray-400 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${errors.subject ? 'border-red-400' : 'border-border'}`}
                                            />
                                            {errors.subject && <p className="text-xs text-red-600">{errors.subject}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-sm font-medium text-primary">Message</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                required
                                                placeholder="Tell us a little about your project..."
                                                rows={5}
                                                className={`w-full flex rounded-xl border bg-white px-4 py-3 text-sm transition-colors placeholder:text-gray-400 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none ${errors.message ? 'border-red-400' : 'border-border'}`}
                                            />
                                            {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={formState === "submitting"}
                                            className="w-full rounded-xl bg-accent hover:bg-teal-light text-primary font-bold py-6 group"
                                        >
                                            {formState === "submitting" ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </>
                            )}
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    )
}
