export const profile = {
  name: "Hari Om Mishra",
  role: "Entry-level Java Backend Developer",
  email: "mhariom794@gmail.com",
  location: "Lucknow, Uttar Pradesh, India",
  linkedin: "https://www.linkedin.com/in/hari-om-mishra7/",
  github: "https://github.com/mhariom2005",
  summary: "Entry-level Java Backend Developer and B.Tech Computer Science & Engineering student (2027). I build REST APIs and full-stack applications with Java, Spring Boot and MySQL, and led a four-member AI project team. My work includes two live cloud-deployed applications and 150+ LeetCode problems solved.",
};

export const skills = {
  languages: ["Java", "Python", "SQL", "JavaScript", "TypeScript"],
  backend: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "Hibernate", "RESTful APIs", "Microservices", "JWT", "Swagger/OpenAPI", "JDBC"],
  frontend: ["React.js", "HTML", "CSS", "Streamlit"],
  data: ["MySQL", "SQLite", "TiDB Cloud"],
  testing: ["JUnit", "pytest", "Postman", "Unit Testing"],
  tools: ["Git", "GitHub", "Maven", "Docker", "Render", "Vercel", "Agile"],
  ai: ["LangChain", "OpenAI API"],
  fundamentals: ["Data Structures & Algorithms", "OOP", "DBMS", "Multithreading", "Concurrency"],
};

type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  details: string[];
  diagram: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "agentic-ai-task-assistant",
    number: "01",
    title: "Agentic AI Task Assistant",
    subtitle: "Team Lead · Team of 4",
    description: "A Python and LangChain assistant with 12 validated tools, a deterministic daily planner and Google Calendar sync.",
    stack: ["Python", "LangChain", "Streamlit", "SQLite"],
    details: [
      "Led a four-member team to build an LLM agent with 12 validated tools and a JSON output contract that prevents unconfirmed actions.",
      "Engineered a deterministic daily planner for 100% reproducible plans and Google Calendar sync using OAuth.",
      "Validated behavior with 14 passing unit tests."
    ],
    diagram: ["Streamlit", "LangChain agent", "Validated tools", "SQLite / Calendar"],
    github: "https://github.com/mhariom2005/AGENTIC-AI-TASK-ASSISTANT",
    live: "https://hari-om-agentic-assistant.streamlit.app",
  },
  {
    slug: "full-stack-ecommerce",
    number: "02",
    title: "Full-Stack E-Commerce Application",
    subtitle: "Cloud-deployed application",
    description: "A React shopping platform with a Spring Boot backend, deployed on Vercel, Render and TiDB Cloud.",
    stack: ["React", "TypeScript", "Spring Boot", "MySQL", "Docker"],
    details: [
      "Developed and deployed login, product catalog, cart, checkout and order history flows, verified end-to-end with 12 products across four categories.",
      "Used Spring Security, JWT and role-based access control for Admin and Customer roles.",
      "Deployed across Vercel, Render with Docker and TiDB Cloud, and documented the API with Swagger/OpenAPI."
    ],
    diagram: ["React / Vercel", "Spring Boot / Render", "TiDB Cloud"],
    github: "https://github.com/mhariom2005/FULLSTACK-ECOMMERCE",
    live: "https://fullstack-ecommerce-pink.vercel.app",
  },
  {
    slug: "order-inventory-microservices",
    number: "03",
    title: "Order & Inventory Microservices",
    subtitle: "Backend architecture",
    description: "Two independent Spring Boot services with separate databases and REST APIs for order and inventory operations.",
    stack: ["Java", "Spring Boot", "MySQL", "JUnit"],
    details: [
      "Designed two independent Spring Boot microservices with separate databases and REST APIs.",
      "Implemented timeout and failure handling to keep stock consistent.",
      "Tested core business logic with JUnit."
    ],
    diagram: ["Order Service", "REST", "Inventory Service"],
    github: "https://github.com/mhariom2005/ORDERS_MICROSERVICES",
  },
  {
    slug: "digital-wallet",
    number: "04",
    title: "Digital Wallet & Transaction System",
    subtitle: "Transaction system",
    description: "A Spring Boot transaction backend supporting deposits, withdrawals and transfers with queryable transaction history.",
    stack: ["Java", "Spring Boot", "JPA", "Hibernate", "MySQL"],
    details: [
      "Developed deposit, withdrawal and transfer APIs with a queryable transaction history.",
      "Used ACID transactions and optimistic locking to eliminate race conditions under concurrent transfers."
    ],
    diagram: ["Wallet A", "Transaction", "Wallet B"],
  },
];

export const experience = [
  { year: "Training", title: "Summer Training: Core & Advanced Java", org: "GrasTech", body: "Developed database-driven web applications with JDBC, Servlets and JSP, and covered OOP, collections and multithreading." },
];

export const achievements = [
  "Solved 150+ LeetCode problems.",
  "Led a four-member major project team.",
  "Won 3rd place in Nukkad Natak at Alcheringa, IIT Guwahati, as a Rangbhoomi drama club member.",
];

export const certifications = [
  "The Ultimate Java Programming Course · Udemy · Jan 2026",
  "Complete Python Course: Beginner To Advanced · Udemy · Jan 2026",
  "Entrepreneurship Trainee · Wadhwani Foundation",
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  institution: "Babu Banarasi Das Northern India Institute of Technology, Lucknow (AKTU)",
  years: "2023 — 2027",
  cgpa: "7.835 / 10 (current)",
};
