import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Students", path: "/#students" },
    { name: "Organizations", path: "/#organizations" },
    { name: "About", path: "/#about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
]

export function TopNavigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { pathname, hash } = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        handleScroll()
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMobileMenuOpen(false)
    }, [pathname, hash])

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [isMobileMenuOpen])

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        if (path.startsWith("/#") && pathname !== "/") {
            return
        }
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
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex h-16 md:h-20 w-full items-center justify-between px-6 transition-all duration-300 xl:px-12",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.05)] border-b border-gray-100/50"
                    : "bg-transparent border-b border-transparent"
            )}
        >
            <Link to="/" className="flex items-center" aria-label="Aptly Home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                <img
                    src="https://uploads.teachablecdn.com/attachments/Ggz1HRCUSSLSfSVtxfXQ_APTLY+Logotype+7+%281%29.png"
                    alt="Aptly"
                    className={cn(
                        "h-12 w-auto md:h-14 object-contain transition-all duration-300",
                        !isScrolled && pathname === "/" && "brightness-0 invert"
                    )}
                    loading="eager"
                    decoding="async"
                />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 md:flex">
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        onClick={(e) => handleNavClick(e, link.path)}
                        className={cn(
                            "text-sm font-medium transition-colors rounded-sm px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                            !isScrolled && pathname === "/" ? "text-white/90 hover:text-white" : "text-primary hover:text-accent"
                        )}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                    "md:hidden transition-colors cursor-pointer",
                    !isScrolled && !isMobileMenuOpen && pathname === "/" ? "text-white" : "text-primary"
                )}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="fixed inset-0 top-[64px] z-40 flex flex-col backdrop-blur-lg bg-white/95 px-6 pt-10 pb-24 md:hidden"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                        <nav className="flex flex-col gap-6">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.3, ease: "easeOut" }}
                                >
                                    <Link
                                        to={link.path}
                                        onClick={(e) => handleNavClick(e, link.path)}
                                        className="text-3xl font-bold tracking-tight text-primary hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
