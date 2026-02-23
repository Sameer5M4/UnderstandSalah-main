export const whatIsUnderstandSalah = {
    hero: {
        title: {
            prefix: "What is",
            highlight: "UnderstandSalah",
            suffix: "?"
        },
        subtitle: "Smart Islamic Learning Solution",
        description: "UnderstandSalah is a Smart solution designed for Masajid and educational institutions that not only displays prayer timings but also: "
    },

    features: [
        {
            id: "real-time-translations",
            heading: "Understand Salah with Real-Time Translations",
            description: "Displays the meanings of verses recited in Salah on a Jumbo TV — and also makes them accessible anytime, anywhere through the Qlingo mobile app",
            icon: "book-open"
        },
        {
            id: "interactive-learning",
            heading: "Interactive Learning for Kids & Youth",
            description: "Engages kids and youth through gamification & Quran centric AI powered LMS.",
            icon: "gamepad-2"
        },
        {
            id: "community-bonds",
            heading: "Strengthening Community Bonds",
            description: "Keeps the community connected with announcements & donations",
            icon: "users"
        },
        {
            id: "knowledge-hub",
            heading: "Reviving the Masjid as a Knowledge Hub",
            description: "Revives the Masjid's original role as the centre of learning and knowledge",
            icon: "graduation-cap"
        }
    ],

    useCases: {
        title:
        {
            prefix: "Where Can It",
            highlight: " Be Used",
            suffix: "?"
        },
        items: [
            { name: "Masajid", image: "/images/PNG/masjid.png", description: "Central place of worship and learning for the community." },
            { name: "Schools", image: "/images/PNG/school.png", description: "Empowering students with Islamic knowledge and values." },
            { name: "Homes", image: "/images/PNG/home.png", description: "Bringing spiritual learning and practice to every household." },
            { name: "Colleges & Universities", image: "/images/PNG/college.png", description: "Supporting higher education with faith-based resources." },
            { name: "Hostel", image: "/images/PNG/hostel.png", description: "Providing guidance and community for students away from home." },
            { name: "Madaaris", image: "/images/PNG/madaaris.png", description: "Traditional centers for Islamic education and scholarship." }
        ]
    },

    statistics: [
        {
            value: "24/7",
            label: "Always Available Learning",
            color: "teal"
        },
        {
            value: "100+",
            label: "Educational Content Modules",
            color: "teal"
        },
        {
            value: "15+",
            label: "Supported Languages",
            color: "teal"
        }
    ],
    devicePreview: {
        title: "Smart Islamic Display",
        subtitle: "AI-Powered Learning Experience"
    },
    images: ['/images/namaz.png', '/images/namaz2.png', '/images/azkar.png',
        '/images/template/heritage.png',
        '/images/template/elegant.png',
        '/images/template/classic1.png',
        '/images/template/classic2.png',
        '/images/template/classic3.png',
        '/images/template/classic4.png',
        '/images/template/classic5.png'
    ],
} as const;

export const features = [
    {
        id: 1,
        title: "Smart Azaan Timings Display",
        description: "Much more than a digital clock — displays spiritual and educational content throughout the day.",
        
        
        color: "#1e3a8a",
        benefits: ["Accurate prayer times", "Educational content", "Spiritual reminders"],
        image: "/images/features/timing.jpg"
    },
    {
        id: 2,
        title: "Salah Meaning",
        description: "After each Salah, the meaning of verses recited by the Imam is shown in local language.",

        color: "#0d9488",
        benefits: ["Real-time translations", "AI verse detection", "Local language support"],
        image: "/images/features/salah.jpg"
    },
    {
        id: 3,
        title: "Azkaar & Duas Screen",
        description: "Displays Tasbeeh, Istighfar, and Sunnah Duas automatically after prayer completion.",
   
        color: "#16a34a",
        benefits: ["Automated display", "Authentic duas", "Post-prayer guidance"],
        image: "/images/features/azkar.jpg"
    },
    {
        id: 4,
        title: "Quran Centric AI Powered LMS",
        description: "Engages kids and youth with gamified Quran learning supported by AI-powered LMS.",
       
        color: "#3b82f6",
        benefits: ["Gamified learning", "AI-assisted progress", "Youth engagement"],
        image: "/images/features/lms.jpg"
    },
    {
        id: 5,
        title: "Hadith & Verse of the Day",
        description: "Daily reminder that nurtures reflection and action with authentic Islamic content.",
        
        color: "#f59e0b",
        benefits: ["Daily inspiration", "Authentic sources", "Spiritual growth"],
        image: "/images/features/hadith.jpg"

    },
    {
        id: 6,
        title: "Announcements & Events",
        description: "Juma schedules, programs, Nikah info — all visible without mic interruption.",
        
        color: "#dc2626",
        benefits: ["Silent announcements", "Event management", "Community updates"],
        image: "/images/features/announcements.jpg"
    },
    {
        id: 7,
        title: "Donation Transparency",
        description: "Live fund updates and balance reports with full transparency for community trust.",
      
        color: "#7c3aed",
        benefits: ["Transparent reporting", "Live updates", "Builds community trust"],
        image: "/images/features/donation.jpg"
    },
    {
        id: 8,
        title: "Gamification & Qlingo App",
        description: "Seamlessly connects with Qlingo app to gamify learning and boost engagement.",

        color: "#f97316",
        benefits: ["Fun learning", "Cross-platform sync", "Youth engagement"],
        image: "/images/features/qlingo.jpg"
    },
    {
        id: 9,
        title: "Multilingual Support",
        description: "Supports multiple languages for wider community access and inclusivity.",
        
        color: "#10b981",
        benefits: ["Inclusive access", "Local translations", "Global reach"],
        image: "/images/features/multilingual.jpg"
    }
];
