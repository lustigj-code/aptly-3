const partners = ["Coursera", "Meta", "Google", "Intuit", "edX", "Adobe", "HRCI", "CVS"]

export function PartnerLogos() {
    const allPartners = [...partners, ...partners, ...partners]

    return (
        <div className="flex animate-marquee whitespace-nowrap items-center">
            {allPartners.map((name, i) => (
                <span
                    key={i}
                    className="mx-12 text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-400 hover:text-primary transition-colors duration-300 select-none"
                >
                    {name}
                </span>
            ))}
        </div>
    )
}
