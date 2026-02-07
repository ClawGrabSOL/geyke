// Smooth scroll for nav links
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

// Notify button - scroll to email form
document.getElementById('notify-btn')?.addEventListener('click', () => {
    document.querySelector('.cta-section').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
});

// Email form submission
document.getElementById('submit-btn')?.addEventListener('click', () => {
    const email = document.getElementById('email-input').value;
    
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In production, this would send to a backend
    alert(`Thanks! We'll notify ${email} when Geyke launches.`);
    document.getElementById('email-input').value = '';
});

// Enter key on email input
document.getElementById('email-input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('submit-btn').click();
    }
});

// Terminal typing effect
const terminalLines = [
    { text: '$ initializing geyke agent...', delay: 0 },
    { text: '$ loading @Ga__ke trading patterns...', delay: 800 },
    { text: '✓ strategy loaded: new_pairs_sniper', class: 'success', delay: 1600 },
    { text: '$ connecting to dex feeds...', delay: 2400 },
    { text: '✓ solana mainnet connected', class: 'success', delay: 3200 },
    { text: '$ scanning for new pairs...', delay: 4000 },
];

function initTerminal() {
    const terminalBody = document.querySelector('.terminal-body');
    if (!terminalBody) return;
    
    terminalBody.innerHTML = '';
    
    terminalLines.forEach((line, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = `terminal-line ${line.class || ''}`;
            
            if (line.text.startsWith('$')) {
                div.innerHTML = `<span class="prompt">$</span>${line.text.slice(1)}`;
            } else {
                div.textContent = line.text;
            }
            
            // Add before cursor
            const cursor = terminalBody.querySelector('.typing');
            if (cursor) {
                terminalBody.insertBefore(div, cursor);
            } else {
                terminalBody.appendChild(div);
            }
            
            // Add cursor after last line
            if (index === terminalLines.length - 1) {
                const cursorDiv = document.createElement('div');
                cursorDiv.className = 'terminal-line typing';
                cursorDiv.innerHTML = '<span class="cursor">█</span>';
                terminalBody.appendChild(cursorDiv);
            }
        }, line.delay);
    });
}

// Run terminal animation on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initTerminal, 500);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and flow steps
document.querySelectorAll('.feature, .flow-step, .about-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

console.log('🐸 Geyke - The AI Trading Agent');
console.log('Built on OpenClaw | Inspired by @Ga__ke');
