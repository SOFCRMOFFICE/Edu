// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// Floating animations for profile badges
const floatingBadges = document.querySelectorAll('.floating-badge');
floatingBadges.forEach((badge, index) => {
    gsap.to(badge, {
        y: gsap.utils.random(-20, 20),
        x: gsap.utils.random(-10, 10),
        rotation: gsap.utils.random(-5, 5),
        duration: gsap.utils.random(3, 5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2
    });
});

// Hero text animation
gsap.from('.hero-text', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Stats cards animation
gsap.from('.stat-card', {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: '#stats-section',
        start: 'top 80%'
    }
});

// Productivity section animation
gsap.from('.prod-item', {
    opacity: 0,
    x: -30,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
        trigger: '#productivity-section',
        start: 'top 70%'
    }
});

// Course cards animation
gsap.from('.course-card', {
    opacity: 0,
    y: 50,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
        trigger: '#courses',
        start: 'top 70%'
    }
});

// Testimonials animation
// gsap.from('.testimonial-item', {
//     opacity: 0,
//     scale: 0.9,
//     duration: 0.6,
//     stagger: 0.2,
//     scrollTrigger: {
//         trigger: '#testimonials-section',
//         start: 'top 70%'
//     }
// });

// Pricing animation
gsap.from('.pricing-item', {
    opacity: 0,
    x: 50,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
        trigger: '#pricing-section',
        start: 'top 70%'
    }
});

// About section animation
gsap.from('.about-item', {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: '#about',
        start: 'top 70%'
    }
});

// Awards animation
gsap.from('.award-item', {
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: {
        trigger: '#awards',
        start: 'top 70%'
    }
});

// Gallery animation
gsap.from('.gallery-item', {
    opacity: 0,
    scale: 0.9,
    duration: 0.5,
    stagger: 0.1,
    scrollTrigger: {
        trigger: '#gallery',
        start: 'top 70%'
    }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
    // Close on link click (improves UX)
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => menu.classList.add('hidden'));
    });
  }
  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80 });
      }
    });
  });
  ['.prod-item', '.testimonial-item', '.about-item', '.award-item', '.gallery-item', '.pricing-item'].forEach((sel) => {
    gsap.from(sel, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: sel,
        start: 'top 80%'
      }
    });
  });
});