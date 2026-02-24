export type Service = {
    slug: string
    title: string
    shortTitle: string
    description: string
    longDescription: string
    features: string[]
    image: string
    color: string
    gradient: string
    promoVideoId?: string
}

export const services: Service[] = [
    {
        slug: "custom-course-creation",
        title: "Custom Course Creation",
        shortTitle: "CREATE",
        description: "End-to-end course development, video production, and assessment design for modern learners.",
        longDescription: "Aptly's Custom Course Creation service provides organizations with comprehensive end-to-end course development. From initial concept and curriculum design through video production, assessment creation, and LMS integration, our team of experts handles every aspect of building engaging, effective online learning experiences. We work closely with your subject matter experts to translate complex topics into clear, interactive courses that drive real learning outcomes.",
        features: ["Course Development", "Video Production", "Assessment Design", "LMS Integration"],
        image: "https://uploads.teachablecdn.com/attachments/WNHLUZCGSlWfhMz3N3Ud_Course-Creation-1.png",
        color: "accent",
        gradient: "from-accent/20 to-teal-light/30",
        promoVideoId: "dQw4w9WgXcQ"
    },
    {
        slug: "student-services",
        title: "Learner Services",
        shortTitle: "SUPPORT",
        description: "Comprehensive support services based on deep understanding of instructional design and content creation.",
        longDescription: "Our Learner Services ensure every student has the support they need to succeed. Aptly manages student communications, forum moderation, progress tracking, and feedback analysis at scale. Drawing on our deep understanding of instructional design and online education, we provide responsive, empathetic support that keeps learners engaged and moving forward. Our team handles thousands of student interactions daily across multiple platforms and languages.",
        features: ["Student Communications", "Forum Moderation", "Progress Tracking", "Feedback Analysis"],
        image: "https://uploads.teachablecdn.com/attachments/6d9sIWP9TDCwljxnvhyF_Approach+%284%29.png",
        color: "primary",
        gradient: "from-primary/20 to-secondary/30"
    },
    {
        slug: "accessibility",
        title: "Accessibility Services",
        shortTitle: "ACCESS",
        description: "Ensuring your content meets the highest standards of inclusivity and universal design principles.",
        longDescription: "Aptly's Accessibility Services ensure that your educational content is inclusive and available to all learners. We provide comprehensive accessibility audits, document remediation, captioning services, alt text creation, and color contrast optimization. Our team follows WCAG guidelines and universal design principles to make sure every learner can access and benefit from your content, regardless of ability.",
        features: ["Document Accessibility", "Captioning Services", "Alt Text Creation", "Color Contrast"],
        image: "https://uploads.teachablecdn.com/attachments/saazP7XqSvm2E0RAMET4_Accessibility-Image.png",
        color: "secondary",
        gradient: "from-secondary/20 to-teal-light/30"
    }
]
