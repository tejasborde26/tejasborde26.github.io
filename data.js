// Portfolio Data - Separated for easy migration to React (props/state)
const portfolioData = {
    personal: {
        name: "Tejas Borde",
        title: "Software Engineer",
        tagline: "Building scalable systems and innovative solutions",
        email: "tejasborde99@gmail.com",
        phone: "7888008290",
        github: "tejasborde",
        linkedin: "linkedin.com/in/tejasborde",
        location: "Pune, India"
    },

    education: {
        institution: "Pimpri Chinchwad College of Engineering, Pune",
        degree: "B.E. Computer Science",
        affiliation: "Affiliated to Savitribai Phule Pune University",
        duration: "August, 2019 - June, 2023",
        gpa: "9.82/10"
    },

    skills: {
        languages: ["Java", "Python", "C/C++", "Go", "JavaScript"],
        frameworks: ["Node.js", "React.js", "Spring", "Spring Boot", "LangChain", "Flask"],
        databases: ["PostgreSQL", "MySQL", "MongoDB"],
        cloud: ["Microsoft Azure", "AWS", "Docker", "Kubernetes", "Salesforce", "Informatica Cloud"],
        versionControl: ["Git", "GitHub", "GitLab", "BitBucket"],
        tools: ["Unix Shell", "Mobaxterm", "Putty", "VS Code", "IntelliJ", "GoLand", "PyCharm"]
    },

    experience: [
        {
            company: "Cohesity, Pune",
            position: "Member of Technical Staff - II",
            duration: "September 2025 – Present",
            current: true,
            achievements: [
                "Designed and implemented an automated customer onboarding system for Helios (SaaS platform) using event-driven architecture, reducing manual intervention by 80% through seamless Salesforce integration.",
                "Architected and implemented a multi-tenancy framework for Helios, enabling secure tenant isolation and independent data management across multiple isolated environments within a unified account structure.",
            ]
        },
        {
            company: "Druva Data Solutions, Pune",
            position: "Software Engineer",
            duration: "April 2025 – August 2025",
            current: true,
            achievements: [
                "Designed and implemented a Golang microservice to periodically fetch and process Indicators of Compromise (IOCs) from the CISA server, enabling automated threat intelligence ingestion."
            ]
        },
        {
            company: "Veritas Technologies, Pune",
            position: "Associate Software Engineer",
            duration: "January 2023 – April 2025",
            current: false,
            achievements: [
                "Implemented a multi-person authorization framework in a Spring microservices architecture, ensuring critical operations undergo a four-eye check before execution to enhance security and compliance",
                "Developed Single File Restore capabilities for Azure VMs by leveraging backup copies to enable efficient and precise file recovery.",
                "Implemented a comprehensive API and Database upgrade testing framework to ensure reliable service integration and seamless database migrations."
            ]
        }
    ],

    projects: [
        {
            title: "Database Upgrade Test Framework",
            technologies: ["Java", "Docker", "TestContainers"],
            description: [
                "Developed a Java-based framework to ensure sql scripts are compatible for upgrades.",
                "Integrated the framework with an in-house build-test engine to validate SQL changelogs before PR merge."
            ],
            icon: "🗄️"
        },
        {
            title: "Search Over Secondary Data",
            technologies: ["Python", "LangChain", "Llama3", "OpenAI"],
            description: [
                "Built a framework using the LangChain library to index secondary data and enable natural language search capabilities."
            ],
            icon: "🔍"
        },
        {
            title: "Malware Scan",
            technologies: ["C/C++"],
            description: [
                "Integrated malware scanning functionality into the existing backup flow for VMware workloads.",
                "Implemented termination of the backup process if the Virtual Machine Disk (VMDK) of the VMware workload is identified as infected with malware."
            ],
            icon: "🛡️"
        },
        {
            title: "Radyance",
            technologies: ["Node.js", "React.js", "MongoDB", "Razorpay Api", "AWS EC2", "Linux", "Nginx"],
            description: [
                "Developed a Full Stack Application using JavaScript frameworks such as React.js, Node.js for affiliate marketing.",
                "It involves user registration/login, referral scheme, listing user's income on dashboard, payout, etc",
                "Developed administrative features for managing courses, users, payouts, and other related details."
            ],
            icon: "💼"
        },
        {
            title: "Skill Evaluation Portal",
            technologies: ["NodeJs", "ReactJs", "MongoDB", "Linux", "Nginx", "GitLab APIs"],
            description: [
                "Developed a Full Stack web Application using JavaScript frameworks such as React.js, Node.js, MongoDB, GitLab CI/CD features to take assessments of newly hired trainees in C/C++/Embedded C.",
                "It involves user registration, GitLab authentication, Test Scheduling, Score Calculation, Reporting, etc"
            ],
            icon: "📝"
        }
    ]
};

// Export for ES6 modules (React-ready)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

