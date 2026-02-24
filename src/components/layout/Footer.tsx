import { Link, useLocation, useNavigate } from "react-router-dom"
import { Linkedin, Twitter } from "lucide-react"

export function Footer() {
    const currentYear = new Date().getFullYear()
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const handleHashLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        if (path.startsWith("/#") && pathname === "/") {
            e.preventDefault()
            const targetId = path.replace("/#", "")
            const element = document.getElementById(targetId)
            if (element) {
                const y = element.getBoundingClientRect().top + window.scrollY - 80
                window.scrollTo({ top: y, behavior: "smooth" })
                navigate(path, { replace: true })
            }
        }
    }

    return (
        <footer className="w-full bg-primary text-white px-6 py-12 lg:py-16 xl:px-12">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                {/* Brand Column */}
                <div className="flex flex-col gap-4">
                    <Link to="/" aria-label="Aptly Home">
                        <img
                            src="https://uploads.teachablecdn.com/attachments/Ggz1HRCUSSLSfSVtxfXQ_APTLY+Logotype+7+%281%29.png"
                            alt="Aptly"
                            className="h-8 w-auto object-contain brightness-0 invert"
                            loading="lazy"
                            decoding="async"
                        />
                    </Link>
                    <p className="max-w-xs text-sm text-gray-300">
                        Award-winning creator and producer of online education programs that help learners and
                        businesses navigate digital disruption.
                    </p>
                </div>

                {/* Programs Column */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-sm font-semibold tracking-wider text-gray-300">PROGRAMS</h3>
                    <nav className="flex flex-col gap-3">
                        <Link
                            to="/#students"
                            onClick={(e) => handleHashLink(e, "/#students")}
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            All Courses
                        </Link>
                        <a
                            href="https://www.coursera.org/professional-certificates/facebook-social-media-marketing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            Social Media Marketing
                        </a>
                        <a
                            href="https://www.coursera.org/professional-certificates/facebook-marketing-analytics"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            Marketing Analytics
                        </a>
                    </nav>
                </div>

                {/* Company Column */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-sm font-semibold tracking-wider text-gray-300">COMPANY</h3>
                    <nav className="flex flex-col gap-3">
                        <Link
                            to="/#students"
                            onClick={(e) => handleHashLink(e, "/#students")}
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            Students
                        </Link>
                        <Link
                            to="/#organizations"
                            onClick={(e) => handleHashLink(e, "/#organizations")}
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            Organizations
                        </Link>
                        <Link
                            to="/#about"
                            onClick={(e) => handleHashLink(e, "/#about")}
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            About
                        </Link>
                    </nav>
                </div>

                {/* Connect Column */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-sm font-semibold tracking-wider text-gray-300">CONNECT</h3>
                    <nav className="flex flex-col gap-3">
                        <Link to="/contact" className="text-sm text-gray-400 transition-colors hover:text-accent">
                            Contact Us
                        </Link>
                        <a
                            href="mailto:careers@aptly.co"
                            className="text-sm text-gray-400 transition-colors hover:text-accent"
                        >
                            Careers
                        </a>
                    </nav>
                    <div className="flex items-center gap-3 mt-2">
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-accent transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="h-5 w-5" />
                        </a>
                        <a
                            href="https://x.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-accent transition-colors"
                            aria-label="X (Twitter)"
                        >
                            <Twitter className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="mx-auto mt-12 max-w-7xl pt-8 border-t border-white/10 sm:mt-16">
                <p className="text-sm text-gray-400">
                    &copy; {currentYear} Aptly. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
