export const navigationData = {
    logo: {
        text: "UnderstandSalah",
        icon: "US",
        image: "/images/uqa/logo.png"
    },

    menuItems: [
        {
            label: "Home",
            path: "/",
            type: "link"
        },
        {
            label: "Product",
            type: "dropdown",
            items: [
                { label: "What is UnderstandSalah?", path: "/product", section: "product-overview" },
                { label: "Features", path: "/product", section: "features" },
                { label: "How does it work", path: "/product", section: "how-it-works" },
                { label: "Benefits at a Glance", path: "/product", section: "benefits-at-a-glance" },
                { label: "Where can it be used?", path: "/product", section: "where-can-it-be-used" }
            ]

        },
        {
            label: "Why",
            type: "dropdown",
            items: [
                { label: "Why should we Understand Salah?", path: "/why", section: "why-understand" },
                { label: "Why kids and Youth must be addressed?", path: "/why", section: "youth-focus" },
                { label: "Common Mistakes in Salah", path: "/why", section: "common-mistakes" }
            ]
        },
        {
            label: "Qlingo",
            type: "dropdown",
            items: [
                { label: "Features and Benefits", path: "/qlingo", section: "qlingo-features" },
                {
                    label: "Download",
                    path: "https://play.google.com/store/apps/details?id=uqa.backtoquran",
                    external: true
                }
            ]
        },
        {
            label: "Templates",
            path: "/templates",
            type: "link",
            section: "templates"
        },
        {
            label: "Download",
            type: "dropdown",
            items: [
                {
                    label: "QLingo App",
                    path: "https://play.google.com/store/apps/details?id=uqa.backtoquran",
                    external: true
                },
                {
                    label: "Salah Recorder App",
                    path: "https://play.google.com/store/apps/details?id=com.uqa.imamapp",
                    external: true
                },
                {
                    label: "Understand Salah App",
                    path: "http://panel.understandsalah.com/master/assets/app/azaanclock.apk",
                    external: true
                },
                {
                    label: "Understand Salah Brochure",
                    path: "/understand_salah_brochure_v2.pdf",
                    external: true
                },
                {
                    label: "Urdu Promo Video",
                    path: "https://www.youtube.com/watch?v=BUrtHs_DdKw",
                    external: true
                },
                {
                    label: "English Promo Video",
                    path: "https://www.youtube.com/watch?v=9D0ZsDuPYFQ",
                    external: true
                }

            ]
        },
        {
            label: "About Us",
            type: "dropdown",
            items: [
                { label: "About Us", path: "/about", section: "about-us" },
                { label: "Terms & Conditions", path: "/about", section: "terms" },
                { label: "Privacy Policy", path: "/about", section: "privacy" },
                { label: "Opportunities for?", path: "/partner", section: "partnership-opportunities" },
                { label: "Why partner with us?", path: "/partner", section: "why-partner" },
                { label: "Contact Us", path: "/contact", section: "contact-us", isContact: true },

            ]
        },
        {
            label: "Login",
            type: "dropdown",
            isButton: true,
            items: [
                { label: "Login", path: "https://panel.understandsalah.com/login", external: true },
                { label: "Signup", path: "https://panel.understandsalah.com", external: true }
            ]
        },


    ]
};