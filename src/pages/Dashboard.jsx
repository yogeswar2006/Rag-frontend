import {
  Shield,
  Database,
  Bot,
  ExternalLink,
  Upload,
  Users,
  Zap,
  Lock,
  
} from "lucide-react";
import { FaLinkedin,FaDiscord } from "react-icons/fa";

import { Link } from "react-router-dom";
import demo_4 from '../assets/demo_4.png'
import demo_5 from '../assets/demo_5.png'
import demo_3 from '../assets/demo_3.png'
import chat_demo from '../assets/chat_demo.png'
import profile_demo from '../assets/profile_demo.png'

export default function DashboardPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      
      
      <nav className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
        <h1 className="text-xl font-bold text-green-400">RAG AI</h1>
        <div className="space-x-4 hidden md:block">
          <a href="#features" className="hover:text-green-400">Features</a>
          <button className="hover:text-green-400">Docs</button>
          <a href="#contact" className="hover:text-green-400">Contact</a>
        </div>
        <Link to={'/login'} className="bg-green-500 px-4 py-2 rounded-lg text-black font-semibold">
          Get Started
        </Link>
      </nav>

    
      <section className="text-center px-6 py-16">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Company Knowledge <br />
          <span className="text-green-400">Powered by AI</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Upload company documents, generate secure invite links, and let your
          employees query AI trained on your internal knowledge using RAG.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link to={'/register'} className="bg-green-500 px-6 py-3 rounded-lg text-black font-semibold">
            Start Free
          </Link>
          <button className="border border-gray-600 px-6 py-3 rounded-lg">
            Live Demo
          </button>
        </div>
      </section>

      
     <section className="px-6 py-10">
  <h2 className="text-2xl font-semibold text-center mb-8">
    See it in action
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    
    {[demo_4, chat_demo, profile_demo].map((img, i) => (
      <div
        key={i}
        className="bg-slate-800 p-2 rounded-xl flex items-center justify-center
                   transition duration-300 transform
                   hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20"
      >
        <img className="rounded" src={img} />
      </div>
    ))}

  </div>
</section>

      
      <section className="px-6 py-16">
        <h2 id='features' className="text-3xl font-bold text-center mb-12">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
              <Feature icon={<Upload />} title="Upload Documents">
            Admins upload PDFs, docs, and internal files for AI indexing.
             </Feature>
          
               <Feature  icon={<ExternalLink/>} title="Invite System">
            Generate one-time secure invite links for employees.
          </Feature>
         

          <Feature icon={<Bot />} title="AI Query Engine">
            Employees ask questions and get accurate AI-powered answers.
          </Feature>

          <Feature icon={<Database />} title="Vector Search">
            Uses Qdrant vector DB for fast semantic retrieval.
          </Feature>

          <Feature icon={<Users />} title="Multi-user Access">
            Employees access only company-specific data securely.
          </Feature>

          <Feature icon={<Zap />} title="Fast Responses">
            Optimized retrieval + LLM for instant answers.
          </Feature>
        </div>
      </section>

      
      <section className="px-6 py-16 bg-slate-900">
        <h2 className="text-3xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <Step number="1" title="Upload Data">
            Admin uploads company knowledge documents
          </Step>

          <Step number="2" title="Generate Link">
            Create one-time secure invite links
          </Step>

          <Step number="3" title="Ask AI">
            Employees query AI trained on company data
          </Step>
        </div>
      </section>

   
      <section className="px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Built with Modern AI Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <Tech name="LangChain" />
          <Tech name="Qdrant Vector DB" />
          <Tech name="OpenAI / LLMs" />
         
          
          
        </div>
      </section>

      
      <section className="px-6 py-16 bg-slate-900">
        <h2 className="text-3xl font-bold text-center mb-12">
          Security & Reliability
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="transition duration-300 transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20">
             <Feature icon={<Shield />} title="Data Isolation">
            Company data is strictly separated using vector filters.
          </Feature>
          </div>

         

          <div className="transition duration-300 transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20">
             <Feature icon={<Lock />} title="Secure Access">
            One-time invite links ensure controlled onboarding.
          </Feature>
          </div>

           <div className="transition duration-300 transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20">
             <Feature icon={<Database />} title="Scalable Infra">
              Built on scalable vector DB & cloud architectures. Now & forerever
          </Feature>
          </div>

          

        


        </div>
      </section>

   
      <section className="text-center px-6 py-16">
        <h2 className="text-4xl font-bold">
          Ready to Transform Your Company Knowledge?
        </h2>

        <p className="text-gray-400 mt-4 mb-4">
          Start using AI-powered document intelligence today.
        </p>

        <Link to={'/register'} className="mt-6 bg-green-500 px-8 py-3 rounded-lg text-black font-semibold">
          Get Started Now
        </Link>
      </section>

      <footer className="text-center py-6 border-t border-slate-800 text-gray-400">
       
          <div id='contact' className="flex flex-col gap-2 justify-center items-center"> 
            <div className="text-xl font-bold">
              Contact
            </div>
            <div className="flex gap-4 text-xl">
     <a href="https://www.linkedin.com/in/yogeswar2006"  target="_blank" rel="noopener noreferrer"> <FaLinkedin  size={30}  className="text-blue-500 cursor-pointer hover:scale-110" /></a>
      <FaDiscord  size={30} className="text-indigo-400 cursor-pointer hover:scale-110" />
    </div>
              
          </div>

           <div className="mt-3">
            © 2026 RAG AI Platform — Built with ❤️
           </div>
      </footer>



    </div>
  );
}

function Feature({ icon, title, children }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <div className="text-green-400 mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{children}</p>
    </div>
  );
}

function Step({ number, title, children }) {
  return (
    <div>
      <div className="text-4xl font-bold text-green-400 mb-2">
        {number}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-400 text-sm mt-2">{children}</p>
    </div>
  );
}

function Tech({ name }) {
  return (
    <div className="px-4 py-2 bg-slate-800 rounded-lg border border-slate-700">
      {name}
    </div>
  );
}