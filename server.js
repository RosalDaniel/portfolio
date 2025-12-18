// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parser middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  const data = {
    name: 'DANIEL ROSAL',
    subtitle: 'IT-ELAI FINALS',
    tagline1: 'Innovative Solutions.',
    tagline2: 'Reliable Results.',
    aboutName: 'Daniel Rosal',
    aboutText: 'I am an aspiring full-stack web developer with a strong interest in modern web technologies and practical system development. I focus on building reliable, user-centered applications that solve real-world problems through clean and maintainable code.',
    experience: 'I have hands-on experience developing full-stack applications, working across both frontend and backend layers, and deploying projects using modern frameworks and cloud platforms. My goal is to continuously grow as a developer while delivering scalable and efficient solutions.',
    expertise: 'HTML5, CSS3, JavaScript, Node.js, Express, PHP, Laravel, MySQL, EJS, Laravel Blade, basic cloud deployment using DigitalOcean, Render, and Laravel Cloud, as well as AI chatbot integration using Flowise. I am eager to contribute my skills, learn from real-world projects, and bring meaningful ideas to life.',
    services: [
      {
        title: 'Web Development',
        description: 'Development of full-stack web applications using Node.js, Laravel, and modern templating engines, with a focus on functionality, maintainability, and user experience.'
      },
      {
        title: 'Backend & System Development',
        description: 'Implementation of server-side logic, database design, and RESTful APIs to support scalable and reliable web systems.'
      },
      {
        title: 'Cloud & Deployment',
        description: 'Basic cloud deployment and environment configuration using platforms such as Vercel, Render, and Laravel Cloud.'
      }
    ],
    portfolio: [
      { title: 'SavEat', subtitle: 'Surplus Food Redistribution Platform', color: '#2196F3' },
      { title: 'Student System', subtitle: 'Sit-In & Reservation Management System', color: '#FF9800' },
      { title: 'E-Commerce Site', subtitle: 'Online Store with Payment Integration', color: '#4CAF50' },
      { title: 'Admin Dashboard', subtitle: 'Analytics & Reporting Dashboard', color: '#9C27B0' },
      { title: 'AI Chatbot', subtitle: 'Flowise-Powered Portfolio Assistant', color: '#FFA726' },
      { title: 'Reservation App', subtitle: 'Lab & Resource Booking Application', color: '#C62828' }
    ],

    email: 'dnpn124@gmail.com',
    year: new Date().getFullYear()
  };  
  
  res.render('index', data);
});

// Contact form submission route
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Contact form submission:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  
  // Here you would typically send an email or save to database
  res.json({ success: true, message: 'Thank you for your message!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});