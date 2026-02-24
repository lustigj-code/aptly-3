import { Outlet, useLocation } from "react-router-dom"
import { TopNavigation } from "./TopNavigation"
import { Footer } from "./Footer"
import { ScrollProgress } from "../ui/scroll-progress"
import { PageSkeleton } from "../ui/skeleton"
import { Suspense, useEffect } from "react"
import { MotionConfig, AnimatePresence, motion } from "motion/react"

export function Layout() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return (
        <MotionConfig reducedMotion="user">
            <div className="flex min-h-screen flex-col bg-background">
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-primary focus:font-semibold focus:shadow-lg"
                >
                    Skip to main content
                </a>
                <ScrollProgress />
                <TopNavigation />
                <main id="main-content" className="flex-1 pt-16 md:pt-20">
                    <Suspense fallback={<PageSkeleton />}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={pathname}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2, ease: "easeInOut" }}
                            >
                                <Outlet />
                            </motion.div>
                        </AnimatePresence>
                    </Suspense>
                </main>
                <Footer />
            </div>
        </MotionConfig>
    )
}
