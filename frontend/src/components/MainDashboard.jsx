import React from 'react';
import StickyNav from './Navbar.jsx';
import mainvid from "../assets/main.mp4";
import { LayoutTextFlip } from '@/components/ui/layout-text-flip';
import { Button } from './ui/button.jsx';
import { Calendar, Clock, MapPin,ArrowDownNarrowWide,Mail, MessageSquare } from 'lucide-react';
import { Accordion, 
    AccordionItem, 
    AccordionTrigger, 
    AccordionContent } from './ui/accordion.jsx';
import { HoverBorderGradient } from './ui/hover-border-gradient.jsx';
import { CardSpotlight } from './ui/card-spotlight.jsx';

const Google_forms_link = "https://google.com";
const CONTACT_EMAIL = 'contact@clhackathon.com';

const prizeTiers = [
    {
        rank: '1st Place',
        title: '🥇 Grand Prize: ₹50,000 + Tech Swag',
        description: 'The ultimate reward for the winning team.',
    },
    {
        rank: '2nd Place',
        title: '🥈 Runner-Up: ₹20,000 + Exclusive Merch',
        description: 'A significant reward for the second-best solution.',
    },
    {
        rank: '3rd Place',
        title: '🥉 Third Place: ₹10,000 + Cloud Credits',
        description: 'Recognition and resources for the third-place team.',
    },
];

const PrizeCard = ({ rank, title, description }) => {
    return (
        <CardSpotlight  
            className="w-full h-50 bg-gray-900 rounded-xl p-6 border-1 border-blue-300 shadow-lg  drop-shadow-md drop-shadow-blue-300 transition-shadow duration-300 relative overflow-hidden"
        >
            <div className="relative z-10 text-center flex flex-col justify-center items-center">
                <p className="text-xl font-semibold text-amber-200 mb-2 uppercase tracking-wider">{rank}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{description}</p> 
            </div>
            
        </CardSpotlight>
    );
};

const problemStatements = [
    {
        id: 'ps1',
        title: 'Decentralized Identity Solution for Education',
        description: 'Develop a secure, blockchain-based system for students and educators to manage and verify academic credentials (degrees, certificates, transcripts) without relying on a central authority. The solution must prioritize privacy and immutability.',
        tech_focus: ['Solidity', 'Web3.js', 'React', 'Smart Contracts'],
    },
    {
        id: 'ps2',
        title: 'AI-Powered Environmental Monitoring Dashboard',
        description: 'Create a platform that integrates data from various sensors (air quality, water level) and uses machine learning models to predict pollution hotspots and visualize environmental health in real-time. Data visualization and model accuracy are key metrics.',
        tech_focus: ['Python/Pandas', 'TensorFlow/PyTorch', 'Data Visualization Libraries'],
    },
    {
        id: 'ps3',
        title: 'Gamified Skill-Learning Platform',
        description: 'Build a mobile or web application that uses game mechanics (points, badges, leaderboards) to incentivize users to learn new professional skills (coding, design, finance). Focus on user engagement and retention strategies.',
        tech_focus: ['React Native/Flutter', 'Node.js/Express', 'MongoDB/PostgreSQL'],
    },
];

const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

const MainDashboard = () => {
    const flipWords = [
    "Innovate.",
    "Build.",
    "Create.",
    "Conquer.",
  ];
  return (
    
    <div className="min-h-screen bg-gray-950 text-white">

      <StickyNav />

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden top-0">

        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute z-0 w-full h-full object-cover opacity-70"
        >
          <source src={mainvid} type="video/mp4" /> 
          Your browser does not support the video tag.
          
        </video>

        <div className="absolute top-1/12 bottom-1/12 left-1/9 h-4/5 w-3/4 inset-0 z-10 flex justify-center items-center backdrop-blur-xs border-b border-neutral-700/80"></div>
        <div className="relative z-20 text-center p-8 max-w-4xl mx-auto">
         
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-400 leading-none mb-4">
            CL HACKATHON
          </h1>
        
          <div className="mt-4 text-xl md:text-3xl font-medium flex justify-center space-x-2">
            <LayoutTextFlip 
                text="Let's."
                words={flipWords} 
                duration={1500} 
                className="text-white" 
            />
          </div>
          <p className="mt-8 text-lg text-gray-300">
            Join the ultimate coding challenge. Build groundbreaking solutions, win amazing prizes, and make your mark.
          </p>
          
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-3">
    
                <div className="flex flex-col items-center backdrop-blur-xs border-2 border-neutral-700/80 rounded-2xl">
                    <Calendar className="h-6 w-6 text-amber-200 mb-2 mt-2" />
                    <p className="text-sm font-semibold text-gray-200">Date</p>
                    <p className="text-xl font-bold text-white mb-2">3rd Novemenber 2025</p>
                </div>
    
                <div className="flex flex-col items-center backdrop-blur-xs border-2 border-neutral-700/80 rounded-2xl">
                    <Clock className="h-6 w-6 text-amber-200 mb-2 mt-2" />
                    <p className="text-sm font-semibold text-gray-200">Time</p>
                    <p className="text-xl font-bold text-white mb-2">6 Hours</p>
                </div>

                <div className="flex flex-col items-center backdrop-blur-xs border-2 border-neutral-700/80 rounded-2xl">
                    <MapPin className="h-6 w-6 text-amber-200 mb-2 mt-2" />
                    <p className="text-sm font-semibold text-gray-200">Venue</p>
                    <p className="text-xl font-bold text-white mb-2">Central Library ?</p>
                </div>
                
            </div>
          
          <div className="pt-8">
            <Button
              onClick={() => scrollToSection('register')}
              className="px-8 py-3 text-lg font-bold text-white bg-blue-500  rounded-full hover:bg-blue-600 transition-transform duration-300 transform hover:scale-105 shadow-2xl"
            >
              Start Your Registration <ArrowDownNarrowWide className='h-15 w-10'></ArrowDownNarrowWide>
            </Button>
          </div>
        </div>
      </section>
      <section id="about" className=" justify-center text-center min-h-auto mb-15 p-8 max-w-7xl mx-auto flex items-center backdrop-blur-xs border-b border-neutral-600  ">
        <div className="w-full">
          <h2 className="  font-bold mb-6 mt-0"><span className='bg-gradient-to-r  from-teal-200 to-cyan-600 text-transparent bg-clip-text text-5xl'>ABOUT</span></h2>

          <div className='min-h-auto p-10 w-full bg-gray-900/10 backdrop-blur-xs border border-gray-600 rounded-xl mt-6 flex flex-col items-center justify-center text-center text-gray-500'>
            <span className="bg-gradient-to-r mb-10 font-bold from-purple-300 to-pink-500 text-transparent bg-clip-text text-3xl">
             INNOVATE.BUILD.CREATE WITH AI.
             </span>
            <p className='text-xl text-white ml-10 mr-10'><span className='text-orange-500 font-bold'>Cyber</span><span className='text-sky-300 font-bold'>Labs</span> , the official development club of <span className='font-bold text-blue-300'>IIT (ISM) Dhanbad</span>, in collaboration with 
                <span className='text-sky-300 font-bold'> NVCTI (Naresh Vashisht Centre for Tinkering and Innovation)</span>, invites enthusiastic 
                students and developers to participate in this 6-hour offline AI hackathon. Tackle 
                exciting AI-driven problem statement and showcase your innovation, technical skills, 
                and problem-solving abilities.</p>
          </div>
        </div>
      </section>
      
      <section id="ps" className=" text-center min-h-auto pt-5 mt-15 p-8 max-w-7xl mx-auto box-shadow  backdrop-blur-xs border-b border-neutral-600 ">
          <h2 className="text-5xl mb-10"><span className="bg-gradient-to-r font-bold from-green-300 to-cyan-500 text-transparent bg-clip-text ">PROBLEM STATEMENTS</span></h2>
          <div className="max-w-4xl mx-auto">

            <Accordion type="single" collapsible className="w-full">
                {problemStatements.map((ps) => (
                    <AccordionItem 
                        key={ps.id} 
                        value={ps.id} 
                        className="border-b border-gray-800" 
                    >
                        
                        <AccordionTrigger 
                            
                            className="text-2xl text-white hover:text-purple-400 font-semibold" 
                        >
                            {ps.title}
                        </AccordionTrigger>

                        <AccordionContent className="bg-gray-900 p-6 rounded-lg">
                          
                            <p className="text-slate-400 mb-4 font-sans text-lg">{ps.description}</p>
                            
                            <h4 className="text-lg font-medium text-cyan-400 mb-3">Key Technologies:</h4>
                            <div className="flex flex-wrap gap-2 justify-center items-center">
                                {ps.tech_focus.map((tech, index) => (
                                    <span 
                                        key={index} 
                                        className="px-3 py-1 text-sm bg-cyan-900/50 text-white rounded-full font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
          
      </section>
      
      <section id="prizes" className="min-h-auto mt-15 text-center p-8 max-w-7xl mx-auto flex items-center  backdrop-blur-xs border-b border-neutral-600 ">
        <div className="w-full">
          <h2 className="text-5xl font-bold bg-gradient-to-r  from-teal-200 to-cyan-600 mb-6 text-transparent bg-clip-text ">PRIZES</h2>
          
          <div className='min-h-auto p-10 w-full  bg-gray-900/10 border border-gray-600 rounded-xl mt-6 flex flex-col items-center justify-center text-center text-gray-500'>
            <span className="bg-gradient-to-r mb-10 font-bold from-purple-300 to-pink-500 text-transparent bg-clip-text text-3xl">Exciting Prizes and Awards for the Winners!</span>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center text-center'>
                {prizeTiers.map((prize) => (
                    <div key={prize.rank} className="h-60"> 
                        <PrizeCard 
                            rank={prize.rank} 
                            title={prize.title} 
                            description={prize.description} 
                        />
                    </div>
                ))}
            </div>
          </div>
        </div>
      </section>
      <section id="register" className="py-24 p-8 max-w-7xl mx-auto text-center bg-gray-900 rounded-xl border border-red-900/50 my-16">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r  from-teal-200 to-cyan-600 mb-6 text-transparent bg-clip-text mb-4">
            Ready to Take the Challenge?
        </h2>
        <p className="text-lg text-gray-400 mb-8">
            Click the button below to register your team via Google Forms.
        </p>
        
        <a 
          href={Google_forms_link} 
          target="_blank" 
          rel="noopener noreferrer"
          className='flex justify-center items-center'
        >
            <HoverBorderGradient
            containerClassName="rounded-full border-3 " 
            className="bg-gray-900 text-white flex items-center space-x-3 bg-blue-500"  
            gradientDuraion={1}
            hoverBorderWidth="100px"
            colors={["#ef4444", "#f97316", "#ef4444"]} 
          >
            <span className="px-8 py-2 text-xl font-bold ">Register Now!</span>
          </HoverBorderGradient>
          
        </a>
      </section>
      <section id="contact" className="py-16 p-8 bg-gray-900 border-t border-b border-gray-800 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-4">CONTACT US</h2>
            <p className="text-lg text-gray-400 mb-12">
                Have questions? Reach out to the organizing committee.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                
                <div className="bg-gray-950 p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
                    <Mail className="h-6 w-6 text-blue-500 mb-3" />
                    <h3 className="text-xl font-semibold text-white mb-2">Email Support</h3>
                    <a 
                        href={`mailto:${CONTACT_EMAIL}`} 
                        className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                        {CONTACT_EMAIL}
                    </a>
                </div>

                <div className="bg-gray-950 p-6 rounded-lg border border-gray-800 hover:border-blue-600 transition-colors">
                    <MessageSquare className="h-6 w-6 text-blue-500 mb-3" />
                    <h3 className="text-xl font-semibold text-white mb-2">Live Chat / Discord</h3>
                    <p className="text-gray-400">
                        Join our <a href="#" className="text-blue-400 hover:underline">Discord Channel</a> for immediate queries.
                    </p>
                </div>
                <div className="bg-gray-950 p-6 rounded-lg border border-gray-800 hover:border-blue-600 transition-colors">
                    <MapPin className="h-6 w-6 text-blue-500 mb-3" />
                    <h3 className="text-xl font-semibold text-white mb-2">Organized By</h3>
                    <p className="text-gray-400">
                        CL Tech Team
                    </p>
                </div>
            </div>
        </div>
      </section>
      <footer className="py-12 text-center text-gray-500 border-t border-gray-800">
        <p>&copy; {new Date().getFullYear()} CL Hackathon. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainDashboard;