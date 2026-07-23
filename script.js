

const revealElements = document.querySelectorAll('.show-on-scroll, .animate-card, .animate-fade-in, .animate-hero');

const revealOnScroll = () => {
  const windowBottom = window.innerHeight * 0.92;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowBottom) {
      element.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Navigation click handler
const navItems = document.querySelectorAll('nav ul li');
const sections = ['home', 'skills', 'services', 'projects', 'contact'];

navItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    // Remove active class from all nav items
    navItems.forEach((li) => li.classList.remove('active'));
    
    // Add active class to clicked item
    item.classList.add('active');
    
    // Scroll to corresponding section
    const sectionId = sections[index];
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
