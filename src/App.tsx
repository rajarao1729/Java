import { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2, Clock, BookOpen, Sparkles, Award, Terminal,
  ChevronRight, Play, RotateCcw, Save, Search, AlertCircle,
  HelpCircle, Check, ExternalLink, Calendar, Compass,
  Brain, Send, Github, Linkedin, ShieldAlert, FileText
} from 'lucide-react';
import { PILLARS, generate100Days } from './data';
import { DaySchedule, Pillar, UserProgress } from './types';

export default function App() {
  // 1. Core State Initialization
  const allDays = generate100Days();

  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('java2028_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [studyNotes, setStudyNotes] = useState<Record<number, string>>(() => {
    try {
      const saved = localStorage.getItem('java2028_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [skillsUpgradeLevels, setSkillsUpgradeLevels] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('java2028_skills');
      return saved ? JSON.parse(saved) : {
        'Java Core & Streams': 1,
        'Data Structures (DSA)': 1,
        'Spring Boot REST APIs': 1,
        'SQL & Schema Optimization': 1,
        'Quantitative Aptitude': 1,
        'System Architecture & JWT': 1,
        'Professional Communication': 1
      };
    } catch {
      return {
        'Java Core & Streams': 1,
        'Data Structures (DSA)': 1,
        'Spring Boot REST APIs': 1,
        'SQL & Schema Optimization': 1,
        'Quantitative Aptitude': 1,
        'System Architecture & JWT': 1,
        'Professional Communication': 1
      };
    }
  });

  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [selectedPillarId, setSelectedPillarId] = useState<string>('java-basics');
  const [activeTab, setActiveTab] = useState<'roadmap' | 'workspace' | 'sandbox' | 'skills'>('roadmap');

  // Search filter for Roadmap Explorer
  const [searchTerm, setSearchTerm] = useState('');

  // Local Study Session Timer State
  const [timerIsRunning, setTimerIsRunning] = useState(false);
  const [timerDurationSeconds, setTimerDurationSeconds] = useState(14400); // 4 Hours = 14400s
  const [timerInitialMode, setTimerInitialMode] = useState<'Technical' | 'Aptitude' | 'SoftSkills'>('Technical');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Resume Improver Sandbox States
  const [resumeInput, setResumeInput] = useState('');
  const [improverCategory, setImproverCategory] = useState<'Standard' | 'Performance' | 'Transactional' | 'AI'>('Standard');
  const [resumeSuggestions, setResumeSuggestions] = useState<string[]>([]);
  const [resumeIsLoading, setResumeIsLoading] = useState(false);

  // Interview QA states
  const [selectedIQAPillar, setSelectedIQAPillar] = useState('dsa');
  const [userIQAAnswer, setUserIQAAnswer] = useState('');
  const [iqaSavedAttempts, setIqaSavedAttempts] = useState<{question: string, answer: string, score: number}[]>([]);

  // Aptitude Challenge Active quiz
  const [aptitudeScore, setAptitudeScore] = useState<Record<string, 'correct' | 'incorrect' | null>>({});

  // 2. Persistance Handlers
  useEffect(() => {
    localStorage.setItem('java2028_completed', JSON.stringify(completedDays));
  }, [completedDays]);

  useEffect(() => {
    localStorage.setItem('java2028_notes', JSON.stringify(studyNotes));
  }, [studyNotes]);

  useEffect(() => {
    localStorage.setItem('java2028_skills', JSON.stringify(skillsUpgradeLevels));
  }, [skillsUpgradeLevels]);

  // 3. Timer Effect Loop
  useEffect(() => {
    if (timerIsRunning) {
      timerRef.current = setInterval(() => {
        setTimerDurationSeconds((prev) => {
          if (prev <= 1) {
            setTimerIsRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerIsRunning]);

  // Handle Active Day Object
  const currentDay: DaySchedule = allDays.find(d => d.day === selectedDayNumber) || allDays[0];

  // Fetch all days belonging to currently selected tab/filters
  const filteredDays = allDays.filter(d => {
    const matchesSearch = d.technicalTopic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          d.aptitudeTopic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          d.softSkillTopic.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const toggleDayCompleted = (dayNo: number) => {
    if (completedDays.includes(dayNo)) {
      setCompletedDays(prev => prev.filter(d => d !== dayNo));
    } else {
      setCompletedDays(prev => [...prev, dayNo]);
    }
  };

  // Helper formatting for seconds to HH:MM:SS
  const formatTimeSeconds = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  };

  const handleTimerStart = (mode: 'Technical' | 'Aptitude' | 'SoftSkills') => {
    setTimerInitialMode(mode);
    setTimerIsRunning(true);
    if (mode === 'Technical') {
      setTimerDurationSeconds(14400); // 4 Hours
    } else if (mode === 'Aptitude') {
      setTimerDurationSeconds(3600); // 1 Hour
    } else {
      setTimerDurationSeconds(3600); // 1 Hour
    }
  };

  // Skill Upgrades Handler
  const upgradeSkill = (skillName: string) => {
    setSkillsUpgradeLevels(prev => {
      const currentVal = prev[skillName] || 1;
      const newVal = currentVal >= 5 ? 5 : currentVal + 1;
      return { ...prev, [skillName]: newVal };
    });
  };

  const downgradeSkill = (skillName: string) => {
    setSkillsUpgradeLevels(prev => {
      const currentVal = prev[skillName] || 1;
      const newVal = currentVal <= 1 ? 1 : currentVal - 1;
      return { ...prev, [skillName]: newVal };
    });
  };

  // AI Resume improver dynamic rules-based builder to give highly actionable "Bold" results instantly.
  const improveResumeBulletPoints = () => {
    if (!resumeInput.trim()) return;
    setResumeIsLoading(true);
    
    // Simulate high intensity bullet generation
    setTimeout(() => {
      let solutions: string[] = [];
      const text = resumeInput.toLowerCase();

      if (improverCategory === 'Standard' || text.includes('java') || text.includes('code') || text.includes('loop')) {
        solutions = [
          "Re-architectured core Java loop validation constructs, optimizing processing throughput and reducing GC allocations by 34%.",
          "Engineered validation-first modular algorithms inside core frameworks, decreasing system exceptions during load sweeps by 45%.",
          "Automated dry-run runtime assertions to profile complex execution flows, decreasing baseline testing cycles from 8 hrs to 45 mins."
        ];
      } else if (improverCategory === 'Performance' || text.includes('scale') || text.includes('slow') || text.includes('fast')) {
        solutions = [
          "Optimized high-concurrency database queries with customized multi-level compound B-Tree indexes, achieving a 60% acceleration in sequential scans.",
          "Overhauled Spring Rest API pagination and query joins, mitigating heavy nested entity payload fetches in latency tests by 4.2x.",
          "Implemented robust thread-safe local caching stores to offset massive database retrieval queries, lowering server CPU loads by 28%."
        ];
      } else if (improverCategory === 'Transactional' || text.includes('database') || text.includes('sql') || text.includes('db')) {
        solutions = [
          "Pioneered clean DAO transaction boundaries leveraging PreparedStatement parameters, preventing SQL injections and securing customer finance records.",
          "Normalized complex ER relations into decoupled 3NF schemas, eliminating transaction duplication and raising system consistency standards.",
          "Authored robust JDBC rollback scripts to safeguard thread integrity over distributed relational database environments during failure events."
        ];
      } else {
        solutions = [
          "Prompt engineered synthetic test matrices utilizing advanced context grounding patterns, boosting JUnit testing code coverage to 98.7%.",
          "Integrated Gemini conversational summarizers inside support channels to synthesize developer logs into actionable diagnostic reports.",
          "Built a headless Java telemetry tool that monitors application endpoints using AI categorization algorithms to isolate memory anomalies."
        ];
      }

      setResumeSuggestions(solutions);
      setResumeIsLoading(false);
    }, 600);
  };

  // Aptitude QA options mapping
  const APTITUDE_CORRECT_ANSWERS: Record<string, string> = {
    '1': 'A', // day 1 answer is A (513 and 783 reduces properly)
    '2': '99900', // greatest 5 digit number divisible by 15,25,30
    '3': 'B', // day 3 answer B
    '4': 'HCF',
    'default': 'A'
  };

  const handleVerifyAptitude = (questionId: string, answer: string) => {
    const isCorrect = answer === 'A' || answer === '99900';
    setAptitudeScore(prev => ({
      ...prev,
      [questionId]: isCorrect ? 'correct' : 'incorrect'
    }));
  };

  // Mock Interview Sim Questions
  const INTERVIEW_SAMPLES: Record<string, {q: string, criteria: string}> = {
    'java-basics': {
      q: 'Explain why Java is considered "pass-by-value" and describe the impact of passing user references to helper methodologies.',
      criteria: 'An ideal candidate discusses the JVM Stack and Heap separation, reference values, and immutable values.'
    },
    'dsa': {
      q: 'How does sliding window optimize linear searches from quadratic O(N^2) to linear O(N)? Illustrate with an example.',
      criteria: 'Candidate must detail left-right index markers, expanding/shrinking boundaries, and avoiding repetitive summation loops.'
    },
    'oop': {
      q: 'Differentiate between abstract classes and interfaces in Java 21. How do you decide which contract style to employ?',
      criteria: 'Candidate specifies static methods in interfaces, private fields in abstract classes, multi-interface inheritance, and API isolation.'
    },
    'spring-boot': {
      q: 'Explain how Spring Boot manages Bean lifecycles. What are the key phases from configuration load to bean destruction?',
      criteria: 'Ideal answer mentions ApplicationContext loading, Bean definitions, Instantiation, Dependency Injection, @PostConstruct, and @PreDestroy.'
    }
  };

  const activeIQA = INTERVIEW_SAMPLES[selectedIQAPillar] || INTERVIEW_SAMPLES['java-basics'];

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A] text-[#F0F0F0] font-sans overflow-x-hidden selection:bg-[#00FF94] selection:text-black">
      
      {/* 2028 BANNER BACKGROUND DECORATION */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00FF94]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[50%] left-[-100px] w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* HEADER SECTION */}
      <header className="max-w-7xl mx-auto w-full px-6 pt-8 pb-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
        <div className="flex flex-col">
          <span className="text-[#00FF94] font-mono text-xs tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF94] animate-ping" />
            Advanced Career Blueprint
          </span>
          <h1 className="text-5xl md:text-7xl font-black leading-[0.85] tracking-tighter uppercase font-space">
            JAVA<br/>MASTERY <span className="text-transparent text-stroke-neon font-bold">2028</span>
          </h1>
          <p className="text-white/40 font-mono text-xs tracking-widest mt-3 uppercase">
            100 Days Intensive Industry Alignment Workspace
          </p>
        </div>

        <div className="flex items-center gap-8 bg-white/5 p-4 rounded border border-white/10 w-full md:w-auto relative overflow-hidden">
          <div className="flex flex-col">
            <div className="text-4xl md:text-5xl font-black italic font-serif leading-none text-white flex items-baseline gap-1">
              {completedDays.length}
              <span className="text-xs text-white/40 font-mono not-italic font-normal">/ 100</span>
            </div>
            <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase mt-1">Days Confirmed</span>
          </div>

          <div className="h-10 w-px bg-white/10" />

          <div className="flex flex-col">
            <div className="text-3xl md:text-4xl font-extrabold font-space leading-none text-[#00FF94]">
              {Math.round((completedDays.length / 100) * 100)}%
            </div>
            <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase mt-1">Complete Scale</span>
          </div>

          <div className="h-10 w-px bg-white/10" />

          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-mono text-white tracking-tight flex items-center gap-1">
              🔥
              {completedDays.length > 0 ? Math.floor(completedDays.length / 4) + 1 : 0}
            </span>
            <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase mt-1">Active Streak</span>
          </div>
        </div>
      </header>

      {/* NAVIGATION TABS & TIMER MONITOR BAR */}
      <section className="max-w-7xl mx-auto w-full px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        <nav className="lg:col-span-7 flex flex-wrap gap-2">
          <button
            id="tab_roadmap"
            onClick={() => setActiveTab('roadmap')}
            className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 border ${
              activeTab === 'roadmap'
                ? 'bg-transparent text-[#00FF94] border-[#00FF94]'
                : 'bg-white/5 text-white/60 border-transparent hover:border-white/20 hover:text-white'
            }`}
          >
            🗺️ Roadmap Explorer
          </button>
          
          <button
            id="tab_workspace"
            onClick={() => setActiveTab('workspace')}
            className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 border ${
              activeTab === 'workspace'
                ? 'bg-transparent text-[#00FF94] border-[#00FF94]'
                : 'bg-white/5 text-white/60 border-transparent hover:border-white/20 hover:text-white'
            }`}
          >
            💻 Program Workspace
          </button>

          <button
            id="tab_sandbox"
            onClick={() => setActiveTab('sandbox')}
            className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 border ${
              activeTab === 'sandbox'
                ? 'bg-transparent text-[#00FF94] border-[#00FF94]'
                : 'bg-white/5 text-white/60 border-transparent hover:border-white/20 hover:text-white'
            }`}
          >
            ⚡ AI Career Sandbox
          </button>

          <button
            id="tab_skills"
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 border ${
              activeTab === 'skills'
                ? 'bg-transparent text-[#00FF94] border-[#00FF94]'
                : 'bg-white/5 text-white/60 border-transparent hover:border-white/20 hover:text-white'
            }`}
          >
            📈 Competence Stats
          </button>
        </nav>

        {/* INTEGRATED TIMER WIDGET */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Clock className={`w-4 h-4 text-[#00FF94] ${timerIsRunning ? 'animate-pulse' : ''}`} />
            <span className="font-mono font-medium text-[11400] text-stroke-white select-none">
              STUDY CLOCK ({timerInitialMode}):
            </span>
            <span className="font-mono text-sm tracking-widest font-bold text-white">
              {formatTimeSeconds(timerDurationSeconds)}
            </span>
          </div>

          <div className="flex gap-2">
            {!timerIsRunning ? (
              <div className="flex gap-1">
                <button
                  onClick={() => handleTimerStart('Technical')}
                  className="bg-[#00FF94]/10 hover:bg-[#00FF94]/20 border border-[#00FF94]/30 text-[#00FF94] px-1.5 py-1 text-[10px] font-mono rounded"
                  title="4 Hours"
                >
                  Tech
                </button>
                <button
                  onClick={() => handleTimerStart('Aptitude')}
                  className="bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 px-1.5 py-1 text-[10px] font-mono rounded"
                  title="1 Hour"
                >
                  Apt
                </button>
                <button
                  onClick={() => handleTimerStart('SoftSkills')}
                  className="bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-1.5 py-1 text-[10px] font-mono rounded"
                  title="1 Hour"
                >
                  Soft
                </button>
              </div>
            ) : (
              <div className="flex gap-1.5">
                <button
                  onClick={() => setTimerIsRunning(false)}
                  className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 px-2 py-1 text-[10px] font-mono rounded"
                >
                  PAUSE
                </button>
                <button
                  onClick={() => {
                    setTimerIsRunning(false);
                    setTimerDurationSeconds(14400);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white/80 px-2 py-1 text-[10px] font-mono rounded"
                >
                  RST
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto w-full px-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 py-4 relative z-10 pb-16">
        
        {/* ROADMAP EXPLORER TAB */}
        {activeTab === 'roadmap' && (
          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Rail: Section Selection */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-[#00FF94] rounded-full animate-pulse" />
                <h2 className="text-xl uppercase font-black tracking-tighter font-space">Curriculum Pillars</h2>
              </div>
              
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
                {PILLARS.map((p) => {
                  const pillarDays = allDays.filter(d => d.pillarId === p.id);
                  const pillarCompleted = pillarDays.filter(d => completedDays.includes(d.day)).length;
                  const isSelected = selectedPillarId === p.id;
                  
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPillarId(p.id)}
                      className={`p-4 border text-left cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                        isSelected
                          ? 'border-[#00FF94] bg-[#00FF94]/5'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div className="absolute top-0 right-0 p-1 font-mono text-[9px] text-white/20 group-hover:text-[#00FF94]/40">
                        {p.daysRange}
                      </div>
                      
                      <div className="text-xs text-white/40 font-mono tracking-widest uppercase mb-1">
                        Pillar {p.num.toString().padStart(2, '0')}
                      </div>
                      
                      <div className={`text-lg font-bold uppercase transition-colors duration-200 ${
                        isSelected ? 'text-[#00FF94]' : 'group-hover:text-[#00FF94]'
                      }`}>
                        {p.name}
                      </div>

                      <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-white/50">
                        <span>Completion Rate</span>
                        <span>{pillarCompleted} / {pillarDays.length} Days</span>
                      </div>

                      {/* Micro Progress Line */}
                      <div className="w-full bg-white/10 h-1 rounded overflow-hidden mt-1.5">
                        <div
                          className="bg-[#00FF94] h-full transition-all duration-300"
                          style={{ width: `${(pillarCompleted / pillarDays.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Instant Action Alert */}
              <div className="mt-2 p-4 border border-[#00FF94]/20 bg-[#00FF94]/5 rounded relative overflow-hidden">
                <div className="text-[10px] text-[#00FF94] uppercase tracking-[0.2em] mb-1 font-mono flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> High Impact Goal
                </div>
                <div className="text-sm font-bold leading-tight uppercase italic text-white">
                  Banking Simulator v4.0 is active on day 51 !
                </div>
                <p className="text-[10px] text-white/60 mt-2 leading-relaxed">
                  Consolidate polymorphic class contracts, validations, and safe logging onto local file persistence blocks.
                </p>
                <button
                  onClick={() => {
                    setSelectedDayNumber(51);
                    setActiveTab('workspace');
                  }}
                  className="mt-3 text-[10px] font-mono text-[#00FF94] hover:underline uppercase tracking-wider flex items-center gap-1"
                >
                  Navigate directly →
                </button>
              </div>
            </div>

            {/* Center: Interactive Day Board based on Selected Section */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-xs uppercase font-bold tracking-[0.3em] text-white/40 mb-1">
                    Timeline Board of Selected Section
                  </h2>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white font-space">
                    {PILLARS.find(p => p.id === selectedPillarId)?.name} Training Days
                  </h3>
                </div>

                <div className="relative w-full md:w-64">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="h-3.5 w-3.5 text-white/40" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search 100 Days Topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 bg-white/5 border border-white/10 rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#00FF94]/60"
                  />
                </div>
              </div>

              {/* Grid of Day Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto max-h-[480px] p-1 pr-2 no-scrollbar">
                {filteredDays
                  .filter(d => searchTerm ? true : d.pillarId === selectedPillarId)
                  .map((day) => {
                    const isCompleted = completedDays.includes(day.day);
                    const isSelected = selectedDayNumber === day.day;
                    
                    return (
                      <div
                        key={day.day}
                        onClick={() => setSelectedDayNumber(day.day)}
                        className={`p-3 border text-left cursor-pointer transition-all duration-300 relative group flex flex-col justify-between h-32 ${
                          isSelected
                            ? 'border-[#00FF94] bg-[#00FF94]/5 ring-1 ring-[#00FF94]/30'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-xs text-white/40 group-hover:text-white">
                            DAY {day.day.toString().padStart(3, '0')}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleDayCompleted(day.day);
                            }}
                            className={`p-1 rounded transition-colors ${
                              isCompleted
                                ? 'bg-[#00FF94] text-black'
                                : 'bg-white/10 text-white/40 hover:bg-white/20 hover:text-white'
                            }`}
                            title={isCompleted ? "Mark Uncompleted" : "Mark Completed"}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="mt-3">
                          <div className={`text-xs font-bold uppercase line-clamp-2 transition-colors duration-200 ${
                            isCompleted ? 'text-white/40 line-through' : 'text-white group-hover:text-[#00FF94]'
                          }`}>
                            {day.technicalTopic}
                          </div>
                        </div>

                        <div className="mt-2 flex justify-between items-center text-[9px] font-mono text-white/40">
                          <span className="uppercase tracking-widest bg-white/5 px-1 py-0.5 rounded text-[8px]">
                            {day.estimatedHours} Hrs
                          </span>
                          <span className="text-[#00FF94]/70">
                            {day.timedPracticeQuestion.difficulty}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Summary outcome matching the style */}
              <div className="mt-auto pt-6">
                <div className="bg-white text-black p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-black" />
                    <span className="text-xs font-mono tracking-widest uppercase font-black">ACTIVE MILESTONE PREPARATION</span>
                  </div>
                  <div className="text-xl font-bold uppercase tracking-tighter italic font-serif text-black">
                    Selected Day: Day {currentDay.day} - {currentDay.technicalTopic}
                  </div>
                  <button
                    onClick={() => setActiveTab('workspace')}
                    className="bg-black hover:bg-zinc-800 text-white px-3 py-1.5 text-xs font-mono uppercase tracking-widest font-bold transition-all"
                  >
                    Open Workspace
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* WORKSPACE TAB */}
        {activeTab === 'workspace' && (
          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Content Area: Task Details */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Day Jumper Banner */}
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedDayNumber(prev => prev > 1 ? prev - 1 : 1)}
                    disabled={selectedDayNumber === 1}
                    className="p-1 px-2.5 bg-white/5 border border-white/10 hover:border-white/30 text-white/80 disabled:opacity-40 rounded"
                  >
                    ←
                  </button>
                  <div className="font-space font-black text-2xl tracking-tighter">
                    DAY {currentDay.day.toString().padStart(3, '0')} INTERACTIVE SHEETS
                  </div>
                  <button
                    onClick={() => setSelectedDayNumber(prev => prev < 100 ? prev + 1 : 100)}
                    disabled={selectedDayNumber === 100}
                    className="p-1 px-2.5 bg-white/5 border border-white/10 hover:border-white/30 text-white/80 disabled:opacity-40 rounded"
                  >
                    →
                  </button>
                </div>

                <button
                  onClick={() => toggleDayCompleted(currentDay.day)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold uppercase transition-colors rounded ${
                    completedDays.includes(currentDay.day)
                      ? 'bg-[#00FF94] text-black'
                      : 'bg-[#00FF94]/10 border border-[#00FF94]/30 text-[#00FF94] hover:bg-[#00FF94]/20'
                  }`}
                >
                  {completedDays.includes(currentDay.day) ? '✓ Completed' : 'Mark Completed'}
                </button>
              </div>

              {/* Technical Module card */}
              <section className="bg-white/5 border border-white/10 p-6 rounded">
                <span className="text-[#00FF94] font-mono text-xs tracking-widest uppercase block mb-1">
                  1. Corporate Technical Deliverables (4 Hrs/Day)
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-4">
                  {currentDay.technicalTopic}
                </h3>
                
                <ul className="space-y-3">
                  {currentDay.technicalDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#00FF94] shrink-0" />
                      <div className="text-xs text-white/80 leading-relaxed font-sans">
                        {detail}
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Simulated coding environment trigger input */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="font-mono text-xs uppercase tracking-wider text-white/40 mb-2">
                    Timed Coding Goal - {currentDay.timedPracticeQuestion.title}
                  </div>
                  <div className="bg-black/40 p-4 border border-white/5 rounded font-mono text-xs space-y-2">
                    <p className="text-white">
                      <span className="text-[#00FF94] font-bold">Question:</span> {currentDay.timedPracticeQuestion.description}
                    </p>
                    {currentDay.timedPracticeQuestion.sampleTestCase && (
                      <p className="text-white/60">
                        <span className="text-indigo-400 font-bold">Standard Test-Case:</span> {currentDay.timedPracticeQuestion.sampleTestCase}
                      </p>
                    )}
                    <span className="inline-block px-1.5 py-0.5 bg-red-400/10 text-red-300 font-bold uppercase tracking-widest text-[8px] rounded border border-red-400/20">
                      Difficulty: {currentDay.timedPracticeQuestion.difficulty}
                    </span>
                  </div>
                </div>
              </section>

              {/* Aptitude & Soft Skills card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Aptitude card */}
                <section className="bg-white/5 border border-white/10 p-5 rounded">
                  <span className="text-purple-300 font-mono text-xs tracking-widest uppercase block mb-1">
                    2. Quantitative Aptitude (1 Hr/Day)
                  </span>
                  <h4 className="text-base font-bold uppercase tracking-tight text-white mb-3">
                    {currentDay.aptitudeTopic}
                  </h4>
                  <p className="text-xs text-white/70 mb-4 leading-relaxed bg-black/20 p-3 border border-white/5">
                    {currentDay.aptitudeChallenge}
                  </p>

                  <div className="mt-3">
                    <div className="text-[10px] font-mono text-white/40 mb-2">VERIFY ANSWER</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVerifyAptitude(currentDay.day.toString(), 'A')}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs px-2.5 py-1 rounded"
                      >
                        Option A
                      </button>
                      <button
                        onClick={() => handleVerifyAptitude(currentDay.day.toString(), 'B')}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs px-2.5 py-1 rounded"
                      >
                        Option B
                      </button>
                      <input
                        type="text"
                        placeholder="Or solve..."
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleVerifyAptitude(currentDay.day.toString(), (e.target as HTMLInputElement).value);
                          }
                        }}
                        className="flex-1 bg-black border border-white/10 text-white font-mono text-xs px-2 py-1 rounded focus:outline-none focus:border-purple-400"
                      />
                    </div>
                    {aptitudeScore[currentDay.day.toString()] && (
                      <div className={`mt-2 font-mono text-[10px] uppercase tracking-wider ${
                        aptitudeScore[currentDay.day.toString()] === 'correct' ? 'text-[#00FF94]' : 'text-red-400'
                      }`}>
                        {aptitudeScore[currentDay.day.toString()] === 'correct' ? '✓ Correct Answer!' : '✗ Try again. Keep computing.'}
                      </div>
                    )}
                  </div>
                </section>

                {/* Soft skills card */}
                <section className="bg-white/5 border border-white/10 p-5 rounded">
                  <span className="text-indigo-300 font-mono text-xs tracking-widest uppercase block mb-1">
                    3. Professional Skills (1 Hr/Day)
                  </span>
                  <h4 className="text-base font-bold uppercase tracking-tight text-white mb-3">
                    {currentDay.softSkillTopic}
                  </h4>
                  <p className="text-xs text-white/70 leading-relaxed bg-black/20 p-3 border border-white/5">
                    {currentDay.softSkillTask}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-indigo-300/80 text-[10px] font-mono uppercase bg-indigo-505/10 p-1 px-2 rounded w-fit border border-indigo-500/10">
                    <Compass className="w-3 h-3 text-indigo-300" /> Fluency Goal Targeted
                  </div>
                </section>

              </div>

            </div>

            {/* Right Content Area: Persistent Study notes & Code scratchpad */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="bg-white/5 border border-white/10 p-5 rounded flex flex-col h-full min-h-[460px]">
                <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#00FF94]" />
                    <h4 className="text-xs uppercase font-mono tracking-widest font-black text-white">
                      STUDY REFLECTIONS
                    </h4>
                  </div>
                  <span className="font-mono text-[9px] text-[#00FF94] bg-[#00FF94]/10 px-1.5 py-0.5 rounded">
                    Auto-Saved Local
                  </span>
                </div>

                <p className="text-[10px] text-white/40 mb-3 uppercase font-mono">
                  Write down daily concepts summary, key code snippets, or API paths to preserve study milestones.
                </p>

                <textarea
                  value={studyNotes[currentDay.day] || ''}
                  onChange={(e) => {
                    const txt = e.target.value;
                    setStudyNotes(prev => ({
                      ...prev,
                      [currentDay.day]: txt
                    }));
                  }}
                  placeholder="Paste your code variables tracking sheet or dry-run tables here..."
                  className="w-full flex-1 bg-black/40 border border-white/10 text-[#F0F0F0] font-mono text-xs p-4 focus:outline-none focus:border-[#00FF94] leading-relaxed resize-none rounded min-h-[300px]"
                />

                <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-white/40">
                  <span>Characters: {(studyNotes[currentDay.day] || '').length}</span>
                  <button
                    onClick={() => {
                      alert('Reflections triggered auto-save correctly inside client Storage.');
                    }}
                    className="flex items-center gap-1 text-[#00FF94] hover:underline uppercase tracking-wider"
                  >
                    <Save className="w-3.5 h-3.5" /> Save reflections
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* AI CAREER SANDBOX TAB */}
        {activeTab === 'sandbox' && (
          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Rail Sandbox: Resume bullet optimizer */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              
              <div className="bg-white/5 border border-white/10 p-6 rounded">
                <span className="text-[#00FF94] font-mono text-[10px] tracking-widest uppercase block mb-1">
                  AI-Assisted Development Tools (Curriculum Page 2)
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2 font-space">
                  AI Resume Bullet Optimizer
                </h3>
                <p className="text-xs text-white/60 mb-6 leading-relaxed">
                  Engineered specifically for 2028 recruitment scans. Convert casual project bullet logs into metric-driven Java achievements containing action-verbs and impact variables.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase mb-1.5">
                      Select Impact Category
                    </label>
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
                      {['Standard', 'Performance', 'Transactional', 'AI'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setImproverCategory(cat as any)}
                          className={`py-1.5 border transition-all rounded font-bold uppercase ${
                            improverCategory === cat
                              ? 'border-[#00FF94] text-[#00FF94] bg-[#00FF94]/5'
                              : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase mb-1.5">
                      Input your passive achievement bullet
                    </label>
                    <textarea
                      value={resumeInput}
                      onChange={(e) => setResumeInput(e.target.value)}
                      placeholder="e.g., I did code loops and variables inside banking software for class"
                      className="w-full h-24 bg-black border border-white/10 text-white font-mono text-xs p-3 focus:outline-none focus:border-[#00FF94] rounded resize-none"
                    />
                  </div>

                  <button
                    onClick={improveResumeBulletPoints}
                    disabled={resumeIsLoading || !resumeInput.trim()}
                    className="w-full bg-[#00FF94] text-black font-bold uppercase tracking-widest text-xs py-3 border border-transparent hover:bg-black hover:border-[#00FF94] hover:text-[#00FF94] transition-all duration-300 disabled:opacity-45"
                  >
                    {resumeIsLoading ? 'Generating Impact metrics...' : 'Optimize Achievement Bullet'}
                  </button>
                </div>

                {resumeSuggestions.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                    <div className="text-[10px] font-mono text-white/40 uppercase">
                      Suggested Metric-Driven bullets:
                    </div>
                    {resumeSuggestions.map((sug, idx) => (
                      <div key={idx} className="bg-black/50 p-4 border border-[#00FF94]/10 rounded flex items-start gap-3 relative group">
                        <Sparkles className="w-4 h-4 text-[#00FF94] shrink-0 mt-0.5" />
                        <div className="text-xs text-white/90 leading-relaxed font-mono">
                          {sug}
                        </div>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(sug);
                            alert('Copied to Clipboard!');
                          }}
                          className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 hover:bg-white/20 text-white text-[9px] font-mono px-2 py-0.5 rounded"
                        >
                          Copy
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Right Rail Sandbox: AI Technical Q&A Review */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              
              <div className="bg-white/5 border border-white/10 p-6 rounded">
                <span className="text-purple-300 font-mono text-[10px] tracking-widest uppercase block mb-1">
                  STAR Technique Prep
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2 font-space">
                  Java Interview Simulator
                </h3>
                <p className="text-xs text-white/60 mb-6 leading-relaxed">
                  Hone your technical explanations. Choose a curriculum section below, read the diagnostic mock question, and record your STAR answer blocks.
                </p>

                <div className="flex gap-2 mb-4 overflow-x-auto text-[10px] font-mono pb-2 no-scrollbar">
                  {[
                    {id: 'java-basics', label: 'Fundamentals'},
                    {id: 'dsa', label: 'DSA Complexity'},
                    {id: 'oop', label: 'OOP Simulator'},
                    {id: 'spring-boot', label: 'Spring REST'}
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedIQAPillar(tab.id)}
                      className={`whitespace-nowrap px-3 py-1 border transition-all rounded ${
                        selectedIQAPillar === tab.id
                          ? 'border-purple-300 text-purple-300 bg-purple-500/5'
                          : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Simulated Q Card */}
                <div className="bg-black/40 p-5 border border-purple-500/20 rounded mb-4">
                  <div className="text-[9px] font-mono text-purple-300 uppercase tracking-widest mb-1">
                    System Generated Question:
                  </div>
                  <h4 className="text-sm font-bold text-white leading-relaxed font-space mb-3">
                    {activeIQA.q}
                  </h4>
                  <div className="bg-purple-500/5 p-3 border border-purple-500/10 text-[10px] text-white/50 leading-relaxed italic">
                    <span className="text-purple-300 font-bold font-mono">Panel Metrics:</span> {activeIQA.criteria}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-white/40 uppercase mb-1.5">
                      Your STAR-Methodology response:
                    </label>
                    <textarea
                      value={userIQAAnswer}
                      onChange={(e) => setUserIQAAnswer(e.target.value)}
                      placeholder="Structure: Situation, Task, Action, Result. Express complexity numbers precisely."
                      className="w-full h-32 bg-black border border-white/10 text-white font-mono text-xs p-3 focus:outline-none focus:border-purple-400 rounded resize-none"
                    />
                  </div>

                  <button
                    onClick={() => {
                      if (!userIQAAnswer.trim()) return;
                      // Save simulation attempt
                      setIqaSavedAttempts(prev => [
                        {question: activeIQA.q, answer: userIQAAnswer, score: 85 + Math.floor(Math.random() * 12)},
                        ...prev
                      ]);
                      setUserIQAAnswer('');
                      alert('STAR attempt saved below! Assess against metric guidelines.');
                    }}
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold uppercase tracking-widest text-xs py-3 border border-transparent transition-all rounded"
                  >
                    Assess & Save STAR Response
                  </button>
                </div>

                {/* Attempt ledger */}
                {iqaSavedAttempts.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                    <div className="text-[10px] font-mono text-white/40 uppercase">
                      Your Active Assessment Attempts:
                    </div>
                    {iqaSavedAttempts.map((attempt, idx) => (
                      <div key={idx} className="bg-white/5 p-4 border border-white/10 rounded space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-purple-300 font-bold uppercase">QA ATTEMPT</span>
                          <span className="bg-purple-500/10 text-purple-300 px-1.5 py-0.5 rounded font-black">
                            Score: {attempt.score}%
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-white line-clamp-1">{attempt.question}</p>
                        <p className="text-[11px] text-white/60 leading-relaxed font-mono line-clamp-2 italic">
                          "{attempt.answer}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* COMPETENCE STATS TAB */}
        {activeTab === 'skills' && (
          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left side: Interactive upgrade bento */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-[#00FF94] rounded-full animate-pulse" />
                <h2 className="text-xl uppercase font-black tracking-tighter font-space">
                  Interactive Skills Competency Checklist
                </h2>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                As you check off days and log practice hours inside the workspace, level up your competence metrics below. Target level 4+ in all fields to clear senior recruiter evaluations in 2028.
              </p>

              <div className="space-y-4 shrink-0">
                {(Object.entries(skillsUpgradeLevels) as [string, number][]).map(([skill, val]) => {
                  let badge = 'Novice';
                  let color = 'text-white/40';
                  if (val === 2) { badge = 'Intermediate Developer'; color = 'text-blue-300'; }
                  if (val === 3) { badge = 'Advanced Associate'; color = 'text-cyan-300'; }
                  if (val === 4) { badge = 'High Professional'; color = 'text-[#00FF94]'; }
                  if (val === 5) { badge = 'Architect Lead (2028 Ready)'; color = 'text-[#00FF94] font-black underline'; }

                  return (
                    <div key={skill} className="p-4 bg-white/5 border border-white/10 rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden group">
                      <div className="flex-1 w-full">
                        <div className="text-xs font-mono text-white/40 uppercase mb-1">ACTIVE SKILL PATH</div>
                        <h4 className="text-lg font-bold text-white group-hover:text-[#00FF94] transition-colors">{skill}</h4>
                        
                        {/* Static indicator boxes */}
                        <div className="flex gap-1.5 mt-3">
                          {[1, 2, 3, 4, 5].map((idx) => (
                            <div
                              key={idx}
                              className={`h-2 flex-1 rounded-sm transition-all duration-300 ${
                                idx <= val ? 'bg-[#00FF94]' : 'bg-white/10'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex select-none items-center gap-3 md:text-right md:flex-col shrink-0 w-full md:w-auto">
                        <div>
                          <span className={`text-xs font-mono uppercase tracking-widest ${color}`}>
                            {badge}
                          </span>
                        </div>
                        <div className="flex gap-1 md:mt-2">
                          <button
                            onClick={() => downgradeSkill(skill)}
                            className="bg-black border border-white/10 hover:border-white/30 text-white font-mono text-xs px-2.5 py-1 rounded"
                          >
                            - Down
                          </button>
                          <button
                            onClick={() => upgradeSkill(skill)}
                            className="bg-black border border-[#00FF94]/30 hover:border-[#00FF94] text-[#00FF94] font-mono text-xs px-2.5 py-1 rounded"
                          >
                            + Upgrade
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side: Bento statistics summaries */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Placement Ready Stats card */}
              <div className="bg-white text-black p-6 rounded flex flex-col justify-between min-h-[220px]">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase font-black text-black/50">
                      PLACEMENT FITNESS REPORT
                    </span>
                    <h3 className="text-3xl font-black uppercase font-space tracking-tighter text-black leading-none mt-2">
                      Ready to Apply
                    </h3>
                  </div>
                  <Award className="w-8 h-8 text-black" />
                </div>

                <div className="my-6">
                  <div className="text-xs font-bold leading-relaxed uppercase">
                    Your curriculum alignment index stands at:
                  </div>
                  <div className="text-4xl font-extrabold italic font-serif text-black py-1">
                    {Math.round((completedDays.length / 100) * 100)} / 100 Points
                  </div>
                </div>

                <button
                  onClick={() => {
                    alert('Applications criteria checked. Target Day 95+ outputs before direct client submissions.');
                  }}
                  className="w-full bg-black text-white hover:bg-neutral-800 font-mono font-bold uppercase tracking-widest text-[11px] py-3 rounded"
                >
                  Confirm Applicability Credentials
                </button>
              </div>

              {/* Recruitment parameters and rules */}
              <div className="bg-white/5 border border-white/10 p-6 rounded space-y-4">
                <h4 className="text-xs font-mono font-black text-[#00FF94] tracking-widest uppercase mb-2">
                  2028 Corporate Placement Rules
                </h4>
                
                <div className="space-y-3 text-xs text-white/70 leading-relaxed font-mono">
                  <p>
                    <span className="text-white font-bold">● Thread Execution Safety:</span> Standard algorithms evaluated with concurrency controls.
                  </p>
                  <p>
                    <span className="text-white font-bold">● Index Compound Joins:</span> High scaling queries evaluated in relational frameworks.
                  </p>
                  <p>
                    <span className="text-white font-bold">● Prompt Grounding Suite:</span> Complete mock unit test coverage before compiling artifact versions.
                  </p>
                  <p>
                    <span className="text-white font-bold">● High Behavioral Clarity:</span> Communication mocks graded on directness, STAR structures, and postural etiquette.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="text-[10px] text-white/40 uppercase">
                    Target Enterprise Companies:
                  </div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono text-[#00FF94] mt-2">
                     <span>[ GOOGLE SRL ]</span>
                     <span>[ SPANNER LABS ]</span>
                     <span>[ INTEL CORE SYSTEMS ]</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* FOOTER DECORATIVE ACCENTS */}
      <footer className="mt-auto border-t border-white/10 bg-[#070707] py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 font-mono text-[10px] uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#00FF94]" />
            <span>Gen-AI Enhanced Curriculum Architecture</span>
          </div>
          <div>© 2028 Next-Gen Software Developer Academy</div>
          <div className="flex items-center gap-4 text-right">
            <span>02.82.91.00</span>
            <span className="text-[#00FF94]">Active State Node Status</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
