import React, { useState, useEffect } from 'react';

// Helper Component for Team Cards
const TeamCard = ({ name, role, img }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group">
    <div className="aspect-[3/4] overflow-hidden bg-slate-200 relative">
      <img 
        src={img} 
        alt={name} 
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        onError={(e) => { e.target.src = "https://via.placeholder.com/600x800?text=Mentor+Photo"; }}
      />
    </div>
    <div className="p-5 text-center bg-white">
      <h4 className="font-bold text-slate-900 text-lg tracking-tight">{name}</h4>
      <div className="w-8 h-0.5 bg-blue-600 mx-auto my-2 transition-all group-hover:w-16"></div>
      <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">{role}</p>
    </div>
  </div>
);

// Suyog-Style Service Card
const ServiceCard = ({ id, title, desc, img, points }) => (
  <div className="group relative overflow-hidden rounded-3xl bg-slate-900 h-[450px] shadow-xl transition-all duration-500 hover:-translate-y-2">
    <img 
      src={img} 
      alt={title} 
      className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-40" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-slate-900/40 to-transparent"></div>
    <div className="absolute inset-0 p-8 flex flex-col justify-end text-left">
      <span className="text-blue-400 font-black text-6xl opacity-20 mb-4 block transition-opacity group-hover:opacity-100">
        {id}
      </span>
      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-300 text-sm leading-relaxed mb-6 group-hover:mb-4 transition-all line-clamp-3 group-hover:line-clamp-none">
        {desc}
      </p>
      <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:max-h-48 group-hover:opacity-100">
        <ul className="text-xs text-blue-200 space-y-2 border-t border-white/20 pt-4">
          {points.map((p, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span> {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Academic');
  const [activeGalleryTab, setActiveGalleryTab] = useState('Enterprise');
  const [currentSection, setCurrentSection] = useState('home');

  // Unified State Engine reflecting full layout model schema
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', service: '', message: '' });
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, error: null });

  // Native dynamic scroll observer tracking view states to fix navigation color indicators
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'gallery', 'services', 'projects', 'contact'];
      let foundSection = 'home';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Calibrated bounding offsets targeting screen threshold centers
          if (rect.top <= 200 && rect.bottom >= 200) {
            foundSection = section;
            break;
          }
        }
      }
      setCurrentSection(foundSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: null, error: null });

    // Active target production deployment endpoint macro URL
    const googleAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbyrGow92Jn_-OuRozYl2jAMDTbnv4OKXZb-1xizcOVGrSoUx50yx0r_OOSFmwHN1dnc1A/exec';

    try {
      // Secure encapsulated payload transmission block
      await fetch(googleAppsScriptUrl, {
        method: 'POST',
        mode: 'no-cors', 
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
          fullName: formData.fullName || '',
          email: formData.email || '',
          phone: formData.phone || '',
          service: formData.service || '',
          message: formData.message || ''
        })
      });

      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ fullName: '', email: '', phone: '', service: '', message: '' });
    } catch (err) {
      setFormStatus({ loading: false, success: false, error: 'Failed to submit details. Please try again.' });
    }
  };

  // 10 Comprehensive Portfolio Projects per Category Layer
  const projectData = {
    Academic: [
      { title: "Predictive Analytics Engine using Python", tech: "AI / Machine Learning", img: "/Predictive Analytics Engine.jpg" },
      { title: "Automated Regression Suite with PyTest", tech: "QA Automation / Python", img: "/Automated Regression Suite with PyTest.png" },
      { title: "Automated Certificate Lifecycle Validation Engine", tech: "Data Security / PKI Ops", img: "/Automated Certificate Lifecycle Validation Engine.png" },
      { title: "Full-Stack Gas Agency Management Portal", tech: "Full Stack / React & Python", img: "/Full-Stack Gas Agency Management Portal.jpg" },
      { title: "Computer Vision Object Detection Framework", tech: "AI / OpenCV & Python", img: "/Computer Vision Object Detection Framework.jpg" },
      { title: "Behavior-Driven Web Automation Framework", tech: "QA Automation / Page Object Model", img: "/Behavior-Driven Web Automation Framework.jpg" },
      { title: "Cryptographic Certificate Revocation API", tech: "Data Security / Infrastructure", img: "/Cryptographic Certificate Revocation API.png" },
      { title: "Asynchronous Multi-Tenant Client Dashboard", tech: "Full Stack / React & Node.js", img: "/Asynchronous Multi-Tenant Client Dashboard.png" },
      { title: "Natural Language Project Synopsis Analyzer", tech: "AI / NLP Tooling", img: "/Natural Language Project Synopsis Analyzer.png" },
      { title: "End-to-End API Security Testing Pipeline", tech: "QA Automation / Data Security", img: "/End-to-End API Security Testing Pipeline.png" }
    ],
    Software: [
      { title: "Enterprise Resource Management Architecture", tech: "ReactJS / Node.js Ecosystem", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015" },
      { title: "Bespoke Inventory Control & Ledger Platform", tech: "Python Automation Engine / SQL", img: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=2000" },
      { title: "Customer Relationship Management Dashboard", tech: "Full-Stack Distributed System", img: "https://images.unsplash.com/photo-1551288049-bbbda536ad37?q=80&w=2000" },
      { title: "Interactive Real-Time Analytical Engine", tech: "ChartJS Framework Infrastructure", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070" },
      { title: "Process Workflow Optimization Core Suite", tech: "Asynchronous Python Microservices", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070" },
      { title: "Cloud Database Multi-Region Clusters", tech: "NoSQL Architecture Management", img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=2070" },
      { title: "Dynamic Report Compilation Module Engine", tech: "React Virtual DOM Processing", img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070" },
      { title: "Logistics Routing Optimization Gateway", tech: "REST API Backend Coordination", img: "https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?q=80&w=2070" },
      { title: "Transactional Billing Core Script Engine", tech: "High-Throughput Computation Node", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070" },
      { title: "Secure Identity & RBAC Client Gateway", tech: "Enterprise Access Verification Core", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070" }
    ],
    IoT: [
      { title: "IoT-Based Bridge Health Monitoring System", tech: "ESP32 and Blynk Cloud|MPU6050 Inertial Node|I2C", img: "/Bridge Health Monitoring.jpeg" },
      { title: "Real-Time IoT Concrete Strength Prediction", tech: "TinyML Local Analytics|ESP32 Edge Cloud", img: "/ConcreteStrengthPrediction.jpeg" },
      { title: "Wearable Edge IoT Multi-Gas Safety Monitor", tech: "ESP32 Blynk MQTT|Embedded Edge Computing", img: "/ConstructionSafety.jpeg" },
      { title: "Smart Drainage Monitoring and Automation", tech: "Dual-Core Microcontroller Telemetry|ESP32 and Blynk Cloud", img: "/DrainageBlockageDetection.jpeg" },
      { title: "IoT Smart Flood Level Alert System", tech: "Resistive Sensor Matrix|ESP32 Blynk IoT|Wi-Fi Telemetry Gateway", img: "/FloodLevelMOnitoring.jpeg" },
      { title: "IoT Edge Seismic Monitoring System", tech: "ESP32 Blynk IoT|MPU6050 Inertial Measurement Unit", img: "/Sesmic.jpeg" },
      { title: "Automated Pipeline Leakage Detection System", tech: "ESP32 Blynk IoT|Real Time Digital Telemetry", img: "/WaterLeakageAndDistribution.jpeg" },
      { title: "Real-Time Edge Hydro-Structural Monitoring System", tech: "Conductive Voltage-Divider Networks|ESP32 IoT Platform|Asynchronous Interrupt-Driven Embedded Firmware", img: "/WaterQualityMOnitoring.jpeg" },
      { title: "Street Grid Smart Illumination Management", tech: "Embedded Mesh Firmware Layouts", img: "/Street Grid Smart Illumination Management.png" },
      { title: "Autonomous Edge Optimization Solar Grid", tech: "Low-Power Firmware Core Topologies", img: "/Autonomous Edge Optimization Solar Grid.png" }
    ]
  };

  // Image arrays mapping directly to the rows in image_b9541d.jpg
  const galleryData = {
    Enterprise: [
      { title: "Attendance System Core Module", img: "/AttendanceManagementSystem1.jpeg", desc: "Local console log compilation architecture." },
      { title: "Attendance System Portal View", img: "/AttendanceManagementSystem2.jpeg", desc: "User authentication terminal interface validation." },
      { title: "Attendance System Log Monitor", img: "/AttendanceManagementSystem3.jpeg", desc: "Real-time state and database update matrix." },
      { title: "Attendance System Records Panel", img: "/AttendanceManagementSystem4.jpeg", desc: "Shift validation and security credential lookup logs." },
      { title: "Gas Agency Dashboard Workspace", img: "/GasAgency_dashboard.jpg", desc: "Overview console detailing transactional routing pipelines." },
      { title: "Gas Agency Data Preview", img: "/GasAgency_Data_Preview.jpg", desc: "Clean layout for multi-tenant table queries." },
      { title: "Gas Agency Gatekeeper Gateway", img: "/GasAgency_loginPage.jpg", desc: "Secure portal configuration access controls." },
      { title: "Gas Agency Automated Reports", img: "/GasAgency_Reports.jpg", desc: "Compilation engine output for database ledgers." }
    ],
    Academic: [
      { title: "M.Tech Project Formulation Group", img: "/MtechTeam1.jpeg", desc: "Trainers reviewing architecture patterns with M.Tech batches." },
      { title: "M.Tech Architecture Design Session", img: "/MtechTeam2.jpeg", desc: "Deep-dive session mapping backend logic with student teams." },
      { title: "M.Tech Final Verification Handover", img: "/MtechTeam3.jpeg", desc: "Validating operational project modules before submission." },
      { title: "M.Tech Code Optimization Track", img: "/MtechTeam4.jpeg", desc: "Reviewing code base logic and plagiarism report outputs." },
      { title: "B.E. Group Prototype Alignment", img: "/MtechTeam5.jpeg", desc: "B.E. batch review detailing layout implementation steps." },
      { title: "Seismic Monitoring Structural Model", img: "/SesmicModel.jpeg", desc: "Hardware sensor loop evaluation tracking active node shifts." },
      { title: "Smart Agriculture Telemetry Team", img: "/SmartAgricultureProjectTeam.jpeg", desc: "Testing communication protocols with embedded edge setups." },
      { title: "Trainer Instruction Walkthrough", img: "/TrainerRakesh.jpeg", desc: "Trainer Rakesh demonstrating sensor calibration to engineering students." }
    ]
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 text-slate-900 scroll-smooth">
      
      {/* 1. STICKY NAVIGATION BAR */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 lg:px-20 flex justify-between items-center ${isScrolled || isMenuOpen ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto object-contain" />
          <h1 className={`text-xl font-bold tracking-tight uppercase transition-colors ${isScrolled || isMenuOpen ? 'text-blue-900' : 'text-white'}`}>DEVELOPERS DEN</h1>
        </div>
        
        <div className={`hidden md:flex gap-8 items-center font-bold transition-colors ${isScrolled ? 'text-slate-600' : 'text-white'}`}>
          <a href="#" className={`hover:text-blue-400 transition-colors ${currentSection === 'home' ? 'text-blue-500 font-extrabold' : ''}`}>Home</a>
          <a href="#about" className={`hover:text-blue-400 transition-colors ${currentSection === 'about' ? 'text-blue-500 font-extrabold' : ''}`}>About Us</a>
          <a href="#gallery" className={`hover:text-blue-400 transition-colors ${currentSection === 'gallery' ? 'text-blue-500 font-extrabold' : ''}`}>Gallery</a>
          <a href="#services" className={`hover:text-blue-400 transition-colors ${currentSection === 'services' ? 'text-blue-500 font-extrabold' : ''}`}>Services</a>
          <a href="#projects" className={`hover:text-blue-400 transition-colors ${currentSection === 'projects' ? 'text-blue-500 font-extrabold' : ''}`}>Projects</a>
          <a href="#contact" className={`ml-4 px-6 py-2 rounded-lg font-bold transition-all shadow-md ${isScrolled || currentSection === 'contact' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-blue-900 hover:bg-slate-100'}`}>Contact Us</a>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`md:hidden p-2 transition-colors ${isScrolled || isMenuOpen ? 'text-blue-900' : 'text-white'}`}>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t p-6 flex flex-col gap-6 shadow-2xl">
            <a href="#" className="font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" className="font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>About Us</a>
            <a href="#gallery" className="font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            <a href="#services" className="font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#projects" className="font-bold text-slate-800" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#contact" className="font-bold text-blue-600" onClick={() => setIsMenuOpen(false)}>Contact Us</a>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <div className="h-screen w-full relative flex flex-col justify-center px-6 lg:px-20" style={{ backgroundImage: 'url("/hero-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-4xl text-left">
            <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md text-xs font-bold mb-6 tracking-widest uppercase shadow-lg">Bengaluru's Tech Hub</div>
            <h2 className="text-5xl lg:text-8xl font-black text-white leading-[1.1] tracking-tighter drop-shadow-2xl">Innovate. Intern. <br /><span className="text-blue-400">Inspire.</span></h2>
            <div className="mt-12 flex gap-4">
              <a href="#projects" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:scale-105 transition-all flex items-center justify-center">Explore Projects</a>
              <a href="#services" className="bg-white/10 backdrop-blur-md border-2 border-white text-white px-10 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-900 transition-all flex items-center justify-center">Services</a>
            </div>
        </div>
      </div>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-24 px-6 lg:px-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Introduction */}
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-24 text-left">
            <div className="lg:w-1/2 w-full relative group">
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-blue-600 rounded-2xl -z-10 hidden lg:block transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
              <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px] bg-slate-200">
                <img src="/group-photo.png" alt="Team" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h3 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Who We Are</h3>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Technical Leaders</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">Bridging the gap between academic theory and industry demands in Karnataka.</p>
              <div className="grid grid-cols-2 gap-8">
                <div><h4 className="font-bold text-3xl text-blue-600">5+</h4><p className="text-slate-500 text-sm">Expert Mentors</p></div>
                <div><h4 className="font-bold text-3xl text-blue-600">100+</h4><p className="text-slate-500 text-sm">Projects Delivered</p></div>
              </div>
            </div>
          </div>

          {/* Animated Core Values Module */}
          <div id="values" className="mb-24">
            <div className="text-center mb-16">
              <h3 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Our Foundation</h3>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase">Core Values</h2>
              <div className="w-24 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Integrity', icon: '💎', color: 'border-blue-500', desc: 'Transparency in every line of hardware logic and source configuration code we deliver.' },
                { title: 'Innovation', icon: '💡', color: 'border-amber-500', desc: 'Encouraging engineering minds to build solutions that resolve modern edge ecosystem processing problems.' },
                { title: 'Quality', icon: '⭐', color: 'border-emerald-500', desc: 'Upholding strict, clean processing standards across application builds and research blueprints.' },
                { title: 'Commitment', icon: '🤝', color: 'border-purple-500', desc: 'Providing extensive support systems to guarantee project comprehension and professional validation.' }
              ].map((val, i) => (
                <div key={i} className={`bg-white p-10 rounded-2xl shadow-md border-t-8 ${val.color} hover:-translate-y-3 transition-all duration-500 text-left group relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500">{val.icon}</div>
                  <h4 className="font-bold text-xl mb-4 text-slate-800 uppercase tracking-tight">{val.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Mentors Row Matrix Layout */}
          <div id="team">
            <h3 className="text-center text-blue-600 font-bold uppercase tracking-widest text-sm mb-12">Meet Our Mentors</h3>
            <div className="max-w-6xl mx-auto flex flex-col gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <TeamCard name="Thejas L" role="Cybersecurity Engineer" img="/member1.png" />
                <TeamCard name="Rakesh C C P" role="Backend/Integration Engineer" img="/member2.png" />
                <TeamCard name="Yogesh H R" role="Automation Engineer" img="/member3.png" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:max-w-[66%] mx-auto w-full">
                <TeamCard name="Anil Kumar N D" role="App/cloud Support Engineer" img="/member4.png" />
                <TeamCard name="Chethan Kumar H L" role="Frontend Engineer" img="/member5.png" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 FILTERABLE GALLERY SECTION */}
      <section id="gallery" className="py-24 px-6 lg:px-20 bg-white border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h3 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Live Logs</h3>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase">Interactive Logs & Media</h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex justify-center gap-4 mb-16">
          {[
            { id: 'Enterprise', label: 'Enterprise Projects' },
            { id: 'Academic', label: 'B.E. & M.Tech Projects' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveGalleryTab(tab.id)}
              className={`px-8 py-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-all ${
                activeGalleryTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xl scale-105' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Image Grid Layout Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {galleryData[activeGalleryTab].map((item, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div className="aspect-video w-full overflow-hidden bg-slate-900 relative border-b border-slate-200/40">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600"; }}
                />
              </div>
              <div className="p-5 text-left flex-grow flex flex-col justify-between bg-white">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm tracking-tight leading-snug mb-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PROJECTS SECTION - Tabbed Gallery */}
      <section id="projects" className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h3 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Portfolio</h3>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase">Recent Projects</h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 lg:gap-8 mb-16 overflow-x-auto pb-4 no-scrollbar">
          {['Academic', 'Software', 'IoT'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full font-bold transition-all whitespace-nowrap ${
                activeTab === tab ? 'bg-blue-600 text-white shadow-xl scale-110' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {tab === 'Academic' ? 'Engineering Academic Projects' : tab === 'Software' ? 'Enterprise Software' : 'IoT Solutions'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData[activeTab].map((proj, idx) => (
            <div key={idx} className="group relative h-[350px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-100 bg-slate-900">
              <img 
                src={proj.img} 
                alt={proj.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-75 group-hover:opacity-50" 
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-left">
                <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">{proj.tech}</span>
                <h4 className="text-xl font-bold text-white tracking-tight leading-snug">{proj.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section id="services" className="py-24 px-6 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h3 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Expertise</h3>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase">Services We Offer</h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <ServiceCard 
            id="01" 
            title="Engineering and Mtech Projects" 
            img="https://images.unsplash.com/photo-1581092160562-40aa08e78837" 
            desc="Complete academic project implementation focusing on clean architecture documentation, rigorous AI score elimination, and authenticated plagiarism screening." 
            points={["AI-Generated Text Detection Reduction", "Plagiarism Auditing & Originality Reports", "University-Aligned Synopsis Formatting", "Definitive Viva-Voce Defense Preparation"]} 
          />
          <ServiceCard 
            id="02" 
            title="Enterprise Software" 
            img="https://images.unsplash.com/photo-1460925895917-afdab827c52f" 
            desc="Bespoke apps for businesses and technical prototypes." 
            points={["Custom Web & Mobile App Development", "Database Design & Cloud Integration", "UI/UX Prototyping & System Architecture", "Automation & Workflow Optimization"]} 
          />
          <ServiceCard 
            id="03" 
            title="IoT Solutions" 
            img="https://images.unsplash.com/photo-1518770660439-4636190af475" 
            desc="Hardware-level coding and smart automation systems." 
            points={["Embedded Systems & Prototyping", "Sensor Integration & Data Acquisition", "Wireless Communication Protocols", "Industrial & Home Automation Logic"]} 
          />
        </div>
      </section>

      {/* 6. CONTACT SECTION - STABILIZED TWO-COLUMN ALIGNMENT */}
      <section id="contact" className="py-24 px-6 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Direct Info Architecture */}
          <div className="text-left space-y-8 lg:pt-6">
            <div>
              <h3 className="text-blue-600 font-extrabold uppercase tracking-widest text-xs mb-3">Connect With Us</h3>
              <h2 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">Contact Us</h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-md">
                Email, call, or complete the form to learn how Developers Den can support your software development or research journey.
              </p>
            </div>

            {/* Direct Connect Matrix Node channels */}
            <div className="space-y-4">
              <p className="text-slate-900 text-xl font-extrabold flex items-center gap-2">
                <span className="text-blue-600 text-base">✉</span> developersden.official@gmail.com
              </p>
              <p className="text-slate-900 text-xl font-extrabold flex items-center gap-2">
                <span className="text-blue-600 text-base">📞</span> +91 7829749964
              </p>
            </div>

            {/* Structured Support Sub-rows */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Customer Support</h4>
                <p className="text-slate-500 text-xs leading-relaxed">We assist with all general queries and validation updates.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Feedback</h4>
                <p className="text-slate-500 text-xs leading-relaxed">Share your ideas and structural configuration requests.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Media</h4>
                <p className="text-slate-500 text-xs leading-relaxed">For project documentation & presentation walkthroughs.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Connected Intake Form Block Container */}
          <div className="bg-[#0a1120] text-left p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative w-full">
            <h3 className="text-xl font-bold text-white mb-2">Get in Touch</h3>
            <p className="text-slate-400 text-xs mb-6">You can reach our engineering mentors anytime.</p>
            
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* Input Element 1: Full Name (Mandatory) */}
              <div>
                <label className="block text-white font-bold text-sm mb-2 tracking-wide">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your name" 
                  className="w-full bg-[#111928] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-600 outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>

              {/* Input Element 2: Email Address (Optional) */}
              <div>
                <label className="block text-white font-bold text-sm mb-2 tracking-wide">
                  Email Address <span className="text-slate-500 text-xs font-normal">(Optional)</span>
                </label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email" 
                  className="w-full bg-[#111928] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-600 outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>

              {/* Input Element 2.5: Phone Number (Mandatory) */}
              <div>
                <label className="block text-white font-bold text-sm mb-2 tracking-wide">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number" 
                  className="w-full bg-[#111928] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-600 outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>

              {/* Input Element 3: Select Service (Mandatory) */}
              <div>
                <label className="block text-white font-bold text-sm mb-2 tracking-wide">
                  Select Service <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-[#111928] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 outline-none focus:border-blue-500 transition-all text-sm appearance-none cursor-pointer"
                  >
                    <option value="" disabled hidden>Choose a service</option>
                    <option value="Academic Projects">Engineering Academic / MTech Projects</option>
                    <option value="Enterprise Software">Enterprise Software Apps</option>
                    <option value="IoT Solutions">IoT Solutions & System Blueprints</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-blue-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Input Element 4: Textarea Message Field (Optional) */}
              <div>
                <label className="block text-white font-bold text-sm mb-2 tracking-wide">
                  Message <span className="text-slate-500 text-xs font-normal">(Optional)</span>
                </label>
                <textarea 
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project" 
                  className="w-full bg-[#111928] border border-slate-700 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-600 outline-none focus:border-blue-500 transition-all text-sm resize-none"
                ></textarea>
              </div>

              {/* Response Feedback Indicators */}
              {formStatus.success && (
                <div className="text-emerald-400 font-bold text-xs bg-emerald-950/40 p-3 rounded-lg border border-emerald-900/50">
                  ✓ Project details submitted successfully!
                </div>
              )}
              {formStatus.error && (
                <div className="text-red-400 font-bold text-xs bg-red-950/40 p-3 rounded-lg border border-red-900/50">
                  ⚠ {formStatus.error}
                </div>
              )}

              {/* Submit Action Button */}
              <button 
                type="submit" 
                disabled={formStatus.loading}
                className="w-full bg-[#00a3e0] text-white font-bold py-3.5 px-4 rounded-full shadow-lg hover:bg-[#0082b3] hover:shadow-cyan-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {formStatus.loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <svg className="w-4 h-4 fill-current transform rotate-45 -mt-0.5" viewBox="0 0 24 24">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                    </svg>
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* 7. FOOTER WITH ACCURATE ICON SCHEMAS & FULL GEOLOCATION ADDRESS */}
      <footer className="bg-slate-900 text-white py-20 px-6 lg:px-20 text-left border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Brand Area */}
          <div className="max-w-md">
            <div className="flex items-center gap-4 mb-6">
              <img src="/logo.png" alt="Developers Den Official Logo" className="h-12 w-auto object-contain bg-slate-800/40 p-1.5 rounded-lg border border-white/15 shadow-sm" />
              <h4 className="text-3xl font-black uppercase tracking-tighter">DEVELOPERS DEN</h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Mentoring Bengaluru's talent through scalable, practical project models.
            </p>
            
            {/* Outline SVGs */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://www.facebook.com/share/1BQCdJUvYe/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-2xl bg-[#1a1e26] border border-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-blue-600 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300 shadow-md"
                title="Follow on Facebook"
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              
              <a 
                href="https://www.instagram.com/developersden.co?igsh=ZjJmNWFkaXNnYncy&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-2xl bg-[#1a1e26] border border-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-pink-600 hover:border-pink-500 hover:-translate-y-1 transition-all duration-300 shadow-md"
                title="Follow on Instagram"
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" h="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>

              <a 
                href="https://youtube.com/@developersden?si=yGMIuFKV2DAJccLy" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-2xl bg-[#1a1e26] border border-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-red-600 hover:border-red-500 hover:-translate-y-1 transition-all duration-300 shadow-md"
                title="Subscribe on YouTube"
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Formatted Address Block Layout with Embedded Map Router Hook */}
          <div className="space-y-4 text-slate-300 text-sm md:pt-2 max-w-sm">
            <p className="font-bold text-white text-lg tracking-tight uppercase">Contact</p>
            <div className="space-y-2">
              <p className="flex items-start gap-2 leading-relaxed">
                <span className="mt-0.5">📍</span> 
                <span>
                  No. 15, 16/125, West Side House,<br />
                  Doddanagamangala Main Road,<br />
                  Doddanagamangala Village,<br />
                  Bengaluru, Karnataka 560100
                </span>
              </p>
              {/* Maps Routing Link */}
              <a 
                href="https://maps.google.com/?q=No.+15,+16/125,+West+Side+House,+Doddanagamangala+Main+Road,+Bengaluru,+Karnataka+560100" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 text-blue-400 font-bold hover:text-blue-300 transition-colors ml-6 text-xs uppercase tracking-wider group"
              >
                <span>🌐</span> View on Google Maps
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
            <p className="flex items-center gap-2 pt-2"><span>📞</span> +91 7829749964</p>
            <p className="text-blue-400 underline underline-offset-4 font-semibold cursor-pointer hover:text-blue-300 transition-colors block">
              developersden.official@gmail.com
            </p>
          </div>
          
        </div>
      </footer>
    </div>
  );
}

export default App;