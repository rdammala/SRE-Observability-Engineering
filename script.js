// SRE-Observability-Engineering Portfolio — Script
// Scroll animations + intersection observer

document.addEventListener('DOMContentLoaded', () => {
    // Animate elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe all animatable elements
    document.querySelectorAll('.impact-card, .timeline-item, .expertise-category, .philosophy-card, .signal-card, .contact-card').forEach(el => {
        el.classList.add('animate-in');
        observer.observe(el);
    });

    // Smooth active nav indicator based on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.hero-signal-strip span').forEach(s => s.classList.remove('active'));
            }
        });
    });

    // Metric pills counter animation
    const metricPills = document.querySelectorAll('.metric-value');
    const metricObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('counted');
                metricObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    metricPills.forEach(pill => metricObserver.observe(pill));
});

// Add CSS for animations dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .animate-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    .animate-in:nth-child(2) { transition-delay: 0.1s; }
    .animate-in:nth-child(3) { transition-delay: 0.2s; }
    .animate-in:nth-child(4) { transition-delay: 0.3s; }
    .animate-in:nth-child(5) { transition-delay: 0.4s; }
    .animate-in:nth-child(6) { transition-delay: 0.5s; }
`;
document.head.appendChild(style);
