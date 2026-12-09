import { ArrowUpRight } from 'lucide-react'
import CourseCard from './CourseCard.jsx'

const courses = [
  {
    id: 'full-stack',
    theme: 'course-blue',
    icon: 'code',
    enrollmentCourse: 'Full Stack Development - 4 Months',
    track: 'CAREER TRACK 01',
    title: 'FULL STACK DEVELOPMENT',
    subtitle: 'Frontend & Backend Engineering',
    duration: '4 MONTHS • CERTIFIED',
    tuition: '₦100,000',
    highlights: [
      'HTML5, CSS3, Modern JavaScript (ES6+) & TypeScript',
      'Frontend Engineering with React.js & Responsive UI',
      'Backend APIs with Node.js, Express & Authentication',
      'Databases & Data Modeling (MongoDB & PostgreSQL)',
      'Git, GitHub, Testing & CI/CD Cloud Deployment',
      'Full-Stack Capstone Application Project',
    ],
    modules: [
      'Introduction to Full Stack Development',
      'Web Fundamentals (Client-Server, HTTP, APIs)',
      'HTML Deep Dive (Semantic HTML, Forms, Accessibility)',
      'CSS and Responsive Design (Flexbox, Grid, Animations)',
      'JavaScript Programming (ES6+, DOM, Async)',
      'Frontend Frameworks (React.js, Hooks, Router, APIs)',
      'Version Control and Collaboration (Git & GitHub)',
      'Backend Development with Node.js and Express',
      'Databases and Data Modeling (MongoDB & PostgreSQL)',
      'Authentication and Authorization (JWT, Cookies, RBAC)',
      'API Development and Integration (Postman, Validation)',
      'Deployment and DevOps Basics (Vercel, Render, CI/CD)',
      'Testing and Debugging (Jest, Mocha, Linting)',
      'Advanced Topics (TypeScript & Docker Basics)',
      'Capstone Project (Build, Auth, Deploy & Present)',
    ],
  },
  {
    id: 'ai-automation',
    theme: 'course-green',
    icon: 'cpu',
    enrollmentCourse: 'AI & Automation - 3 Months',
    track: 'CAREER TRACK 02',
    title: 'AI & AUTOMATION',
    subtitle: 'AI Systems, Workflows & Agents',
    duration: '3 MONTHS • CERTIFIED',
    tuition: '₦100,000',
    highlights: [
      'AI Fundamentals, LLMs & Prompt Engineering',
      'Workflow Automation with Zapier, Make.com & n8n',
      'API Integrations, Webhooks & Multi-Node Systems',
      'Custom AI Chatbots (Voiceflow, ManyChat, Chatbase)',
      'AI Agents & Multi-Agent Workflows (OpenAI & Claude)',
      'Vibe Coding & AI Voice Agents (Vapi & Retell AI)',
    ],
    modules: [
      'Introduction to AI & Automation & Prompt Engineering',
      'AI Automation in Practice & Workflow Design',
      'Zapier & Smart Workflow Automation',
      'Make & Advanced Workflow Automation',
      'n8n Advanced Workflow Automation',
      'Essential n8n Nodes & Core Building Blocks',
      'Combining Nodes to Build Real Production Workflows',
      'Chatbot Development (Voiceflow, n8n, Chatbase, ManyChat)',
      'AI Agents & Agentic Systems (LangChain, Relevance AI, Flowise)',
      'AI Agents & Smart Automation with n8n (OpenAI, Claude)',
      'Vibe Coding & AI-Powered Development (Bolt.new, AI IDEs)',
      'AI Voice Agents & Conversational AI (Vapi, Retell AI, ElevenLabs)',
    ],
  },
]

function CoursesSection({ onEnroll }) {
  return (
    <section className="courses-section section-wrap" id="courses">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="section-dash" /> THE LEARNING PATH</p>
          <h2>Choose your <span>next move.</span></h2>
        </div>
        <a href="#contact" className="text-link">Talk to an advisor <ArrowUpRight size={16} /></a>
      </div>
      <div className="course-grid" id="curriculum">
        {courses.map((course) => <CourseCard key={course.id} course={course} onEnroll={onEnroll} />)}
      </div>
      <p className="course-note">No experience needed. Just bring your curiosity and commitment.</p>
    </section>
  )
}

export default CoursesSection
