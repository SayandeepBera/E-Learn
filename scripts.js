document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    // Toggle mobile menu
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    // Data for course details
    const courses = {
        1: {
            title: 'Web Development',
            description: 'Learn HTML, CSS, and JavaScript, and build modern websites using the latest standards and tools. This course covers everything from basics to advanced topics including responsive design, accessibility, and frameworks.'
        },
        2: {
            title: 'Data Science',
            description: 'Master data analysis, machine learning models, and data visualization techniques using Python, R, and modern libraries. This course includes real-world projects and case studies to deepen understanding.'
        },
        3: {
            title: 'Digital Marketing',
            description: 'Understand the essential marketing strategies for the digital age including SEO, SEM, content marketing, and social media campaigns. Gain practical skills to boost brand presence and convert leads.'
        },
        4: {
            title: 'UI/UX Design',
            description: 'Learn how to design user-friendly interfaces and experiences through best practices, wireframing, prototyping, and user research.'
        },
        5: {
            title: 'Python Programming',
            description: 'Get proficient in Python programming from basics to advanced topics including scripting, automation, and data manipulation.'
        }
    };

    // Modal elements
    const modal = document.getElementById('course-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const closeModal = document.getElementById('close-modal');

    // Show course details in modal
    const detailButtons = document.querySelectorAll('.btn-detail');
    detailButtons.forEach(button => {
        button.addEventListener('click', () => {
            const courseId = button.closest('.course-card').dataset.course;
            modalTitle.textContent = courses[courseId].title;
            modalDesc.textContent = courses[courseId].description;
            modal.style.display = 'flex';
            modal.setAttribute('aria-hidden', 'false');
            // Set focus inside modal (for accessibility)
            closeModal.focus();
        });
    });

    // Close modal event
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    });

    // Close modal on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    });
});
