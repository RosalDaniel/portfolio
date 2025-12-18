// public/js/script.js

// Smooth scrolling for navigation links
document.querySelectorAll('.navbar a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    
    // Update active state
    document.querySelectorAll('.navbar a').forEach(link => {
      link.classList.remove('active');
    });
    this.classList.add('active');
  });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= (sectionTop - 100)) {
      current = section.getAttribute('id');
    }
  });
  
  document.querySelectorAll('.navbar a').forEach(link => {
    link.classList.remove('active');
    if (current && link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
    if (window.pageYOffset < 100 && link.getAttribute('href') === '#home') {
      link.classList.add('active');
    }
  });
});

// Chatbot button functionality
const chatbotBtn = document.getElementById('chatbotBtn');
let chatOpen = false;

chatbotBtn.addEventListener('click', () => {
  if (!chatOpen) {
    // Create chatbot modal (you can customize this)
    const chatModal = document.createElement('div');
    chatModal.id = 'chatModal';
    chatModal.innerHTML = `
      <div style="position: fixed; bottom: 100px; right: 30px; width: 350px; height: 500px; 
                  background: white; border-radius: 12px; box-shadow: 0 5px 40px rgba(0,0,0,0.2); 
                  display: flex; flex-direction: column; z-index: 999;">
        <div style="background: #2196F3; color: white; padding: 20px; border-radius: 12px 12px 0 0; 
                    display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: bold;">Chat with AI Assistant</span>
          <button id="closeChat" style="background: none; border: none; color: white; 
                                        font-size: 24px; cursor: pointer; padding: 0; width: 30px; height: 30px;">×</button>
        </div>
        <div style="flex: 1; padding: 20px; overflow-y: auto; background: #f5f5f5;">
          <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
            <p style="margin: 0; color: #333;">👋 Hello! I'm your AI assistant. How can I help you today?</p>
          </div>
        </div>
        <div style="padding: 15px; border-top: 1px solid #e0e0e0; display: flex; gap: 10px;">
          <input type="text" id="chatInput" placeholder="Type your message..." 
                 style="flex: 1; padding: 10px; border: 1px solid #e0e0e0; border-radius: 20px; 
                        outline: none; font-size: 14px;">
          <button id="sendChat" style="background: #2196F3; color: white; border: none; 
                                       padding: 10px 20px; border-radius: 20px; cursor: pointer; 
                                       font-weight: bold;">Send</button>
        </div>
      </div>
    `;
    document.body.appendChild(chatModal);
    chatOpen = true;
    
    // Close chat functionality
    document.getElementById('closeChat').addEventListener('click', () => {
      document.getElementById('chatModal').remove();
      chatOpen = false;
    });
    
    // Send message functionality (basic example)
    const sendMessage = () => {
      const input = document.getElementById('chatInput');
      const message = input.value.trim();
      if (message) {
        console.log('User message:', message);
        // Here you would integrate with your chatbot API
        input.value = '';
      }
    };
    
    document.getElementById('sendChat').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }
});

// Contact form submission with AJAX
document.querySelector('.contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: e.target.querySelector('input[type="text"]').value,
    email: e.target.querySelector('input[type="email"]').value,
    message: e.target.querySelector('textarea').value
  };
  
  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('✅ ' + result.message);
      e.target.reset();
    }
  } catch (error) {
    console.error('Error:', error);
    alert('❌ There was an error sending your message. Please try again.');
  }
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});

// Add animation on scroll for sections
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

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

// Portfolio card click animation
document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'translateY(-5px)';
    }, 100);
  });
});