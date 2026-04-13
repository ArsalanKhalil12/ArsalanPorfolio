document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    initTheme();
    initTypewriter();
    initMobileMenu();
    initProjectFilters();
    initChatbot();
});

// Theme Toggle
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeBtn.querySelector('i');
    
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = savedTheme;
    updateThemeIcon(icon, savedTheme);
    
    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.className = 'dark-mode';
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon(icon, 'dark-mode');
        } else {
            body.className = 'light-mode';
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon(icon, 'light-mode');
        }
    });
}

function updateThemeIcon(icon, theme) {
    if (theme === 'dark-mode') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// Typewriter
function initTypewriter() {
    const textArr = ["Computer Science Student", "Front-End Developer", "Tech Enthusiast"];
    let i = 0, j = 0, isDeleting = false, text = "";
    const typeWriterElement = document.getElementById('typewriter');
    
    function type() {
        if (!typeWriterElement) return;
        let currentWord = textArr[i];
        
        if (isDeleting) {
            text = currentWord.substring(0, j - 1);
            j--;
        } else {
            text = currentWord.substring(0, j + 1);
            j++;
        }
        
        typeWriterElement.innerHTML = text + '<span class="typewriter-cursor">|</span>';
        let typeSpeed = isDeleting ? 40 : 100;
        
        if (!isDeleting && j === currentWord.length) {
            isDeleting = true;
            typeSpeed = 1500;
        } else if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % textArr.length;
            typeSpeed = 500;
        }
        setTimeout(type, typeSpeed);
    }
    type();
}

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('mobile-nav');
    const closeBtn = document.getElementById('close-menu-btn');
    const links = document.querySelectorAll('.mobile-link');
    
    if(!btn || !nav) return;
    
    btn.addEventListener('click', () => {
        nav.classList.add('active');
    });
    
    closeBtn.addEventListener('click', () => {
        nav.classList.remove('active');
    });
    
    links.forEach(l => l.addEventListener('click', () => nav.classList.remove('active')));
}

function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initChatbot() {
    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatForm = document.getElementById('chatbot-form');
    const chatInput = document.getElementById('chat-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    let isFirstOpen = true;

    toggleBtn.addEventListener('click', () => {
        chatbotWindow.classList.remove('hidden');
        if (isFirstOpen) {
            setTimeout(() => {
                addMessage('bot', "Hello! I'm Arsalan's AI Assistant. You can ask me about his education, skills, experience, projects, or contact info.", false);
            }, 500);
            isFirstOpen = false;
        }
    });

    closeBtn.addEventListener('click', () => {
        chatbotWindow.classList.add('hidden');
    });
    
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userInput = chatInput.value.trim();
        if (!userInput) return;
        
        addMessage('user', userInput, false);
        chatInput.value = '';
        addMessage('bot', '', true);
        
        setTimeout(() => {
            const typingDots = document.querySelector('.typing-indicator-msg');
            if (typingDots) typingDots.remove();
            
            const response = getBotResponse(userInput);
            addMessage('bot', response, false);
        }, 1200);
    });
    
    function addMessage(sender, text, isTyping) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        
        if (isTyping) {
            msgDiv.className += ' typing-indicator-msg';
            msgDiv.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
        } else {
            msgDiv.textContent = text;
        }
        
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

const kb = {
    education: {
        keywords: ["education", "study", "university", "kust", "degree", "bs", "cgpa", "school", "college", "hssc", "marks", "semester"],
        response: "I am currently in my 6th semester of BS Computer Science at Kohat University of Science and Technology (KUST) with a CGPA of 3.63. I also completed my HSSC (Pre-Engineering) from Shaheen Group of Colleges, Mian Khel with 979/1100 marks."
    },
    experience: {
        keywords: ["experience", "work", "job", "internship", "devk", "developer"],
        response: "I worked as a Front-End Developer at DevK Systems in Kohat for 6 months. During this time, I built responsive web pages using HTML, CSS, and JavaScript, improved UI/UX, and collaborated in a team on real projects."
    },
    skills: {
        keywords: ["skill", "technologies", "tech", "html", "css", "javascript", "js", "bootstrap", "good at"],
        response: "My core skills include HTML, CSS, JavaScript, and Bootstrap. I also have strong fundamentals in Data Structures, Responsive Design, Problem Solving, and excellent Communication Skills."
    },
    projects: {
        keywords: ["project", "portfolio", "built", "made", "created", "applications"],
        response: "I've worked on several projects including a Personal Portfolio Website, a Responsive Business Website, and multiple JavaScript Mini Applications."
    },
    contact: {
        keywords: ["contact", "email", "phone", "number", "location", "reach", "call", "hire"],
        response: "You can reach me via email at arsalankhattak952@gmail.com, or call me at 03331554952. I'm based in Pakistan and always open to new opportunities!"
    },
    about: {
        keywords: ["who", "about", "yourself", "name", "arsalan", "khalil", "aim", "goals"],
        response: "I am Arsalan Khalil, a passionate Computer Science student from Pakistan. I love front-end web development, and I'm always eager to learn new technologies and solve problems."
    },
    greetings: {
        keywords: ["hi", "hello", "hey", "greetings", "morning", "afternoon"],
        response: "Hello! How can I help you today? You can ask me about Arsalan's projects, skills, experience, or education."
    }
};

function getBotResponse(input) {
    input = input.toLowerCase();
    let bestMatch = "I'm not quite sure about that. Try asking about my education, skills, experience, projects, or how to contact me!";
    let highestMatches = 0;
    
    for (const key in kb) {
        const category = kb[key];
        let matches = 0;
        
        category.keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, "i");
            if (regex.test(input) || input.includes(keyword)) {
                matches++;
            }
        });

        if (matches > highestMatches) {
            highestMatches = matches;
            bestMatch = category.response;
        }
    }
    return bestMatch;
}
