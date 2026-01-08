// Function to switch between sections
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show the clicked section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Button functions
function welcomeMessage() {
    alert('Welcome to my website!');
}

function contactMessage() {
    alert('Thanks for reaching out!');
}

// Log when page loads
console.log('Website loaded successfully!');