
        // ==============================================
        // 
        // Main Application Logic
        // Do not edit below this line unless you are a developer.
        // 
        // ==============================================
        document.addEventListener('DOMContentLoaded', () => {

            const docTitle = document.getElementById('doc-title');
            const pageTitle = document.getElementById('page-title');
            const homeName = document.getElementById('home-name');
            const homeTitle = document.getElementById('home-title');
            const homeBio = document.getElementById('home-bio');
            const homeLinks = document.getElementById('home-links');
            const viewProjectsBtn = document.getElementById('view-projects-btn');
            const contactBtn = document.getElementById('contact-btn');
            const contactText = document.getElementById('contact-text');
            const skillsContainer = document.getElementById('skills-container');
            const projectsContainer = document.getElementById('projects-container');
            const socialLinksContainer = document.getElementById('social-links');
            const themeToggleBtn = document.getElementById('theme-toggle-btn');
            const themeSwitcher = document.getElementById('theme-switcher');
            const pages = document.querySelectorAll('.page-content');
            const body = document.body;
            const portfolioCard = document.getElementById('portfolio-card');
            const header = document.querySelector('header');
            const contactCard = document.getElementById('contact-card');
            const meteorContainer = document.getElementById('meteor-container');
            const mainNav = document.getElementById('main-nav');
            
            let currentThemeIndex = config.themes.findIndex(t => t.name === config.defaultTheme) || 0;

            const createMeteors = () => {
                meteorContainer.innerHTML = '';
                if (config.features.enableMeteorBackground) {
                    const numMeteors = 25;
                    for (let i = 0; i < numMeteors; i++) {
                        const meteor = document.createElement('div');
                        meteor.className = 'meteor';
                        meteor.style.left = `${Math.random() * 100}%`;
                        meteor.style.top = `${Math.random() * 100}%`;
                        meteor.style.animationDelay = `${Math.random() * 15}s`;
                        meteor.style.animationDuration = `${5 + Math.random() * 10}s`;
                        meteorContainer.appendChild(meteor);
                    }
                }
            };
            
            // Functions to render content
            const renderHome = (theme) => {
                homeName.textContent = config.profile.name;
                homeName.className = `text-4xl md:text-5xl font-extrabold tracking-tight ${theme.primary} transition-colors duration-300 code-font`;
                homeTitle.textContent = config.profile.title;
                homeBio.textContent = config.profile.bio;

                if (config.features.showHeroButtons) {
                    homeLinks.style.display = 'flex';
                    viewProjectsBtn.textContent = "View Projects";
                    viewProjectsBtn.className = `nav-link px-4 py-2 rounded-none font-semibold shadow-lg transition-transform transform hover:scale-[1.02] ${theme.filledBtnClasses}`;
                    contactBtn.textContent = "Contact";
                    contactBtn.className = `nav-link px-4 py-2 rounded-none font-semibold transition-transform transform hover:scale-[1.02] ${theme.hollowBtnClasses}`;
                } else {
                    homeLinks.style.display = 'none';
                }

                const pfpContainer = document.getElementById('pfp-container');
                if (config.features.showProfilePicture && config.profile.profilePicUrl) {
                    pfpContainer.innerHTML = `<img src="${config.profile.profilePicUrl}" alt="Profile Picture" class="w-36 h-36 rounded-full mx-auto shadow-lg transition-transform duration-300 transform hover:scale-105 border-4 border-current">`;
                } else {
                    pfpContainer.innerHTML = '';
                }
            };

            const renderSkills = (theme) => {
                skillsContainer.innerHTML = '';
                config.skills.forEach(skill => {
                    const card = document.createElement('div');
                    card.className = `p-4 rounded-none shadow-lg transition-all duration-300 transform hover:scale-[1.02] ${theme.cardBg} ${theme.cardHover} border ${theme.borderColor}`;
                    
                    card.innerHTML = `
                        <h3 class="text-lg font-bold mb-1 ${theme.primary} code-font transition-colors duration-300">${skill.title}</h3>
                        <p class="text-xs opacity-80 ${theme.text} transition-colors duration-300">${skill.description}</p>
                    `;
                    skillsContainer.appendChild(card);
                });
            };

            const renderProjects = (theme) => {
                projectsContainer.innerHTML = '';
                config.projects.forEach(item => {
                    const card = document.createElement('div');
                    card.className = `p-4 rounded-none shadow-lg transition-all duration-300 transform hover:scale-[1.02] ${theme.cardBg} ${theme.cardHover} border ${theme.borderColor} group`;
                    
                    const tagsHtml = item.tags.map(tag => `<span class="inline-block rounded-none px-2 py-0.5 text-[10px] font-semibold ${theme.primary} ${theme.tagBg} transition-colors duration-300 code-font">${tag}</span>`).join('');
                    
                    card.innerHTML = `
                        <div class="rounded-none overflow-hidden mb-2">
                            <img src="${item.image}" alt="${item.title}" class="w-full h-auto object-cover rounded-none transform group-hover:scale-105 transition-transform duration-500" onerror="this.onerror=null; this.src='https://placehold.co/800x600/94a3b8/1e293b?text=Image+Unavailable';">
                        </div>
                        <h3 class="text-xl font-bold mb-1 ${theme.text} transition-colors duration-300 code-font">${item.title}</h3>
                        <p class="text-xs opacity-80 mb-2 ${theme.text} transition-colors duration-300">${item.description}</p>
                        <div class="flex flex-wrap gap-1 mb-2">
                            ${tagsHtml}
                        </div>
                        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="inline-block px-3 py-1 text-sm rounded-none font-semibold text-white ${theme.accent} transition-transform transform hover:scale-[1.05]">
                            ${item.linkText}
                        </a>
                    `;
                    projectsContainer.appendChild(card);
                });
            };

            const renderContact = (theme) => {
                contactText.textContent = config.contactText;
                socialLinksContainer.innerHTML = '';
                config.socials.forEach(social => {
                    if (social.display) {
                        const link = document.createElement('a');
                        link.href = social.url;
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                        // Use CSS variables for hover color to ensure consistency
                        link.className = `text-2xl ${theme.text} transition-colors duration-300 hover:text-[var(--primary-color)]`;
                        link.innerHTML = `<i class="${social.icon}"></i>`;
                        socialLinksContainer.appendChild(link);
                    }
                });
            };

            const applyTheme = (theme) => {
                const root = document.documentElement;
                for (const [key, value] of Object.entries(theme.variables)) {
                    root.style.setProperty(key, value);
                }
                body.className = `antialiased ${theme.bg} ${theme.text} flex items-center justify-center min-h-screen transition-colors duration-500 p-4 md:p-8`;
                portfolioCard.className = `card-container w-full max-w-4xl h-[80vh] rounded-none shadow-2xl ${theme.cardBg} relative overflow-hidden z-20`;
                if (config.features.showPortfolioCardBorder) {
                    portfolioCard.classList.add('border', theme.borderColor);
                } else {
                    portfolioCard.classList.remove('border', theme.borderColor);
                }
                header.className = `sticky top-0 z-50 p-4 md:p-6 flex justify-between items-center ${theme.cardBg} bg-opacity-80 backdrop-filter backdrop-blur-lg shadow-md`;
                pageTitle.className = `text-2xl font-bold tracking-tight ${theme.primary} transition-colors duration-300 code-font`;
                contactCard.className = `max-w-3xl mx-auto rounded-none p-6 md:p-8 shadow-2xl ${theme.cardBg}`;
                if (config.features.showPortfolioCardBorder) {
                    contactCard.classList.add('border', theme.borderColor);
                } else {
                    contactCard.classList.remove('border', theme.borderColor);
                }
                
                // Re-render content with the new theme
                renderHome(theme);
                renderSkills(theme);
                renderProjects(theme);
                renderContact(theme);
                createMeteors();
                
                // Dynamically update nav link and toggle button colors
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.className = `nav-link relative transition-colors duration-300 ${theme.navLinkClasses}`;
                });
                themeToggleBtn.className = `flex items-center justify-center rounded-none transition-colors duration-300 ${theme.toggleBtnColor}`;
            };

            const toggleTheme = () => {
                currentThemeIndex = (currentThemeIndex + 1) % config.themes.length;
                applyTheme(config.themes[currentThemeIndex]);
            };

            const renderNav = () => {
                mainNav.innerHTML = '';
                for (const [id, section] of Object.entries(config.sections)) {
                    if (section.display) {
                        const li = document.createElement('li');
                        const a = document.createElement('a');
                        a.href = `#${id}`;
                        // Initial class without theme-specific colors, which will be added by applyTheme
                        a.className = 'nav-link transition-colors duration-300 relative';
                        a.textContent = section.navLabel;
                        li.appendChild(a);
                        mainNav.appendChild(li);
                    }
                }
                // Add click listeners to the newly created links
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const hash = link.getAttribute('href');
                        window.history.pushState(null, '', hash);
                        handleNavigation(hash);
                    });
                });
            };

            const handleNavigation = (hash) => {
                pages.forEach(page => {
                    page.classList.remove('active');
                });
                
                const targetId = hash.substring(1);
                const targetPage = document.getElementById(targetId);
                
                if (targetPage && config.sections[targetId].display) {
                    targetPage.classList.add('active');
                    targetPage.scrollTop = 0; // Reset scroll position for each section
                } else if (config.sections.home.display) {
                    // Fallback to home if the target is invalid or disabled
                    document.getElementById('home').classList.add('active');
                    window.history.replaceState(null, '', '#home');
                }

                // Update active nav link
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === hash) {
                        link.classList.add('active');
                    }
                });
                
                const currentTheme = config.themes[currentThemeIndex];
                renderHome(currentTheme);
                renderSkills(currentTheme);
                renderProjects(currentTheme);
                renderContact(currentTheme);
            };
            
            // Initial setup
            docTitle.textContent = config.documentTitle;
            pageTitle.textContent = config.profile.name;
            renderNav();
            
            // Hide or show the theme switcher based on config
            themeSwitcher.style.display = config.features.showThemeSwitcher ? 'block' : 'none';

            applyTheme(config.themes[currentThemeIndex]);
            handleNavigation(window.location.hash || '#home');

            // Event Listeners
            window.addEventListener('popstate', () => {
                handleNavigation(window.location.hash || '#home');
            });
            
            themeToggleBtn.addEventListener('click', toggleTheme);
        });
 