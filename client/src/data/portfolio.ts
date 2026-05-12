const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const portfolioData = {
  name: "Balamurugan",
  title: "Aspiring Software Engineer & Full Stack Developer",
  subtitle: "Building the future with code, creativity, and cutting-edge technology",
  
  about: {
    intro: "I'm an aspiring full-stack developer passionate about building modern and user-friendly web applications using React and Node.js. I enjoy learning new technologies, improving my development skills, and exploring the growing intersection of AI and web development.",
    description: "I'm a passionate and aspiring software engineer with a strong interest in full-stack web development and modern technologies. As a fresher, I enjoy building responsive and user-friendly web applications using React, Node.js, and other modern tools. I'm continuously learning, improving my problem-solving skills, and exploring innovative ideas in web development and AI.",
    profileImage: assetPath("/images/profile-photo.jpeg")
  },
  
  stats: [
    { label: "Projects Completed", value: "7+" },
    { label: "Technologies Used", value: "15+" },
    { label: "Coding Hours", value: "500+" }
  ],
  
  skills: {
    frontend: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React.js" },
      { name: "Tailwind CSS" }
    ],
    backend: [
      { name: "Java" },
      { name: "Python" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "Flask" },
      { name: "REST APIs" }
    ],
    database: [
      { name: "MySQL" },
      { name: "MongoDB" }
    ],
    tools: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "VS Code" },
      { name: "Docker" },
      { name: "CI/CD" }
    ]
  },
  
  projects: [
    {
      id: 1,
      title: "NEOSYNIX AgriSense",
      description: "AI-powered precision agriculture dashboard for Indian farmers with plant disease detection, weather insights, fertilizer recommendations, and market price forecasting.",
      technologies: ["React", "Tailwind CSS", "FastAPI", "Pillow"],
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=300&fit=crop",
      category: "Web",
      github: "https://github.com/dev-balamurugan06/agrisense-project",
      demo: "https://example.com"
    },
    {
      id: 2,
      title: "Ai Chatsystem",
      description: "A full-stack AI-powered chat application built using React, Flask, and MySQL with a modern ChatGPT-inspired interface. The system includes secure authentication, real-time AI responses, offline knowledge base support, chat history management, search, pin/archive functionality, and smooth interactive UI features for an enhanced user experience.",
      technologies: ["React", "Python", "Flask", "MySQL"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
      category: "AI",
      github: "https://github.com/dev-balamurugan06/ai-chat-system",
      demo: "https://example.com"
    },
    {
      id: 3,
      title: "Crime Rate Predictor",
      description: "ML-powered application that predicts crime rates using historical data and demographic factors. Built with Python, TensorFlow, and React.",
      technologies: ["Python", "TensorFlow", "React", "Node.js", "MongoDB"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      category: "AI",
      github: "https://github.com/dev-balamurugan06/Crime-Rate-Predictor",
      demo: "https://example.com"
    },
    {
      id: 4,
      title: "Credit Card Fraud Detection System",
      description: "Machine learning based fraud detection system that analyzes transaction patterns and flags suspicious credit card activity for faster review.",
      technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Flask"],
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=300&fit=crop",
      category: "AI",
      github: "https://github.com/dev-balamurugan06/credi_tcard-fraud-detection-system",
      demo: "https://example.com"
    },
    {
      id: 5,
      title: "Boost My Shop",
      description: "A business growth platform for small shops to showcase products, manage customer requests, and support smoother online sales through a clean React interface and reliable Flask backend.",
      technologies: ["React", "Python", "Flask", "Werkzeug"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      category: "Web",
      github: "https://github.com/dev-balamurugan06/Human-Gait-Recognition-and-Classification-Using-Image-Processing-main",
      demo: "https://example.com"
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Modern, futuristic portfolio website showcasing projects and skills with advanced animations and 3D elements.",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: "Web",
      github: "https://github.com/dev-balamurugan06/portfolio-website",
      demo: "https://example.com"
    }
  ],
  
  experience: [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      duration: "Jan 2023 - Present",
      description: "Leading development of scalable web applications and mentoring junior developers.",
      achievements: [
        "Increased application performance by 40%",
        "Led migration from Vue.js to React",
        "Implemented CI/CD pipeline reducing deployment time by 60%"
      ]
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "Digital Solutions Ltd.",
      duration: "Jun 2021 - Dec 2022",
      description: "Developed and maintained multiple client-facing web applications.",
      achievements: [
        "Built 5+ production applications",
        "Reduced API response time by 50%",
        "Implemented real-time features using WebSockets"
      ]
    },
    {
      id: 3,
      title: "Junior Developer",
      company: "StartUp Hub",
      duration: "Jan 2021 - May 2021",
      description: "Started my professional journey building web applications.",
      achievements: [
        "Completed 10+ projects",
        "Learned React, Node.js, and MongoDB",
        "Contributed to open-source projects"
      ]
    }
  ],
  
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      duration: "2022-2025",
      institution: "Government Arts and Science College, Perambalur",
      score: "CGPA: 7.53/10"
    },
    {
      degree: "Master of Computer Applications (MCA)",
      duration: "2025-2027",
      institution: "Dhanalakshmi Srinivasan Engineering College, Perambalur"
    }
  ],
  
  social: {
    github: "https://github.com/dev-balamurugan06",
    linkedin: "https://linkedin.com/in/balamurugan07baa3371",
    instagram: "https://www.instagram.com/im_bala.04?igsh=NHphdGl1bmE4ZzM3&utm_source=ig_contact_invite",
    email: "balarajar.dev@gmail.com",
    phone: "9384780586",
    location: "Kurumbalur, Perambalur, Tamil Nadu"
  }
};
