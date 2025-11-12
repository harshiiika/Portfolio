        // Custom Cursor
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Particles Generation
        const particlesContainer = document.getElementById('particles');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
            particlesContainer.appendChild(particle);
        }

        // Scroll Animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

        // Testimonials Carousel
        let currentTestimonial = 0;

        function showTestimonial(index) {
            const testimonials = document.querySelectorAll('.testimonial-card');
            const buttons = document.querySelectorAll('.carousel-btn');
            
            testimonials.forEach(t => t.classList.remove('active'));
            buttons.forEach(b => b.classList.remove('active'));
            
            testimonials[index].classList.add('active');
            buttons[index].classList.add('active');
            currentTestimonial = index;
        }

        // Auto-rotate testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % 3;
            showTestimonial(currentTestimonial);
        }, 5000);

        // Live Activity Feed Rotation
        const activities = [
            "Currently building: StudyMate with React & MongoDB | Learning: Advanced System Design",
            "Just solved: Binary Tree Maximum Path Sum on LeetCode 🎯",
            "Exploring: Microservices Architecture & Docker Compose",
            "Reading: Design Patterns in Modern Software Development",
            "Optimizing: API response times for production LMS"
        ];

        let activityIndex = 0;
        setInterval(() => {
            activityIndex = (activityIndex + 1) % activities.length;
            document.getElementById('activity-text').textContent = activities[activityIndex];
        }, 8000);

        // Random Coffee Counter
        function updateCoffeeCount() {
            const count = Math.floor(Math.random() * 20) + 30;
            document.getElementById('coffee-count').textContent = count;
        }
        updateCoffeeCount();

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Hover effects on buttons
        document.querySelectorAll('.btn, .project-link').forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
                cursorFollower.style.transform = 'scale(1.5)';
            });
            btn.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            });
        });

        // LeetCode & GitHub Stats (Mock data - replace with actual API calls)
        // Note: Real API integration would require CORS proxy or backend
        async function fetchGitHubStats() {
            try {
                // This is a placeholder - actual GitHub API would need authentication
                const repos = 25; // Update with real count from your profile
                document.getElementById('github-repos').textContent = repos + '+';
            } catch (error) {
                console.log('GitHub stats unavailable');
            }
        }

        fetchGitHubStats();

        // Add dynamic typing effect to tagline
        const tagline = document.querySelector('.hero-tagline');
        const text = tagline.textContent;
        tagline.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                tagline.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }

        setTimeout(typeWriter, 500);

        // === VIEW COUNTER USING LOCALSTORAGE ===
function initViewCounter() {
    const key = 'portfolio-views';
    const timestampKey = 'portfolio-views-timestamp';
    const viewElement = document.getElementById('viewCount');

    // Simulate a stored count (replace this with backend API in real use)
    let totalViews = parseInt(localStorage.getItem(key)) || 0;
    let lastVisit = parseInt(localStorage.getItem(timestampKey)) || 0;

    const now = Date.now();
    const twelveHours = 12 * 60 * 60 * 1000; // 12 hours in ms

    // Increment count only if last visit was over 12 hours ago
    if (!lastVisit || now - lastVisit > twelveHours) {
        totalViews++;
        localStorage.setItem(key, totalViews);
        localStorage.setItem(timestampKey, now);
    }

    animateCounter(totalViews, viewElement);
}

// === COUNTER ANIMATION ===
function animateCounter(target, element) {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, duration / steps);
}

// Initialize after DOM loads
document.addEventListener('DOMContentLoaded', initViewCounter);
