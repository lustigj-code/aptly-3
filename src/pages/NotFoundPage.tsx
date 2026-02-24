import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Button } from "../components/ui/button"
import { ArrowRight } from "lucide-react"

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <motion.div
        className="text-center max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="text-8xl sm:text-9xl font-extrabold text-primary/10 mb-4">404</h1>
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">Page not found</h2>
        <p className="text-gray-600 mb-8 text-lg">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="rounded-full px-8 py-6 bg-accent text-primary hover:bg-teal-light font-bold text-base group">
            Return Home
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
