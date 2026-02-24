export type Course = {
    slug: string
    title: string
    subtitle: string
    description: string
    longDescription: string
    duration: string
    level: string
    students: string
    rating: string
    type: "Professional Certificate" | "Specialization" | "Course"
    platform: "coursera" | "edx" | "teachable"
    url: string
    programSlug?: string
    programName?: string
    testimonials: { quote: string; name: string; role: string }[]
}

export const courses: Course[] = [
    {
        slug: "meta-social-media-marketing",
        title: "Meta Social Media Marketing",
        subtitle: "Professional Certificate Program",
        description: "Launch your career in social media marketing. Build job-ready skills for an in-demand career.",
        longDescription: "This Professional Certificate program, developed by Meta and Aptly, prepares learners for an entry-level career in social media marketing. Through a series of courses, you'll learn to establish an online presence, build a following, and manage social media accounts for businesses. You'll also gain practical experience in creating and managing ads on Facebook and Instagram.",
        duration: "7 months",
        level: "Beginner",
        students: "1,200,000+",
        rating: "4.8",
        type: "Professional Certificate",
        platform: "coursera",
        url: "https://www.coursera.org/professional-certificates/facebook-social-media-marketing",
        testimonials: [
            { quote: "This program completely changed my career trajectory. The hands-on projects gave me real-world skills.", name: "Sarah M.", role: "Social Media Manager" },
            { quote: "The Meta certificate opened doors I didn't know existed. Highly recommend!", name: "James L.", role: "Digital Marketing Specialist" }
        ]
    },
    {
        slug: "meta-marketing-analytics",
        title: "Meta Marketing Analytics",
        subtitle: "Professional Certificate Program",
        description: "Gain the skills you need to analyze marketing data and make data-driven decisions.",
        longDescription: "Developed with Meta, this program teaches you to collect, sort, evaluate, and visualize marketing data. You'll learn to use analytics tools to measure the effectiveness of marketing campaigns, understand customer behavior, and present insights to stakeholders. Perfect for anyone looking to transition into a data-driven marketing role.",
        duration: "6 months",
        level: "Intermediate",
        students: "350,000+",
        rating: "4.9",
        type: "Professional Certificate",
        platform: "coursera",
        url: "https://www.coursera.org/professional-certificates/facebook-marketing-analytics",
        testimonials: [
            { quote: "The analytics skills I learned here are ones I use every single day at work.", name: "Priya K.", role: "Marketing Analyst" },
            { quote: "Best investment in my career. The curriculum is extremely practical.", name: "Michael R.", role: "Data Marketing Lead" }
        ]
    },
    {
        slug: "meta-data-analyst",
        title: "Meta Data Analyst",
        subtitle: "Professional Certificate Program",
        description: "Prepare for a career in data analytics with training from Meta experts.",
        longDescription: "This program equips learners with the foundational skills needed for a data analyst role. Through hands-on projects, you'll gain proficiency in data collection, cleaning, analysis, and visualization. The curriculum covers SQL, spreadsheets, Python basics, and Tableau, preparing you for entry-level data analyst positions.",
        duration: "5 months",
        level: "Beginner",
        students: "280,000+",
        rating: "4.7",
        type: "Professional Certificate",
        platform: "coursera",
        url: "https://www.coursera.org/professional-certificates/meta-data-analyst",
        programSlug: "meta-social-media-marketing",
        programName: "Meta Social Media Marketing Professional Certificate",
        testimonials: [
            { quote: "Went from zero data skills to landing a job as a junior data analyst in 6 months.", name: "Alex T.", role: "Junior Data Analyst" }
        ]
    },
    {
        slug: "marketing-with-tiktok",
        title: "Marketing with TikTok Specialization",
        subtitle: "Start marketing on TikTok",
        description: "Learn to create effective TikTok marketing campaigns, understand the platform's unique features, and build engaging content strategies.",
        longDescription: "This specialization dives deep into TikTok as a marketing platform. You'll learn content creation strategies, audience targeting, advertising on TikTok, and measuring campaign performance. Whether you're a marketer looking to expand your toolkit or a business owner wanting to leverage TikTok, this program provides everything you need.",
        duration: "4 courses",
        level: "Beginner",
        students: "15,000+",
        rating: "4.8",
        type: "Specialization",
        platform: "coursera",
        url: "https://www.coursera.org/specializations/marketing-with-tiktok",
        testimonials: [
            { quote: "Finally understood TikTok marketing after this course. Our engagement went up 300%.", name: "Emma W.", role: "Content Creator" }
        ]
    },
    {
        slug: "search-advertising-google",
        title: "Search Advertising with Google",
        subtitle: "Prepare for a Role in Search Marketing",
        description: "Master Google Ads fundamentals, search campaign optimization, and certification preparation.",
        longDescription: "This specialization prepares you for a role in search engine marketing. You'll master Google Ads, learn to create and optimize search campaigns, understand keyword strategies, and prepare for Google certification exams. The hands-on projects simulate real-world scenarios you'll encounter in search marketing roles.",
        duration: "3 courses",
        level: "Intermediate",
        students: "22,000+",
        rating: "4.9",
        type: "Specialization",
        platform: "coursera",
        url: "https://www.coursera.org/specializations/search-advertising-google",
        testimonials: [
            { quote: "Got my Google Ads certification right after completing this. The prep material was spot on.", name: "David H.", role: "SEM Specialist" }
        ]
    },
    {
        slug: "tiktok-for-business",
        title: "TikTok for Business",
        subtitle: "Build your business presence",
        description: "Understand how to leverage TikTok's business features, create compelling content, and drive business results.",
        longDescription: "This course teaches you how to use TikTok as a powerful business tool. Learn to create a TikTok business account, develop content strategies, understand the algorithm, and measure your business impact on the platform. Perfect for entrepreneurs and small business owners looking to tap into TikTok's massive audience.",
        duration: "4 weeks",
        level: "Beginner",
        students: "18,500+",
        rating: "4.7",
        type: "Course",
        platform: "coursera",
        url: "https://www.coursera.org/learn/tiktok-for-business",
        programSlug: "marketing-with-tiktok",
        programName: "Marketing with TikTok Specialization",
        testimonials: [
            { quote: "Short, practical, and immediately applicable. My business TikTok took off after this.", name: "Lisa C.", role: "Small Business Owner" }
        ]
    }
]
