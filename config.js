   // ==============================================
        // 
        // Portfolio Configuration Object
        // Edit this object to customize your entire portfolio.
        // 
        // ==============================================

        const config = {
            // --- Global Settings ---
            documentTitle: "Blip | Portfolio", // The title that appears in the browser tab
            defaultTheme: "Black Theme", // Must match a 'name' from the themes array
            
            // --- Feature Toggles ---
            features: {
                showThemeSwitcher: true,
                enableMeteorBackground: true,
                showPortfolioCardBorder: true,
                showProfilePicture: true,
                showHeroButtons: true, // Toggles "View Projects" and "Contact" buttons on the Home page
            },
            
            // --- Personal Details ---
            profile: {
                name: "Blip",
                title: "Full-Stack Developer",
                bio: "I'm a passionate developer with a knack for building beautiful, user-friendly applications. I specialize in both front-end and back-end development, turning complex ideas into elegant solutions. Let's create something amazing together.",
                profilePicUrl: "pfp.jpg",
            },

            // --- Navigation and Sections ---
            // 'display' controls if the section and its nav link are shown.
            // 'navLabel' is the text for the navigation link.
            sections: {
                home: { display: true, navLabel: "Home" },
                skills: { display: true, navLabel: "Skills" },
                projects: { display: true, navLabel: "Projects" },
                contact: { display: true, navLabel: "Contact" },
            },
            
            // --- Social Links ---
            // 'display' controls if the link is shown.
            socials: [
                { name: "GitHub", url: "https://github.com/your-username", icon: "fab fa-github", display: true },
                { name: "LinkedIn", url: "https://linkedin.com/in/your-username", icon: "fab fa-linkedin", display: true },
                { name: "Twitter", url: "https://twitter.com/your-username", icon: "fab fa-twitter", display: true },
                { name: "Email", url: "mailto:your-email@example.com", icon: "fas fa-envelope", display: true },
                { name: "Resume", url: "#", icon: "fas fa-file-alt", display: false }, // Example of a disabled link
            ],
            
            // --- Project Items ---
            // 'image' should be a URL. A placeholder is used if the URL is broken.
            projects: [
                {
                    title: "Project Alpha",
                    description: "A web app for project management built with modern tech.",
                    image: "https://cdn.shortpixel.ai/spai/w_585+q_lossy+ret_img+to_webp/therealtimereport.com/wp-content/uploads/2019/08/vps-servers.png",
                    link: "#",
                    linkText: "View Project",
                    tags: ["React", "Node.js", "MongoDB"]
                },
                {
                    title: "Design Studio Site",
                    description: "A responsive website showcasing a design studio's work.",
                    image: "https://cdn.shortpixel.ai/spai/w_585+q_lossy+ret_img+to_webp/therealtimereport.com/wp-content/uploads/2019/08/vps-servers.png",
                    link: "#",
                    linkText: "Visit Site",
                    tags: ["Tailwind CSS", "Animations", "UI/UX"]
                },
                {
                    title: "Mobile Game App",
                    description: "A fun mobile game with custom graphics and a leaderboard.",
                    image: "https://cdn.shortpixel.ai/spai/w_585+q_lossy+ret_img+to_webp/therealtimereport.com/wp-content/uploads/2019/08/vps-servers.png",
                    link: "#",
                    linkText: "View on App Store",
                    tags: ["React Native", "Mobile", "Game Dev"]
                },
                {
                    title: "E-commerce Platform",
                    description: "A scalable e-commerce solution with payment gateways.",
                    image: "https://cdn.shortpixel.ai/spai/w_585+q_lossy+ret_img+to_webp/therealtimereport.com/wp-content/uploads/2019/08/vps-servers.png",
                    link: "#",
                    linkText: "View Project",
                    tags: ["MERN Stack", "Stripe", "Auth"]
                },
                {
                    title: "Data Visualization Dashboard",
                    description: "An interactive dashboard that visualizes complex datasets.",
                    image: "https://cdn.shortpixel.ai/spai/w_585+q_lossy+ret_img+to_webp/therealtimereport.com/wp-content/uploads/2019/08/vps-servers.png",
                    link: "#",
                    linkText: "Check it out",
                    tags: ["D3.js", "Data Science", "API"]
                }
            ],
            
            // --- Skills Section Content ---
            skills: [
                {
                    title: "Front-End Dev",
                    description: "HTML, CSS, JavaScript, React, Tailwind CSS, Redux, Next.js, responsive design."
                },
                {
                    title: "Back-End Dev",
                    description: "Node.js, Express.js, Python, Django, REST APIs, GraphQL."
                },
                {
                    title: "Databases & DevOps",
                    description: "MongoDB, PostgreSQL, Firebase, Docker, CI/CD, Git, GitHub Actions."
                },
                {
                    title: "UI/UX Design",
                    description: "Figma, Sketch, user research, wireframing, prototyping."
                },
                {
                    title: "Mobile Development",
                    description: "React Native, Swift, Kotlin, native module integration."
                }
            ],

            // --- Contact Section Content ---
            contactText: "I'm always open to new opportunities and collaborations. Feel free to reach out to me via any of the platforms below or send me an email directly.",

            // --- Themes ---
            themes: [
                {
                    name: "Black Theme",
                    bg: "bg-black",
                    text: "text-white",
                    cardBg: "bg-gray-950",
                    cardHover: "hover:bg-gray-900",
                    primary: "text-cyan-400",
                    accent: "bg-cyan-500",
                    borderColor: "border-gray-800",
                    filledBtnClasses: "bg-cyan-500 text-white hover:bg-cyan-400",
                    hollowBtnClasses: "border-2 border-gray-700 text-white hover:bg-gray-700/50",
                    tagBg: "bg-white/10",
                    navLinkClasses: "text-white hover:text-white",
                    toggleBtnColor: "text-white",
                    variables: {
                        '--bg-color': '#000000',
                        '--text-color': '#ffffff',
                        '--card-bg': 'rgba(15, 23, 42, 0.4)',
                        '--card-hover-bg': 'rgba(30, 41, 59, 0.4)',
                        '--primary-color': '#00ffff',
                        '--accent-color': '#00ffff',
                        '--border-color': 'rgba(51, 65, 85, 0.4)',
                        '--tag-bg': 'rgba(255, 255, 255, 0.1)',
                    },
                },
                {
                    name: "Modern Light Theme",
                    bg: "bg-slate-50",
                    text: "text-slate-900",
                    cardBg: "bg-slate-200",
                    cardHover: "hover:bg-slate-300",
                    primary: "text-emerald-600",
                    accent: "bg-emerald-500",
                    borderColor: "border-slate-300",
                    filledBtnClasses: "bg-emerald-500 text-white hover:bg-emerald-600",
                    hollowBtnClasses: "border-2 border-slate-300 text-slate-900 hover:bg-slate-300/50",
                    tagBg: "bg-slate-900/10",
                    navLinkClasses: "text-slate-900 hover:text-slate-900",
                    toggleBtnColor: "text-slate-900",
                    variables: {
                        '--bg-color': '#f8fafc',
                        '--text-color': '#1e293b',
                        '--card-bg': '#e2e8f0',
                        '--card-hover-bg': '#cbd5e1',
                        '--primary-color': '#059669',
                        '--accent-color': '#10b981',
                        '--border-color': '#d1d5db',
                        '--tag-bg': 'rgba(30, 41, 59, 0.1)',
                    },
                }
            ]
        };