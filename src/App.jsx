import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Users, LayoutDashboard, Settings, LogOut, 
  Search, Plus, Bell, Shield, DollarSign, FileText, 
  CheckCircle, MapPin, UploadCloud, AlertCircle, Lock,
  Globe, List, Kanban as KanbanIcon, Calendar as CalendarIcon, 
  Clock, BarChart3, ChevronRight, FileSignature, X,
  CheckSquare, History, Sparkles, Zap, Video, MessageSquare, 
  MoreVertical, Filter, XCircle, PauseCircle, Trash2, Pencil, TrendingUp, User,
  Play, Pause, Building, Database, Download, PieChart, UserPlus, Key, Mail
} from 'lucide-react';

// --- MOCK DATA ---
const DEFAULT_STAGES = ["New", "AI Shortlisted", "Screening", "Interview", "Documentation", "Visa Processing", "Offer", "Hired", "On Hold", "Rejected"];
const RESTRICTED_AGENT_STAGES = ["Interview", "Documentation", "Visa Processing", "Offer", "Hired", "On Hold", "Rejected"];

const initialCandidates = [
  { id: "c1", name: "Rajesh Kumar", nationality: "India", role: "Construction Worker", score: 88, stage: "AI Shortlisted", source: "Me", agentCommission: 500, passportExpiry: "2028-05-12", visaStatus: "Pending" },
  { id: "c2", name: "Tariq Ali", nationality: "Pakistan", role: "Heavy Vehicle Driver", score: 92, stage: "Screening", source: "Direct", agentCommission: 0, passportExpiry: "2024-11-01", visaStatus: "Valid", alert: "Passport Expiring Soon" },
  { id: "c3", name: "Mohammed Rahman", nationality: "Bangladesh", role: "Construction Worker", score: 76, stage: "New", source: "Me", agentCommission: 500, passportExpiry: "2029-01-15", visaStatus: "None" },
  { id: "c4", name: "Maria Santos", nationality: "Philippines", role: "Housekeeping", score: 95, stage: "Interview", source: "Direct", agentCommission: 0, passportExpiry: "2027-08-20", visaStatus: "Processing" },
  { id: "c5", name: "Sipho Ndlovu", nationality: "South Africa", role: "Electrician", score: 82, stage: "Documentation", source: "Agent_Partner_2", agentCommission: 0, passportExpiry: "2025-02-10", visaStatus: "Valid" },
  { id: "c7", name: "Imran Khan", nationality: "Pakistan", role: "Machine Operator", score: 89, stage: "Offer", source: "Me", agentCommission: 800, passportExpiry: "2026-06-30", visaStatus: "Valid" },
  { id: "c8", name: "Vikram Singh", nationality: "India", role: "Industrial Electrician", score: 45, stage: "Rejected", source: "Direct", agentCommission: 0, passportExpiry: "2023-01-10", visaStatus: "None", alert: "Passport Expired" },
];

const mockJobs = [
  { id: "j1", title: "Heavy Vehicle Driver", location: "Riyadh, KSA", salary: "2500 SAR", applicants: 45, status: "Active" },
  { id: "j2", title: "Construction Worker", location: "Jeddah, KSA", salary: "1800 SAR", applicants: 112, status: "Active" },
  { id: "j3", title: "Housekeeping Supervisor", location: "Dammam, KSA", salary: "2200 SAR", applicants: 28, status: "Draft" },
  { id: "j4", title: "Industrial Electrician", location: "Jubail, KSA", salary: "3000 SAR", applicants: 64, status: "Active" },
];

const initialAgencies = [
  { id: "a1", name: "Asia Manpower Co.", region: "India", status: "Active", sub: 1240, hired: 310, tier: "Gold (15%)" },
  { id: "a2", name: "Manila Overseas", region: "Philippines", status: "Active", sub: 890, hired: 178, tier: "Silver (10%)" },
  { id: "a3", name: "Global Recruits", region: "Philippines", status: "Suspended", sub: 450, hired: 45, tier: "Silver (10%)" },
  { id: "a4", name: "Desi Talents Ltd.", region: "Bangladesh", status: "Active", sub: 2100, hired: 630, tier: "Platinum (20%)" },
];

const initialInternalUsers = [
  { id: "u1", name: "Sarah Ahmed", email: "sarah@itpl.com", role: "Employer / Recruiter", status: "Active" },
  { id: "u2", name: "Raj Patel", email: "raj@itpl.com", role: "Employer / Recruiter", status: "Active" },
  { id: "u3", name: "Admin SysAuth", email: "admin@itpl.com", role: "System Admin", status: "Active" },
  { id: "u4", name: "Ahmed Al-Fayed", email: "ahmed@itpl.com", role: "HR Manager", status: "Active" }
];

// --- TRANSLATIONS (EN / AR) ---
const t = {
  en: {
    employerPortal: "Employer",
    agentPortal: "Agent",
    adminPortal: "Admin",
    dashboard: "Dashboard",
    pipeline: "ATS Pipeline",
    candidates: "Master Pool",
    jobs: "Jobs Management",
    calendar: "Interviews",
    workflows: "Workflows",
    submitCandidate: "Submit Candidate",
    addCandidate: "Add Candidate",
    adminDashboard: "Platform Overview",
    agencies: "Agencies & Partners",
    userManagement: "User Management",
    compliance: "Global Compliance",
    audit: "System Audit Logs",
    dataManagement: "Data Management",
    analytics: "Analytics & Reports",
    settings: "System Settings",
    signOut: "Sign Out",
    search: "Search...",
    boardView: "Board",
    listView: "List"
  },
  ar: {
    employerPortal: "صاحب العمل",
    agentPortal: "الوكيل",
    adminPortal: "الإدارة",
    dashboard: "لوحة القيادة",
    pipeline: "خط أنابيب التوظيف",
    candidates: "تجمع المرشحين",
    jobs: "إدارة الوظائف",
    calendar: "المقابلات",
    workflows: "سير العمل",
    submitCandidate: "تقديم مرشح",
    addCandidate: "إضافة مرشح",
    adminDashboard: "نظرة عامة على المنصة",
    agencies: "الوكالات والشركاء",
    userManagement: "إدارة المستخدمين",
    compliance: "الامتثال العالمي",
    audit: "سجلات تدقيق النظام",
    dataManagement: "إدارة البيانات",
    analytics: "التحليلات والتقارير",
    settings: "إعدادات النظام",
    signOut: "خروج",
    search: "بحث...",
    boardView: "لوحة",
    listView: "قائمة"
  }
};

export default function ITPLWebPortal() {
  const [role, setRole] = useState(null); // 'employer', 'agent', 'admin'
  const [lang, setLang] = useState('en'); // 'en', 'ar'
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const isRtl = lang === 'ar';

  if (!role) {
    return <LoginScreen setRole={setRole} isRtl={isRtl} lang={lang} setLang={setLang} />;
  }

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`font-sans ${isRtl ? 'rtl' : 'ltr'}`}>
      <Dashboard 
        role={role} 
        setRole={setRole} 
        lang={lang} 
        setLang={setLang} 
        isRtl={isRtl} 
        showToast={showToast} 
      />
      
      {/* Toast Notification System */}
      {toast && (
        <div className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-[100] animate-slide-up`}>
          <div className={`flex items-center px-4 py-3 rounded-lg shadow-xl text-white ${toast.type === 'error' ? 'bg-red-600' : toast.type === 'warning' ? 'bg-amber-600' : 'bg-slate-800'}`}>
            {toast.type === 'error' ? <XCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> : toast.type === 'warning' ? <AlertCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> : <CheckCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" />}
            <span className="font-medium text-sm">{toast.message}</span>
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;900&family=Nothing+You+Could+Do&display=swap');

        .brutalist-title {
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.04em;
          line-height: 1;
        }
        
        .brutalist-body {
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1.5;
        }
        
        .signature-font {
          font-family: 'Nothing You Could Do', cursive;
        }

        .animate-slide-up { animation: slideUp 0.3s ease-out forwards; }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-in { animation: slideIn 0.3s ease-out forwards; }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .rtl .animate-slide-in { animation: slideInRtl 0.3s ease-out forwards; }
        @keyframes slideInRtl { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        
        /* Hide scrollbars globally for cleaner prototype UI */
        ::-webkit-scrollbar {
          display: none;
        }
        * {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}} />
    </div>
  );
}

// ==========================================
// 1. LOGIN & ROLE SELECTOR
// ==========================================
function LoginScreen({ setRole, isRtl, lang, setLang }) {
  const [pendingRole, setPendingRole] = useState(null);

  const roles = [
    { id: 'employer', title: isRtl ? "صاحب العمل / المجند" : "Employer / Recruiter", icon: Briefcase, desc: isRtl ? "الوصول الكامل إلى نظام تتبع المتقدمين، أتمتة العروض، وإدارة المرشحين." : "Full ATS access, offer automation, and global candidate management." },
    { id: 'agent', title: isRtl ? "وكيل التوظيف" : "Recruitment Agent", icon: Users, desc: isRtl ? "تقديم المرشحين، تتبع خط الأنابيب، وعرض العمولات المكتسبة." : "Submit candidates, track pipeline, and view earned commissions." },
    { id: 'admin', title: isRtl ? "مسؤول النظام" : "System Admin", icon: Settings, desc: isRtl ? "إدارة سير العمل العالمي، أذونات الوصول، وقواعد الامتثال." : "Manage global workflows, RBAC permissions, and compliance rules." }
  ];

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // For this prototype, we instantly authorize the selected role on form submit
    setRole(pendingRole.id);
  };

  return (
    <div className="min-h-screen flex flex-col relative font-sans selection:bg-[#00A5A5] selection:text-white overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* --- FULL SCREEN SAUDI ARABIAN BACKGROUND --- */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586724236151-51203b55a805?auto=format&fit=crop&w=2800&q=80')" }}
      ></div>
      
      {/* Deep Blue & Teal Full-Screen Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B3D91]/95 via-[#0B3D91]/85 to-[#00A5A5]/80 backdrop-blur-[3px]"></div>
      
      {/* Subtle geometric dot pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>

      {/* Language Toggle (Top Right/Left) */}
      <div className="absolute top-6 right-6 rtl:left-6 rtl:right-auto z-20">
        <button 
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-full text-sm text-white transition-all shadow-lg"
        >
          <Globe className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 opacity-80" /> 
          <span className="font-bold tracking-wide">{lang === 'en' ? 'عربي' : 'English'}</span>
        </button>
      </div>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-4 py-12">
        
        {/* Welcome Text Content */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center justify-center space-x-3 rtl:space-x-reverse mb-6 animate-slide-in">
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl">
              <Shield className="w-10 h-10 text-[#00A5A5]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-md">
              ITPL
            </h1>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 max-w-3xl text-white leading-tight drop-shadow-sm animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {isRtl ? 'تمكين القوى العاملة العالمية في المملكة' : 'Empowering the Global Workforce in the Kingdom'}
          </h2>
          <p className="text-blue-100 max-w-xl text-lg font-medium opacity-90 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {isRtl ? 'نظام التوظيف الموحد لأصحاب العمل ووكلاء التوظيف، متوافق مع رؤية 2030.' : 'Unified staffing ecosystem for Employers and Recruitment Agents, aligned with Vision 2030.'}
          </p>
        </div>

        {/* Interactive Foreground Section */}
        <div className="w-full flex justify-center pb-8">
          {!pendingRole ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {roles.map(r => (
                <RoleCard 
                  key={r.id}
                  title={r.title} 
                  icon={r.icon} 
                  desc={r.desc}
                  onClick={() => setPendingRole(r)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/40 w-full max-w-md animate-slide-up">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#0B3D91] to-[#00A5A5] rounded-2xl flex items-center justify-center text-white shadow-lg transform -rotate-3">
                  <pendingRole.icon className="w-10 h-10 transform rotate-3" />
                </div>
              </div>
              
              <h3 className="text-2xl font-black text-center text-slate-800 mb-2">
                {isRtl ? 'تسجيل الدخول كـ' : 'Sign In As'} <span className="text-[#0B3D91]">{pendingRole.title}</span>
              </h3>
              <p className="text-center text-sm text-slate-500 mb-8 font-medium">
                {isRtl ? 'أدخل بيانات الاعتماد للمتابعة إلى لوحة التحكم.' : 'Enter your secure credentials to continue.'}
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{isRtl ? 'اسم المستخدم' : 'Username / Email'}</label>
                  <div className="relative">
                    <User className="absolute top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 left-4 rtl:right-4 rtl:left-auto" />
                    <input type="text" required placeholder={isRtl ? 'أدخل اسم المستخدم' : 'e.g. admin@itpl.com'} className="w-full pl-11 pr-4 rtl:pr-11 rtl:pl-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:border-[#0B3D91] focus:ring-2 focus:ring-[#0B3D91]/20 outline-none transition font-medium text-slate-700 shadow-sm" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{isRtl ? 'كلمة المرور' : 'Secure Password'}</label>
                  <div className="relative">
                    <Lock className="absolute top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 left-4 rtl:right-4 rtl:left-auto" />
                    <input type="password" required placeholder="••••••••" className="w-full pl-11 pr-4 rtl:pr-11 rtl:pl-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:border-[#0B3D91] focus:ring-2 focus:ring-[#0B3D91]/20 outline-none transition font-medium text-slate-700 shadow-sm" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm pt-1 pb-3">
                  <label className="flex items-center text-slate-600 cursor-pointer font-medium hover:text-slate-800 transition">
                    <input type="checkbox" className="mr-2 rtl:ml-2 rtl:mr-0 rounded text-[#0B3D91] focus:ring-[#0B3D91] w-4 h-4 cursor-pointer" />
                    {isRtl ? 'تذكرني' : 'Remember me'}
                  </label>
                  <a href="#" className="text-[#00A5A5] hover:text-teal-700 font-bold transition">{isRtl ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}</a>
                </div>
                
                <div className="flex flex-col gap-3">
                  <button type="submit" className="w-full bg-gradient-to-r from-[#0B3D91] to-blue-800 text-white py-3.5 rounded-xl font-bold text-base hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center">
                    {isRtl ? 'تسجيل الدخول الآمن' : 'Secure Login'} <ChevronRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  </button>
                  <button type="button" onClick={() => setPendingRole(null)} className="w-full bg-slate-50 text-slate-600 border border-slate-200 py-3.5 rounded-xl font-bold hover:bg-slate-100 hover:text-slate-800 transition-colors">
                    {isRtl ? 'العودة لاختيار الدور' : 'Back to Role Selection'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Subtle Footer over Dark Background */}
      <div className="relative z-10 w-full text-center pb-6 text-xs text-white/50 font-medium">
        &copy; {new Date().getFullYear()} ITPL Contracting Co. All rights reserved.
      </div>
    </div>
  );
}

function RoleCard({ title, icon: Icon, desc, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white hover:shadow-2xl hover:border-[#00A5A5]/30 cursor-pointer transition-all duration-300 transform hover:-translate-y-2 group flex flex-col items-center text-center relative overflow-hidden"
    >
      {/* Subtle hover background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-teal-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-[#0B3D91] group-hover:bg-gradient-to-br group-hover:from-[#0B3D91] group-hover:to-[#00A5A5] group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
        <Icon className="w-10 h-10 transform group-hover:scale-110 transition-transform duration-500" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[#0B3D91] transition-colors relative z-10">{title}</h3>
      <p className="text-sm text-slate-500 font-medium leading-relaxed relative z-10">{desc}</p>
    </div>
  );
}

// ==========================================
// 2. MAIN DASHBOARD (Unified Layout)
// ==========================================
function Dashboard({ role, setRole, lang, setLang, isRtl, showToast }) {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [jobs, setJobs] = useState(mockJobs);
  const [agencyList, setAgencyList] = useState(initialAgencies);
  const [internalUsers, setInternalUsers] = useState(initialInternalUsers);
  const [activeView, setActiveView] = useState(role === 'admin' ? 'admin_dashboard' : role === 'employer' ? 'dashboard' : 'pipeline'); 
  const [pipelineMode, setPipelineMode] = useState('kanban'); // kanban, list
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  
  // Modals
  const [offerComposerOpen, setOfferComposerOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [isCreatingJob, setIsCreatingJob] = useState(false);
  const [onboardModalOpen, setOnboardModalOpen] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  
  const [stages, setStages] = useState(DEFAULT_STAGES);

  // Workflow Builder State
  const [workflowStages, setWorkflowStages] = useState([...DEFAULT_STAGES]);
  const [draggedIdx, setDraggedIdx] = useState(null);
  const [isAddingStage, setIsAddingStage] = useState(false);
  const [newStageName, setNewStageName] = useState("");
  const [editingStageIdx, setEditingStageIdx] = useState(null);
  const [editStageName, setEditStageName] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("Global Default Workflow");

  // Admin Permissions State
  const [permissions, setPermissions] = useState({
    employer: { offers: true, workflows: true, deleteData: false },
    agent: { directSubmit: false, viewCommissions: true, viewOffers: false }
  });

  // Admin Global System Config State
  const [sysConfig, setSysConfig] = useState({
    mfa: true,
    autoReject: false,
    smsAlerts: true,
    aiThreshold: 75,
  });

  const handlePermissionToggle = (roleGroup, key) => {
    setPermissions(prev => ({
      ...prev,
      [roleGroup]: {
        ...prev[roleGroup],
        [key]: !prev[roleGroup][key]
      }
    }));
    showToast(isRtl ? "تم تحديث الصلاحيات بنجاح!" : "Permissions updated successfully!", "success");
  };

  const handleConfigToggle = (key) => {
    setSysConfig(prev => ({ ...prev, [key]: !prev[key] }));
    showToast(isRtl ? "تم تحديث التكوين بنجاح!" : "Configuration updated successfully!", "success");
  };

  // Dashboard Chart State
  const [trendRange, setTrendRange] = useState('6M');
  const [hoveredData, setHoveredData] = useState(null);
  
  const mockTrends = {
    '6M': [
      { label: 'May', val: 120 }, { label: 'Jun', val: 190 }, { label: 'Jul', val: 160 }, 
      { label: 'Aug', val: 280 }, { label: 'Sep', val: 340 }, { label: 'Oct', val: 482 }
    ],
    '1Y': [
      { label: 'Jan-Feb', val: 150 }, { label: 'Mar-Apr', val: 310 }, { label: 'May-Jun', val: 450 }, 
      { label: 'Jul-Aug', val: 620 }, { label: 'Sep-Oct', val: 890 }, { label: 'Nov-Dec', val: 800 }
    ]
  };
  const activeTrendData = mockTrends[trendRange];
  const maxTrendVal = Math.max(...activeTrendData.map(d => d.val));
  const yAxisMax = Math.ceil(maxTrendVal / 100) * 100 || 100;
  
  const getPt = (idx, val) => ({
    x: (idx / (activeTrendData.length - 1)) * 400,
    y: 100 - (val / yAxisMax) * 100
  });
  
  const pointsStr = activeTrendData.map((d, i) => `${getPt(i, d.val).x},${getPt(i, d.val).y}`).join(' ');

  // Admin Chart State and Math
  const adminMockTrends = {
    '6M': [
      { label: 'May', val: 2100 }, { label: 'Jun', val: 2800 }, { label: 'Jul', val: 2400 },
      { label: 'Aug', val: 3500 }, { label: 'Sep', val: 4200 }, { label: 'Oct', val: 5120 }
    ],
    '1Y': [
      { label: 'Jan-Feb', val: 3200 }, { label: 'Mar-Apr', val: 4100 }, { label: 'May-Jun', val: 4900 },
      { label: 'Jul-Aug', val: 5900 }, { label: 'Sep-Oct', val: 9320 }, { label: 'Nov-Dec', val: 8500 }
    ]
  };
  const adminActiveTrendData = adminMockTrends[trendRange];
  const adminMaxTrendVal = Math.max(...adminActiveTrendData.map(d => d.val));
  const adminYAxisMax = Math.ceil(adminMaxTrendVal / 1000) * 1000 || 1000;

  const getAdminPt = (idx, val) => ({
    x: (idx / (adminActiveTrendData.length - 1)) * 400,
    y: 100 - (val / adminYAxisMax) * 100
  });

  const adminPointsStr = adminActiveTrendData.map((d, i) => `${getAdminPt(i, d.val).x},${getAdminPt(i, d.val).y}`).join(' ');

  const isAgent = role === 'agent';
  const isEmployer = role === 'employer';
  const isAdmin = role === 'admin';

  const strings = t[lang];

  // Filter candidates based on role
  const visibleCandidates = isAgent 
    ? candidates.filter(c => c.source === 'Me') 
    : candidates;

  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("candidateId", id);
  };

  const updateCandidateStage = (id, newStage) => {
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, stage: newStage } : c));
    
    if (newStage === 'Rejected') showToast(`Candidate marked as Rejected.`, 'error');
    else if (newStage === 'On Hold') showToast(`Candidate put On Hold.`, 'warning');
    else showToast(`Candidate moved to ${newStage}`);
  };

  const handleDrop = (e, stage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("candidateId");
    
    // RBAC: Agents cannot move candidates past "Screening"
    if (isAgent && RESTRICTED_AGENT_STAGES.includes(stage)) {
      showToast(isRtl ? "تم الرفض: لا يمكن للوكلاء التقدم بالمرشحين بعد مرحلة الفرز." : "Permission Denied: Agents cannot progress candidates beyond the Screening stage.", "error");
      return;
    }

    updateCandidateStage(id, stage);
    
    // Auto-open offer composer if moved to Offer by Employer
    if (stage === 'Offer' && isEmployer) {
      const cand = candidates.find(c => c.id === id);
      setSelectedCandidate({...cand, stage});
      setOfferComposerOpen(true);
    }
  };

  const handleAddCandidate = (newCandidate) => {
    setCandidates([{ ...newCandidate, id: `c${Date.now()}` }, ...candidates]);
    setActiveView('pipeline');
    showToast(isRtl ? "تمت إضافة المرشح بنجاح!" : "Candidate profile created and added successfully!", "success");
  };

  const handleSendOffer = (candidateId) => {
    updateCandidateStage(candidateId, 'Offer');
    setOfferComposerOpen(false);
    setSelectedCandidate(null);
    showToast("Offer letter generated and sent via Email & App!", "success");
  };

  const handleScheduleInterview = (candidateId) => {
    updateCandidateStage(candidateId, 'Interview');
    setScheduleModalOpen(false);
    setSelectedCandidate(null);
    showToast(isRtl ? "تمت جدولة المقابلة وإرسال الدعوة!" : "Interview scheduled and invitation sent!", "success");
  };

  const toggleAgencyStatus = (id) => {
    setAgencyList(prev => prev.map(a => {
      if (a.id === id) {
        const newStatus = a.status === 'Active' ? 'Suspended' : 'Active';
        showToast(`Agency ${newStatus === 'Active' ? 'Activated' : 'Suspended'} successfully!`, newStatus === 'Active' ? 'success' : 'warning');
        return { ...a, status: newStatus };
      }
      return a;
    }));
  };

  const deleteAgency = (id) => {
    setAgencyList(prev => prev.filter(a => a.id !== id));
    showToast("Agency deleted permanently.", "error");
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden">
      
      {/* SIDEBAR */}
      <div className="w-64 bg-[#0B3D91] text-white flex flex-col flex-shrink-0 z-20">
        <div className="p-6 flex items-center space-x-3 rtl:space-x-reverse">
          <Shield className="w-8 h-8 text-[#00A5A5]" />
          <h2 className="text-2xl font-bold tracking-tight">ITPL</h2>
        </div>
        
        <div className="px-6 py-2 mb-4">
          <div className="bg-white/10 rounded-lg p-3 border border-white/20">
            <p className="text-xs text-blue-200 uppercase tracking-wider mb-1">{isRtl ? 'تم تسجيل الدخول كـ' : 'Logged in as'}</p>
            <p className="font-bold flex items-center text-sm">
              {isAdmin ? <Shield className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]"/> : isEmployer ? <Briefcase className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]"/> : <Users className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]"/>}
              {isAdmin ? strings.adminPortal : isEmployer ? strings.employerPortal : strings.agentPortal}
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {/* Admin Navigation */}
          {isAdmin && (
            <>
              <SidebarItem icon={BarChart3} label={strings.adminDashboard} active={activeView === 'admin_dashboard'} onClick={() => setActiveView('admin_dashboard')} isRtl={isRtl} />
              <SidebarItem icon={PieChart} label={strings.analytics} active={activeView === 'analytics'} onClick={() => setActiveView('analytics')} isRtl={isRtl} />
              <SidebarItem icon={Users} label={strings.agencies} active={activeView === 'agencies'} onClick={() => setActiveView('agencies')} isRtl={isRtl} />
              <SidebarItem icon={User} label={strings.userManagement} active={activeView === 'user_management'} onClick={() => setActiveView('user_management')} isRtl={isRtl} />
              <SidebarItem icon={CheckSquare} label={strings.compliance} active={activeView === 'compliance'} onClick={() => setActiveView('compliance')} isRtl={isRtl} />
              <SidebarItem icon={History} label={strings.audit} active={activeView === 'audit'} onClick={() => setActiveView('audit')} isRtl={isRtl} />
              <SidebarItem icon={Database} label={strings.dataManagement} active={activeView === 'data_management'} onClick={() => setActiveView('data_management')} isRtl={isRtl} />
              <SidebarItem icon={Settings} label={strings.settings} active={activeView === 'settings'} onClick={() => setActiveView('settings')} isRtl={isRtl} />
            </>
          )}

          {/* Employer / Agent Navigation */}
          {!isAdmin && (
            <>
              {isEmployer ? (
                <>
                  <SidebarItem icon={BarChart3} label={strings.dashboard} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} isRtl={isRtl} />
                  <SidebarItem icon={LayoutDashboard} label={strings.pipeline} active={activeView === 'pipeline'} onClick={() => setActiveView('pipeline')} isRtl={isRtl} />
                  <SidebarItem icon={Briefcase} label={strings.jobs} active={activeView === 'jobs'} onClick={() => setActiveView('jobs')} isRtl={isRtl} />
                  <SidebarItem icon={Plus} label={strings.addCandidate} active={activeView === 'add_candidate'} onClick={() => setActiveView('add_candidate')} isRtl={isRtl} />
                  <SidebarItem icon={Users} label={strings.candidates} active={activeView === 'candidates'} onClick={() => setActiveView('candidates')} isRtl={isRtl} />
                  <SidebarItem icon={CalendarIcon} label={strings.calendar} active={activeView === 'calendar'} onClick={() => setActiveView('calendar')} isRtl={isRtl} />
                  <SidebarItem icon={Settings} label={strings.workflows} active={activeView === 'workflows'} onClick={() => setActiveView('workflows')} isRtl={isRtl} />
                  <SidebarItem icon={Database} label={strings.dataManagement} active={activeView === 'data_management'} onClick={() => setActiveView('data_management')} isRtl={isRtl} />
                </>
              ) : (
                <>
                  <SidebarItem icon={LayoutDashboard} label={strings.pipeline} active={activeView === 'pipeline'} onClick={() => setActiveView('pipeline')} isRtl={isRtl} />
                  <SidebarItem icon={Plus} label={strings.submitCandidate} active={activeView === 'add_candidate'} onClick={() => setActiveView('add_candidate')} isRtl={isRtl} />
                  <SidebarItem icon={Users} label={strings.candidates} active={activeView === 'candidates'} onClick={() => setActiveView('candidates')} isRtl={isRtl} />
                  <SidebarItem icon={Database} label={strings.dataManagement} active={activeView === 'data_management'} onClick={() => setActiveView('data_management')} isRtl={isRtl} />
                </>
              )}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={() => setRole(null)} className="flex items-center text-sm text-blue-200 hover:text-white transition w-full px-4 py-2 hover:bg-white/5 rounded-lg">
            <LogOut className="w-4 h-4 mr-3 rtl:ml-3 rtl:mr-0" /> {strings.signOut}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-8 shadow-sm flex-shrink-0 z-10">
          <h2 className="text-xl font-bold text-slate-800">
            {activeView === 'dashboard' && strings.dashboard}
            {activeView === 'admin_dashboard' && strings.adminDashboard}
            {activeView === 'analytics' && strings.analytics}
            {activeView === 'agencies' && strings.agencies}
            {activeView === 'user_management' && strings.userManagement}
            {activeView === 'compliance' && strings.compliance}
            {activeView === 'audit' && strings.audit}
            {activeView === 'data_management' && strings.dataManagement}
            {activeView === 'settings' && strings.settings}
            {activeView === 'pipeline' && strings.pipeline}
            {activeView === 'jobs' && strings.jobs}
            {activeView === 'add_candidate' && isEmployer && strings.addCandidate}
            {activeView === 'add_candidate' && !isEmployer && strings.submitCandidate}
            {activeView === 'candidates' && strings.candidates}
            {activeView === 'calendar' && strings.calendar}
            {activeView === 'workflows' && strings.workflows}
          </h2>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="text-slate-400 hover:text-[#0B3D91] flex items-center text-sm font-medium mr-4 rtl:ml-4 rtl:mr-0"
            >
              <Globe className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" /> {lang === 'en' ? <span className="text-green-600 font-bold">AR</span> : 'EN'}
            </button>
            <div className="relative hidden md:block">
              <Search className={`w-4 h-4 absolute top-1/2 transform -translate-y-1/2 text-slate-400 ${isRtl ? 'right-3' : 'left-3'}`} />
              <input type="text" placeholder={strings.search} className={`py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#00A5A5] outline-none w-64 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'}`} />
            </div>
            <button className="p-2 text-slate-400 hover:text-[#0B3D91] relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content Views */}
        <div className="flex-1 overflow-auto p-6 relative">
          
          {/* 0. SYSTEM ADMIN DASHBOARD & VIEWS */}
          {activeView === 'admin_dashboard' && isAdmin && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard title="Total Agencies" value="24" icon={Globe} trend="+2 Onboarded" trendUp={true} />
                <KPICard title="Total Candidates" value="14,208" icon={Users} color="text-[#00A5A5]" trend="+1,240 M/M" trendUp={true} />
                <KPICard title="System Health" value="99.9%" icon={Shield} color="text-green-600" trend="Stable" trendUp={true} />
                <KPICard title="Flagged Compliance" value="89" icon={AlertCircle} color="text-red-500" trend="-12 Cases" trendUp={true} />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Line Graph: Global Submission Trends */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-bold text-lg flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> Global Submission Trends
                    </h3>
                    <select
                      value={trendRange}
                      onChange={(e) => setTrendRange(e.target.value)}
                      className="text-sm border border-slate-200 rounded-md px-3 py-1.5 bg-slate-50 text-slate-600 outline-none focus:border-[#0B3D91] shadow-sm cursor-pointer"
                    >
                      <option value="6M">Last 6 Months</option>
                      <option value="1Y">This Year</option>
                    </select>
                  </div>

                  <div className="relative flex-1 w-full min-h-[200px]">
                    {/* Y Axis */}
                    <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-slate-400 font-mono pb-8 rtl:right-0 rtl:left-auto text-right rtl:text-left pr-2 rtl:pl-2">
                      <span>{adminYAxisMax}</span><span>{adminYAxisMax / 2}</span><span>0</span>
                    </div>

                    {/* Chart Area */}
                    <div className="ml-10 rtl:mr-10 rtl:ml-0 h-full relative" onMouseLeave={() => setHoveredData(null)}>
                      {/* Grid Lines */}
                      <div className="absolute inset-0 flex flex-col justify-between pb-8">
                        <div className="w-full border-b border-dashed border-slate-200"></div>
                        <div className="w-full border-b border-dashed border-slate-200"></div>
                        <div className="w-full border-b border-slate-300"></div>
                      </div>

                      {/* SVG Line & Area Graph */}
                      <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-[calc(100%-2rem)] overflow-visible">
                        <defs>
                          <linearGradient id="adminLineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00A5A5" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#00A5A5" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Area */}
                        <polygon points={`0,100 ${adminPointsStr} 400,100`} fill="url(#adminLineGrad)" />
                        {/* Line */}
                        <polyline points={adminPointsStr} fill="none" stroke="#00A5A5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                        {/* Data Points */}
                        {adminActiveTrendData.map((d, i) => {
                          const pt = getAdminPt(i, d.val);
                          const isHovered = hoveredData?.index === i && hoveredData?.admin;
                          return (
                            <circle
                              key={i}
                              cx={pt.x}
                              cy={pt.y}
                              r={isHovered ? "6" : "4"}
                              fill="white"
                              stroke={isHovered ? "#0B3D91" : "#00A5A5"}
                              strokeWidth={isHovered ? "3" : "2"}
                              className="transition-all cursor-pointer hover:stroke-[#0B3D91]"
                              onMouseEnter={() => setHoveredData({ index: i, val: d.val, x: pt.x, y: pt.y, admin: true })}
                            />
                          );
                        })}
                      </svg>

                      {/* HTML Tooltip Overlay */}
                      {hoveredData && hoveredData.admin && (
                        <div
                          className="absolute bg-[#0B3D91] text-white text-[10px] font-bold py-1.5 px-2.5 rounded shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-[150%] transition-all z-10 whitespace-nowrap"
                          style={{
                            left: `${(hoveredData.x / 400) * 100}%`,
                            top: `${hoveredData.y}%`
                          }}
                        >
                          {hoveredData.val.toLocaleString()} Submissions
                          {/* Downward pointing triangle for the tooltip */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#0B3D91]"></div>
                        </div>
                      )}

                      {/* X Axis */}
                      <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-slate-400 font-mono translate-y-8 px-1">
                        {adminActiveTrendData.map((d, i) => (
                          <span key={i} className={i === adminActiveTrendData.length - 1 ? "font-bold text-[#00A5A5]" : ""}>
                            {d.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Global Compliance Health */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                  <h3 className="font-bold text-lg mb-6 flex items-center"><CheckSquare className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> Compliance Health</h3>
                  <div className="flex-1 flex flex-col justify-center space-y-5 py-2">
                    {[
                      { label: 'Fully Verified', val: 78, count: '11,082', color: 'bg-green-500' },
                      { label: 'Pending Docs', val: 12, count: '1,705', color: 'bg-blue-400' },
                      { label: 'Expiring Soon', val: 7, count: '994', color: 'bg-amber-500' },
                      { label: 'Critical / Expired', val: 3, count: '427', color: 'bg-red-500' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center group cursor-pointer">
                        <div className="w-24 shrink-0 flex flex-col mr-3 rtl:ml-3 rtl:mr-0">
                          <span className="text-xs font-bold text-slate-700 truncate">{item.label}</span>
                          <span className="text-[10px] text-slate-400">{item.count}</span>
                        </div>
                        <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex rtl:justify-end">
                          <div
                            className={`h-full rounded-full ${item.color} transition-all duration-700 ease-out opacity-80 group-hover:opacity-100`}
                            style={{ width: `${item.val}%` }}
                          ></div>
                        </div>
                        <div className="w-8 shrink-0 text-right rtl:text-left text-xs font-bold text-slate-600 ml-3 rtl:mr-3 rtl:ml-0">
                          {item.val}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> Regional Sourcing Volume</h3>
                  <div className="space-y-4">
                    {[
                      { region: "India (South Asia)", volume: "45%", count: "6,393" },
                      { region: "Philippines (SE Asia)", volume: "30%", count: "4,262" },
                      { region: "Pakistan (South Asia)", volume: "15%", count: "2,131" },
                      { region: "Others", volume: "10%", count: "1,422" }
                    ].map((stat, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-slate-700">{stat.region}</span>
                          <span className="text-slate-500">{stat.count}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className="bg-[#00A5A5] h-2 rounded-full" style={{ width: stat.volume }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center"><Shield className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-amber-500" /> Security & Alert Center</h3>
                  <div className="space-y-3">
                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg flex items-start">
                      <AlertCircle className="w-5 h-5 text-amber-600 mr-3 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-amber-900 text-sm">Expired Agency License</p>
                        <p className="text-amber-700 text-xs mt-1">"Global Recruits Manila" has an expired operation license. Automated candidate submissions have been suspended.</p>
                      </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg flex items-start">
                      <Settings className="w-5 h-5 text-[#0B3D91] mr-3 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#0B3D91] text-sm">System Update Scheduled</p>
                        <p className="text-blue-700 text-xs mt-1">AI Parsing engine v2.4 rollout scheduled for Sunday at 02:00 AM AST.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 0.1. ADMIN ANALYTICS & REPORTS */}
          {activeView === 'analytics' && isAdmin && (
            <div className="space-y-6 animate-slide-in">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="font-bold text-xl text-[#0B3D91] flex items-center">
                    <PieChart className="w-6 h-6 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> 
                    {isRtl ? 'التحليلات الشاملة والتقارير' : 'Global Analytics & Reports'}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {isRtl ? 'اعرض مقاييس الأداء وقم بتصدير التقارير المخصصة.' : 'Visualize platform performance metrics and export custom operational reports.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-slate-100 rounded-lg p-1 flex">
                    <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-sm font-medium text-[#0B3D91]">30 Days</button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-slate-500 hover:text-slate-700">Q3 2024</button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-slate-500 hover:text-slate-700">YTD</button>
                  </div>
                  <button onClick={() => showToast('Generating comprehensive Excel report...', 'success')} className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-100 transition flex items-center">
                    <Download className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Export Excel
                  </button>
                  <button onClick={() => showToast('Compiling Analytics PDF...', 'success')} className="bg-red-50 text-red-700 border border-red-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition flex items-center">
                    <FileText className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Export PDF
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Agency Conversion Performance */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h4 className="font-bold text-slate-800 mb-6 flex items-center">
                    <Building className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> 
                    {isRtl ? 'أداء الوكالات (معدل التوظيف)' : 'Agency Conversion Performance'}
                  </h4>
                  <div className="space-y-5">
                    {agencyList.map(ag => {
                      const rate = ag.sub > 0 ? Math.round((ag.hired / ag.sub) * 100) : 0;
                      return (
                        <div key={ag.id} className="group">
                          <div className="flex justify-between text-sm mb-1.5">
                            <span className="font-bold text-slate-700 group-hover:text-[#0B3D91] transition">{ag.name}</span>
                            <span className="text-slate-500 font-medium">
                              <span className={rate >= 20 ? 'text-green-600 font-bold' : rate >= 10 ? 'text-amber-500 font-bold' : ''}>{rate}%</span> ({ag.hired}/{ag.sub})
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex rtl:justify-end">
                            <div className={`h-full rounded-full transition-all duration-700 ease-out ${rate >= 20 ? 'bg-[#00A5A5]' : rate >= 10 ? 'bg-[#0B3D91]' : 'bg-slate-400'}`} style={{ width: `${rate}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Global Role Distribution */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
                  <h4 className="font-bold text-slate-800 mb-6 flex items-center">
                    <Briefcase className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> 
                    {isRtl ? 'توزيع المرشحين حسب الوظيفة' : 'Global Candidate Distribution'}
                  </h4>
                  <div className="flex items-end h-56 space-x-3 rtl:space-x-reverse mt-auto border-b border-slate-100 pb-2">
                    {[
                      { label: 'Const. Workers', val: 4200 },
                      { label: 'Heavy Drivers', val: 3100 },
                      { label: 'Electricians', val: 1850 },
                      { label: 'Housekeeping', val: 2400 },
                      { label: 'Machine Ops', val: 1100 }
                    ].map((role, idx) => {
                      const max = 5000;
                      const height = (role.val / max) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end">
                          <div className="w-full max-w-[40px] md:max-w-[60px] bg-blue-100 rounded-t-md relative group-hover:bg-blue-200 transition-all flex flex-col justify-start" style={{ height: `${height}%` }}>
                            <div className="w-full bg-[#0B3D91] rounded-t-md" style={{ height: '4px' }}></div>
                            <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-700 bg-white shadow-sm border border-slate-100 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                              {role.val.toLocaleString()}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 mt-2 text-center truncate w-full px-1">{role.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Exportable Data Summary Table */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <h4 className="font-bold text-slate-800">Quick Export Summary</h4>
                    <button className="text-[#0B3D91] text-sm font-medium hover:underline">View All Records &rarr;</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                      <thead className="bg-white text-xs uppercase text-slate-400 font-semibold border-b border-slate-100">
                        <tr>
                          <th className="px-6 py-3">Metric</th>
                          <th className="px-6 py-3">Current Value</th>
                          <th className="px-6 py-3">Previous Period</th>
                          <th className="px-6 py-3 text-right">Trend</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 font-medium">Total Active Pipeline Candidates</td>
                          <td className="px-6 py-3 font-bold text-slate-800">14,208</td>
                          <td className="px-6 py-3">12,968</td>
                          <td className="px-6 py-3 text-right text-green-600 font-bold flex items-center justify-end"><TrendingUp className="w-3 h-3 mr-1" /> +9.5%</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 font-medium">Average Time-to-Hire</td>
                          <td className="px-6 py-3 font-bold text-slate-800">18 Days</td>
                          <td className="px-6 py-3">21 Days</td>
                          <td className="px-6 py-3 text-right text-green-600 font-bold flex items-center justify-end"><TrendingUp className="w-3 h-3 mr-1" /> -14.2%</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 font-medium">AI Auto-Shortlist Rate</td>
                          <td className="px-6 py-3 font-bold text-slate-800">64.5%</td>
                          <td className="px-6 py-3">60.2%</td>
                          <td className="px-6 py-3 text-right text-green-600 font-bold flex items-center justify-end"><TrendingUp className="w-3 h-3 mr-1" /> +4.3%</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 font-medium">Compliance Failure Rate (Auto-Rejected)</td>
                          <td className="px-6 py-3 font-bold text-slate-800">8.2%</td>
                          <td className="px-6 py-3">6.1%</td>
                          <td className="px-6 py-3 text-right text-red-500 font-bold flex items-center justify-end"><TrendingUp className="w-3 h-3 mr-1 rotate-180" /> +2.1%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 0.2. ADMIN SETTINGS & RBAC */}
          {activeView === 'settings' && isAdmin && (
            <div className="max-w-4xl mx-auto space-y-6 animate-slide-in">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 bg-slate-50">
                  <h3 className="font-bold text-lg text-[#0B3D91] flex items-center">
                    <Lock className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> 
                    {isRtl ? 'التحكم في الوصول والصلاحيات' : 'Role-Based Access Control (RBAC)'}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {isRtl ? 'تكوين الإجراءات المسموح بها للمجندين ووكالات التوظيف.' : 'Configure permitted actions and features for Employers and Recruitment Agencies.'}
                  </p>
                </div>
                
                <div className="p-6 space-y-8">
                  {/* Employer Permissions */}
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-2">
                      <Briefcase className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> 
                      {isRtl ? 'صلاحيات صاحب العمل / المجند' : 'Employer / Recruiter Permissions'}
                    </h4>
                    <div className="space-y-4">
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'إنشاء خطابات العروض' : 'Generate Offer Letters'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح لأصحاب العمل بأتمتة وإرسال عروض التوظيف.' : 'Allow employers to automate and send employment offers directly.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('employer', 'offers')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.employer.offers ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.employer.offers ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'تعديل مسارات التوظيف (Workflows)' : 'Modify ATS Workflows'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح لأصحاب العمل بإضافة أو إزالة مراحل من لوحة المتابعة.' : 'Allow employers to add or remove custom stages from the Kanban board.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('employer', 'workflows')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.employer.workflows ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.employer.workflows ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'الحذف النهائي للمرشحين' : 'Permanent Deletion of Candidates'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح بحذف بيانات المرشح من قاعدة البيانات بدلاً من رفضه.' : 'Allow hard deletion of candidate data instead of standard ATS rejection.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('employer', 'deleteData')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.employer.deleteData ? 'bg-red-500' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.employer.deleteData ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Agent Permissions */}
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-2">
                      <Users className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> 
                      {isRtl ? 'صلاحيات وكالات التوظيف' : 'Agent / Partner Permissions'}
                    </h4>
                    <div className="space-y-4">
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'تخطي الفرز الآلي' : 'Bypass AI Screening'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح للوكلاء بتقديم المرشحين مباشرة إلى مرحلة المقابلة.' : 'Allow agents to push candidates directly to "Interview" stage, bypassing initial screening.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('agent', 'directSubmit')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.agent.directSubmit ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.agent.directSubmit ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'عرض لوحة العمولات' : 'View Commission Dashboard'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح للوكلاء برؤية إحصاءات العمولات المكتسبة والمتوقعة.' : 'Allow agents to see earned and estimated financial commissions for hired candidates.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('agent', 'viewCommissions')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.agent.viewCommissions ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.agent.viewCommissions ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-slate-800">{isRtl ? 'عرض تفاصيل العروض المكتملة' : 'View Employer Offer Details'}</p>
                          <p className="text-xs text-slate-500">{isRtl ? 'السماح للوكلاء بعرض الراتب الدقيق وتفاصيل العقد للمرشحين المعتمدين.' : 'Allow agents to read exact salary and contract terms on finalized offer letters.'}</p>
                        </div>
                        <div onClick={() => handlePermissionToggle('agent', 'viewOffers')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${permissions.agent.viewOffers ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${permissions.agent.viewOffers ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'agencies' && isAdmin && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="font-bold text-lg text-[#0B3D91]">Recruitment Partners</h3>
                  <p className="text-sm text-slate-500">Manage external agencies, limits, and statuses.</p>
                </div>
                <button onClick={() => setOnboardModalOpen(true)} className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center">
                  <Plus className="w-4 h-4 mr-2" /> Onboard Agency
                </button>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Agency Name</th>
                      <th className="px-6 py-4">Region</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-center">Submissions</th>
                      <th className="px-6 py-4 text-center">Employed Rate</th>
                      <th className="px-6 py-4">Commission Tier</th>
                      <th className="px-6 py-4 text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {agencyList.map((agency) => {
                      const employedRate = agency.sub > 0 ? Math.round((agency.hired / agency.sub) * 100) : 0;
                      return (
                        <tr key={agency.id} className="hover:bg-slate-50 transition">
                          <td className="px-6 py-4 font-bold text-slate-800">{agency.name}</td>
                          <td className="px-6 py-4">{agency.region}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold flex w-max items-center ${agency.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {agency.status === 'Active' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                              {agency.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-center">{agency.sub.toLocaleString()}</td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex flex-col items-center">
                              <span className={`font-bold ${employedRate >= 20 ? 'text-green-600' : employedRate >= 10 ? 'text-amber-500' : 'text-slate-600'}`}>
                                {employedRate}%
                              </span>
                              <span className="text-[10px] text-slate-400">{agency.hired} Hired</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-[#0B3D91] font-semibold">{agency.tier}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                              <button 
                                onClick={() => toggleAgencyStatus(agency.id)}
                                title={agency.status === 'Active' ? "Suspend Agency" : "Activate Agency"}
                                className={`p-2 rounded-md transition ${agency.status === 'Active' ? 'text-amber-500 hover:bg-amber-50' : 'text-green-500 hover:bg-green-50'}`}
                              >
                                {agency.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                              </button>
                              <button 
                                onClick={() => deleteAgency(agency.id)}
                                title="Deboard/Delete Agency"
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {agencyList.length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                          No agencies registered. Click "Onboard Agency" to add one.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 0.1.5 USER MANAGEMENT (INTERNAL EMPLOYEES) */}
          {activeView === 'user_management' && isAdmin && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="font-bold text-lg text-[#0B3D91]">{isRtl ? 'إدارة المستخدمين الداخليين' : 'Internal User Management'}</h3>
                  <p className="text-sm text-slate-500">{isRtl ? 'إضافة موظفين، وتعيين الأدوار (RBAC)، وإنشاء بيانات الاعتماد.' : 'Add employees, assign RBAC roles, and auto-generate credentials.'}</p>
                </div>
                <button onClick={() => setUserModalOpen(true)} className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center">
                  <UserPlus className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'إضافة موظف' : 'Add Employee'}
                </button>
              </div>
              <div className="overflow-x-auto flex-1 custom-scrollbar">
                <table className="w-full text-left text-sm text-slate-600 whitespace-nowrap">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Employee Name</th>
                      <th className="px-6 py-4">Email Address</th>
                      <th className="px-6 py-4">Assigned Role (RBAC)</th>
                      <th className="px-6 py-4">Account Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {internalUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 font-bold text-slate-800 flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center font-bold mr-3 rtl:ml-3 rtl:mr-0 shrink-0">
                            {u.name.charAt(0)}
                          </div>
                          {u.name}
                        </td>
                        <td className="px-6 py-4">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className="bg-slate-100 px-2.5 py-1 rounded text-xs font-bold text-slate-600 border border-slate-200">
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold flex w-max items-center ${u.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {u.status === 'Active' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                            {u.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                            <button title="Reset Password" onClick={() => showToast("Password reset link sent to user's email.", "success")} className="p-2 text-slate-400 hover:text-[#0B3D91] hover:bg-blue-50 rounded-md transition">
                              <Key className="w-4 h-4" />
                            </button>
                            <button title={u.status === 'Active' ? "Disable User" : "Enable User"} onClick={() => {
                              setInternalUsers(internalUsers.map(user => user.id === u.id ? {...user, status: user.status === 'Active' ? 'Disabled' : 'Active'} : user));
                              showToast(`User account ${u.status === 'Active' ? 'disabled' : 'enabled'}.`, u.status === 'Active' ? 'warning' : 'success');
                            }} className={`p-2 rounded-md transition ${u.status === 'Active' ? 'text-amber-500 hover:bg-amber-50' : 'text-green-500 hover:bg-green-50'}`}>
                              {u.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            </button>
                            <button title="Purge Employee (Resigned)" onClick={() => {
                              setInternalUsers(internalUsers.filter(user => user.id !== u.id));
                              showToast("Employee record permanently purged.", "error");
                            }} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeView === 'compliance' && isAdmin && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 bg-slate-50">
                  <h3 className="font-bold text-lg text-[#0B3D91] flex items-center"><Shield className="w-5 h-5 mr-2 text-[#00A5A5]" /> Global Compliance Engine</h3>
                  <p className="text-sm text-slate-500">Configure automated checks that block candidates from entering specific ATS stages.</p>
                </div>
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                    <div>
                      <h4 className="font-bold text-slate-800">Passport Expiry Policy</h4>
                      <p className="text-sm text-slate-500">Automatically flag passports expiring within the specified months.</p>
                    </div>
                    <select className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium">
                      <option>6 Months (Standard)</option>
                      <option>12 Months</option>
                      <option>Off</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                    <div>
                      <h4 className="font-bold text-slate-800">GAMCA Medical Verification</h4>
                      <p className="text-sm text-slate-500">Require verified GAMCA medical documents before moving to "Visa Processing" stage for KSA & GCC jobs.</p>
                    </div>
                    <div className="w-12 h-6 bg-[#00A5A5] rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800">Agent Submission Quotas</h4>
                      <p className="text-sm text-slate-500">Enforce maximum candidate submissions per active agency per month.</p>
                    </div>
                    <div className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-red-200 shadow-sm flex items-start">
                <AlertCircle className="w-6 h-6 text-red-500 mr-4 shrink-0" />
                <div>
                  <h4 className="font-bold text-red-800">System Danger Zone</h4>
                  <p className="text-sm text-red-600 mt-1 mb-3">Actions here affect the entire database. Only execute if strictly necessary.</p>
                  <button className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition">Purge Rejected Candidates (Older than 2 Years)</button>
                </div>
              </div>
            </div>
          )}

          {activeView === 'audit' && isAdmin && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-50 gap-4 shrink-0">
                <div>
                  <h3 className="font-bold text-lg text-[#0B3D91] flex items-center">
                    <History className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> System Audit Logs
                  </h3>
                  <p className="text-sm text-slate-500">Immutable record of system activities, authentications, and data mutations.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-64">
                    <Search className={`w-4 h-4 absolute top-1/2 transform -translate-y-1/2 text-slate-400 ${isRtl ? 'right-3' : 'left-3'}`} />
                    <input type="text" placeholder="Search by user, IP, or event..." className={`w-full py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00A5A5] outline-none ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'}`} />
                  </div>
                  <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm flex items-center shrink-0">
                    <Filter className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Filter
                  </button>
                  <button className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center shrink-0">
                    Export CSV
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto flex-1 custom-scrollbar">
                <table className="w-full text-left text-sm text-slate-600 whitespace-nowrap">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200 sticky top-0 shadow-sm z-10">
                    <tr>
                      <th className="px-6 py-4">Timestamp (AST)</th>
                      <th className="px-6 py-4">Actor / User</th>
                      <th className="px-6 py-4">Event Category</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { id: "log1", time: "2024-10-14 14:32:01", user: "Admin (SysAuth)", action: "Security", detail: "Updated Global Compliance: Passport Expiry set to 6 Months", status: "Success", icon: Shield },
                      { id: "log2", time: "2024-10-14 13:15:44", user: "Sarah Ahmed (Employer)", action: "Data Mutation", detail: "Moved candidate Tariq Ali to 'Final Review' stage", status: "Success", icon: FileText },
                      { id: "log3", time: "2024-10-14 11:05:12", user: "Desi Talents Ltd (Agent)", action: "Creation", detail: "Bulk uploaded 12 new candidate profiles via API", status: "Success", icon: Users },
                      { id: "log4", time: "2024-10-14 09:45:00", user: "Unknown (IP: 192.168.1.45)", action: "Authentication", detail: "Failed login attempt (Invalid credentials)", status: "Failed", icon: Lock },
                      { id: "log5", time: "2024-10-13 16:20:30", user: "System", action: "Automated", detail: "Daily database backup completed successfully to AWS S3-A", status: "Success", icon: Settings },
                      { id: "log6", time: "2024-10-13 10:11:05", user: "Raj Patel (Employer)", action: "Communication", detail: "Generated and sent Offer Letter OFF-8492 to Imran Khan", status: "Success", icon: FileSignature },
                      { id: "log7", time: "2024-10-12 22:14:11", user: "Global Recruits (Agent)", action: "Suspension", detail: "Automated block applied: Agency license expired", status: "Warning", icon: AlertCircle },
                    ].map((log, i) => {
                      const Icon = log.icon;
                      return (
                        <tr key={i} className="hover:bg-slate-50 transition">
                          <td className="px-6 py-4 font-mono text-xs text-slate-500">{log.time}</td>
                          <td className="px-6 py-4 font-semibold text-slate-800">{log.user}</td>
                          <td className="px-6 py-4">
                            <span className="flex items-center text-slate-600">
                              <Icon className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-slate-400" /> {log.action}
                            </span>
                          </td>
                          <td className="px-6 py-4 truncate max-w-sm" title={log.detail}>{log.detail}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold border ${
                              log.status === 'Success' ? 'bg-green-50 text-green-700 border-green-200' : 
                              log.status === 'Failed' ? 'bg-red-50 text-red-700 border-red-200' : 
                              'bg-amber-50 text-amber-700 border-amber-200'
                            }`}>
                              {log.status === 'Failed' ? <XCircle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> : 
                               log.status === 'Warning' ? <AlertCircle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> : 
                               <CheckCircle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" />}
                              {log.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              <div className="p-4 border-t border-slate-200 bg-white flex justify-between items-center text-sm text-slate-500 shrink-0">
                <span>Showing 1-7 of 1,482 events</span>
                <div className="flex space-x-1 rtl:space-x-reverse">
                  <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
                  <button className="px-3 py-1 bg-[#0B3D91] text-white rounded">1</button>
                  <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50">2</button>
                  <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50">3</button>
                  <span className="px-2 py-1">...</span>
                  <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50">Next</button>
                </div>
              </div>
            </div>
          )}

          {/* DATA MANAGEMENT (Available to ALL Roles with Dynamic Content) */}
          {activeView === 'data_management' && (
            <div className="max-w-6xl mx-auto space-y-6 animate-slide-in h-full">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center shrink-0">
                  <div>
                    <h3 className="font-bold text-lg text-[#0B3D91] flex items-center">
                      <Database className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> 
                      {isRtl ? 'تصدير البيانات والتقارير' : 'Data Export & Reports'}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {isRtl ? 'قم بإنشاء وتنزيل تقارير النظام بصيغة Excel أو PDF.' : 'Generate and download system reports in Excel or PDF format based on your permissions.'}
                    </p>
                  </div>
                </div>

                <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Dynamic Data Sets Based on Role */}
                    {[
                      ...(isAdmin ? [
                        { id: 'admin1', title: 'Global Master Pool', desc: 'Complete dataset of all candidates across the platform.', icon: Users },
                        { id: 'admin2', title: 'Agency Performance', desc: 'Submission volumes and employed rates for all agencies.', icon: Building },
                        { id: 'admin3', title: 'System Audit Logs', desc: 'Security and activity logs across the entire system.', icon: History },
                        { id: 'admin4', title: 'Global Job Requisitions', desc: 'All active, draft, and closed jobs.', icon: Briefcase }
                      ] : isEmployer ? [
                        { id: 'emp1', title: 'Candidate Pipeline', desc: 'Current status of all candidates in your ATS.', icon: LayoutDashboard },
                        { id: 'emp2', title: 'Active Jobs Data', desc: 'Performance and applicant counts for your jobs.', icon: Briefcase },
                        { id: 'emp3', title: 'Interview Schedules', desc: 'All past and upcoming interview records.', icon: CalendarIcon }
                      ] : [
                        { id: 'agt1', title: 'My Submissions', desc: 'Status and details of all candidates you have submitted.', icon: Users },
                        { id: 'agt2', title: 'Commission Report', desc: 'Breakdown of earned and pending commissions.', icon: DollarSign }
                      ])
                    ].map((report) => {
                      const Icon = report.icon;
                      return (
                        <div key={report.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-[#0B3D91] hover:shadow-md transition group flex flex-col h-full">
                          <div className="flex items-start mb-6">
                            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 mr-4 rtl:ml-4 rtl:mr-0 group-hover:scale-110 transition-transform">
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800 text-base">{report.title}</h4>
                              <p className="text-sm text-slate-500 mt-1 line-clamp-2">{report.desc}</p>
                            </div>
                          </div>
                          
                          <div className="mt-auto pt-4 border-t border-slate-100 flex gap-3">
                            <button 
                              onClick={() => showToast(`Generating ${report.title} (Excel)...`, "success")}
                              className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 px-3 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center"
                            >
                              <Download className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Excel
                            </button>
                            <button 
                              onClick={() => showToast(`Generating ${report.title} (PDF)...`, "success")}
                              className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center"
                            >
                              <FileText className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> PDF
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 0.2. ADMIN SETTINGS & CONFIGURATION */}
          {activeView === 'settings' && isAdmin && (
            <div className="max-w-5xl mx-auto space-y-6 animate-slide-in pb-12">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-[#0B3D91] flex items-center">
                        <Settings className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" />
                        {isRtl ? 'إعدادات النظام الشاملة' : 'Global System Settings'}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {isRtl ? 'إدارة التكوينات الأساسية، والذكاء الاصطناعي، والأمان، وصلاحيات الوصول.' : 'Manage core configurations, AI engine parameters, security, and access controls.'}
                      </p>
                    </div>
                    <button onClick={() => showToast(isRtl ? 'تم حفظ التغييرات!' : 'All settings saved successfully!', 'success')} className="bg-[#0B3D91] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-blue-800 transition shadow-sm whitespace-nowrap">
                      {isRtl ? 'حفظ التغييرات' : 'Save Changes'}
                    </button>
                  </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  {/* Column 1: AI & RBAC */}
                  <div className="space-y-6">
                      
                      {/* AI Engine Settings */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                         <h4 className="font-bold text-slate-800 mb-5 flex items-center border-b border-slate-100 pb-3">
                            <Zap className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> 
                            {isRtl ? 'تكوين محرك الذكاء الاصطناعي' : 'AI Engine Configuration'}
                         </h4>
                         <div className="space-y-6">
                            <div>
                               <div className="flex justify-between mb-2">
                                  <label className="text-sm font-bold text-slate-700">{isRtl ? 'الحد الأدنى للتطابق الدلالي' : 'Semantic Match Threshold'}</label>
                                  <span className="text-[#0B3D91] font-bold bg-blue-50 px-2 py-0.5 rounded">{sysConfig.aiThreshold}%</span>
                               </div>
                               <input type="range" min="50" max="100" value={sysConfig.aiThreshold} onChange={(e) => setSysConfig({...sysConfig, aiThreshold: e.target.value})} className="w-full accent-[#00A5A5] cursor-pointer" />
                               <p className="text-xs text-slate-500 mt-1.5">{isRtl ? 'المرشحون الذين يسجلون أقل من هذا لن يتم ترشيحهم تلقائياً.' : 'Candidates scoring below this will not be auto-shortlisted.'}</p>
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                              <div>
                                <p className="font-semibold text-sm text-slate-800">{isRtl ? 'الرفض التلقائي للمطابقات المنخفضة' : 'Auto-Reject Low Matches'}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{isRtl ? 'نقل المرشحين بدرجة أقل من 60% إلى المرفوضين.' : 'Automatically move <60% scores to Rejected.'}</p>
                              </div>
                              <div onClick={() => handleConfigToggle('autoReject')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors shrink-0 ${sysConfig.autoReject ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${sysConfig.autoReject ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                              </div>
                            </div>
                         </div>
                      </div>

                      {/* RBAC Settings */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                         <h4 className="font-bold text-slate-800 mb-5 flex items-center border-b border-slate-100 pb-3">
                            <Lock className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> 
                            {isRtl ? 'التحكم في الوصول والصلاحيات' : 'Role-Based Access Control'}
                         </h4>
                         <div className="space-y-6">
                            {/* Employer RBAC */}
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{isRtl ? 'صاحب العمل / المجند' : 'Employer / Recruiter'}</p>
                              <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{isRtl ? 'إنشاء خطابات العروض' : 'Generate Offer Letters'}</span>
                                    <div onClick={() => handlePermissionToggle('employer', 'offers')} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${permissions.employer.offers ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                      <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] shadow-sm transition-all" style={{[isRtl ? 'right' : 'left']: permissions.employer.offers ? 'calc(100% - 1.125rem)' : '0.25rem'}}></div>
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{isRtl ? 'تعديل مسارات التوظيف' : 'Modify ATS Workflows'}</span>
                                    <div onClick={() => handlePermissionToggle('employer', 'workflows')} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${permissions.employer.workflows ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                      <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] shadow-sm transition-all" style={{[isRtl ? 'right' : 'left']: permissions.employer.workflows ? 'calc(100% - 1.125rem)' : '0.25rem'}}></div>
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{isRtl ? 'الحذف النهائي للمرشحين' : 'Hard Delete Candidates'}</span>
                                    <div onClick={() => handlePermissionToggle('employer', 'deleteData')} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${permissions.employer.deleteData ? 'bg-red-500' : 'bg-slate-300'}`}>
                                      <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] shadow-sm transition-all" style={{[isRtl ? 'right' : 'left']: permissions.employer.deleteData ? 'calc(100% - 1.125rem)' : '0.25rem'}}></div>
                                    </div>
                                  </div>
                              </div>
                            </div>
                            
                            {/* Agent RBAC */}
                            <div className="pt-2 border-t border-slate-100">
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 mt-2">{isRtl ? 'وكالة التوظيف' : 'Agent / Partner'}</p>
                              <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{isRtl ? 'تخطي الفرز الآلي' : 'Bypass AI Screening'}</span>
                                    <div onClick={() => handlePermissionToggle('agent', 'directSubmit')} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${permissions.agent.directSubmit ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                      <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] shadow-sm transition-all" style={{[isRtl ? 'right' : 'left']: permissions.agent.directSubmit ? 'calc(100% - 1.125rem)' : '0.25rem'}}></div>
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-700">{isRtl ? 'عرض لوحة العمولات' : 'View Commission Dashboard'}</span>
                                    <div onClick={() => handlePermissionToggle('agent', 'viewCommissions')} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${permissions.agent.viewCommissions ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                      <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] shadow-sm transition-all" style={{[isRtl ? 'right' : 'left']: permissions.agent.viewCommissions ? 'calc(100% - 1.125rem)' : '0.25rem'}}></div>
                                    </div>
                                  </div>
                              </div>
                            </div>
                         </div>
                      </div>
                  </div>

                  {/* Column 2: Security & General */}
                  <div className="space-y-6">
                      
                      {/* Security Settings */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                         <h4 className="font-bold text-slate-800 mb-5 flex items-center border-b border-slate-100 pb-3">
                            <Shield className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-amber-500" /> 
                            {isRtl ? 'الأمان والمصادقة' : 'Security & Authentication'}
                         </h4>
                         <div className="space-y-6">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-sm text-slate-800">{isRtl ? 'فرض المصادقة الثنائية (MFA)' : 'Enforce Multi-Factor Auth (MFA)'}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{isRtl ? 'تتطلب 2FA عبر رسائل الجوال/البريد.' : 'Require 2FA via SMS/Email for all users.'}</p>
                              </div>
                              <div onClick={() => handleConfigToggle('mfa')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors shrink-0 ${sysConfig.mfa ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${sysConfig.mfa ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                              </div>
                            </div>
                            <div>
                               <label className="text-sm font-bold text-slate-700 mb-2 block">{isRtl ? 'مهلة الجلسة الخاملة' : 'Idle Session Timeout'}</label>
                               <select className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:border-[#0B3D91] outline-none text-slate-700 shadow-sm">
                                  <option value="15">15 Minutes</option>
                                  <option value="30">30 Minutes</option>
                                  <option value="60">1 Hour</option>
                                  <option value="never">Never (Not Recommended)</option>
                               </select>
                            </div>
                         </div>
                      </div>

                      {/* Notifications & Integrations */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                         <h4 className="font-bold text-slate-800 mb-5 flex items-center border-b border-slate-100 pb-3">
                            <Bell className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-blue-500" /> 
                            {isRtl ? 'الإشعارات والتكاملات' : 'Notifications & Integrations'}
                         </h4>
                         <div className="space-y-6">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-sm text-slate-800">{isRtl ? 'بوابة إشعارات الرسائل القصيرة' : 'SMS Gateway Alerts'}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{isRtl ? 'إرسال WhatsApp/SMS للمرشحين.' : 'Send WhatsApp/SMS to candidates for interviews.'}</p>
                              </div>
                              <div onClick={() => handleConfigToggle('smsAlerts')} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors shrink-0 ${sysConfig.smsAlerts ? 'bg-[#00A5A5]' : 'bg-slate-300'}`}>
                                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all ${sysConfig.smsAlerts ? 'left-7 rtl:right-7' : 'left-1 rtl:right-1'}`}></div>
                              </div>
                            </div>
                            <div>
                               <label className="text-sm font-bold text-slate-700 mb-2 block">{isRtl ? 'لغة التواصل الافتراضية' : 'Default Communication Language'}</label>
                               <select className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:border-[#0B3D91] outline-none text-slate-700 shadow-sm">
                                  <option value="en_ar">English (Primary) + Arabic</option>
                                  <option value="ar_en">Arabic (Primary) + English</option>
                                  <option value="en">English Only</option>
                               </select>
                            </div>
                         </div>
                      </div>

                  </div>
              </div>
            </div>
          )}

          {/* 1. EMPLOYER DASHBOARD */}
          {activeView === 'dashboard' && isEmployer && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard title="Total Active Jobs" value={jobs.length} icon={Briefcase} trend="2 New" trendUp={true} />
                <KPICard title="Avg Time-to-Hire" value="18 Days" icon={Clock} color="text-[#00A5A5]" trend="-3 Days" trendUp={true} />
                <KPICard title="AI Shortlist Ratio" value="64%" icon={CheckCircle} color="text-green-600" trend="+4%" trendUp={true} />
                <KPICard title="Pending Visa Expiries" value="12" icon={AlertCircle} color="text-amber-500" trend="+2" trendUp={false} />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Line Graph: Application Trends */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-bold text-lg flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> Application Trends
                    </h3>
                    <select 
                      value={trendRange}
                      onChange={(e) => setTrendRange(e.target.value)}
                      className="text-sm border border-slate-200 rounded-md px-3 py-1.5 bg-slate-50 text-slate-600 outline-none focus:border-[#0B3D91] shadow-sm cursor-pointer"
                    >
                      <option value="6M">Last 6 Months</option>
                      <option value="1Y">This Year</option>
                    </select>
                  </div>
                  
                  <div className="relative flex-1 w-full min-h-[200px]">
                    {/* Y Axis */}
                    <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-slate-400 font-mono pb-8 rtl:right-0 rtl:left-auto text-right rtl:text-left pr-2 rtl:pl-2">
                      <span>{yAxisMax}</span><span>{yAxisMax / 2}</span><span>0</span>
                    </div>
                    
                    {/* Chart Area */}
                    <div className="ml-10 rtl:mr-10 rtl:ml-0 h-full relative" onMouseLeave={() => setHoveredData(null)}>
                      {/* Grid Lines */}
                      <div className="absolute inset-0 flex flex-col justify-between pb-8">
                        <div className="w-full border-b border-dashed border-slate-200"></div>
                        <div className="w-full border-b border-dashed border-slate-200"></div>
                        <div className="w-full border-b border-slate-300"></div>
                      </div>
                      
                      {/* SVG Line & Area Graph */}
                      <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-[calc(100%-2rem)] overflow-visible">
                        <defs>
                          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0B3D91" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#0B3D91" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Area */}
                        <polygon points={`0,100 ${pointsStr} 400,100`} fill="url(#lineGrad)" />
                        {/* Line */}
                        <polyline points={pointsStr} fill="none" stroke="#0B3D91" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        
                        {/* Data Points */}
                        {activeTrendData.map((d, i) => {
                          const pt = getPt(i, d.val);
                          const isHovered = hoveredData?.index === i;
                          return (
                            <circle 
                              key={i} 
                              cx={pt.x} 
                              cy={pt.y} 
                              r={isHovered ? "6" : "4"} 
                              fill="white" 
                              stroke={isHovered ? "#00A5A5" : "#0B3D91"} 
                              strokeWidth={isHovered ? "3" : "2"} 
                              className="transition-all cursor-pointer hover:stroke-[#00A5A5]"
                              onMouseEnter={() => setHoveredData({ index: i, val: d.val, x: pt.x, y: pt.y })}
                            />
                          );
                        })}
                      </svg>
                      
                      {/* HTML Tooltip Overlay */}
                      {hoveredData && (
                        <div 
                          className="absolute bg-[#0B3D91] text-white text-[10px] font-bold py-1.5 px-2.5 rounded shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-[150%] transition-all z-10 whitespace-nowrap"
                          style={{ 
                            left: `${(hoveredData.x / 400) * 100}%`, 
                            top: `${hoveredData.y}%` 
                          }}
                        >
                          {hoveredData.val} Applicants
                          {/* Downward pointing triangle for the tooltip */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#0B3D91]"></div>
                        </div>
                      )}

                      {/* X Axis */}
                      <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-slate-400 font-mono translate-y-8 px-1">
                        {activeTrendData.map((d, i) => (
                          <span key={i} className={i === activeTrendData.length - 1 ? "font-bold text-[#0B3D91]" : ""}>
                            {d.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Funnel Overview (Horizontal Bar Graph) */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                  <h3 className="font-bold text-lg mb-6 flex items-center"><BarChart3 className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> Hiring Funnel</h3>
                  <div className="flex-1 flex flex-col justify-center space-y-5 py-2">
                    {[
                      { label: 'Applied', val: 100, count: '1,250' }, 
                      { label: 'Shortlist', val: 65, count: '812' }, 
                      { label: 'Interview', val: 30, count: '375' }, 
                      { label: 'Offered', val: 15, count: '187' }, 
                      { label: 'Hired', val: 8, count: '100' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center group cursor-pointer">
                        <div className="w-20 md:w-24 shrink-0 flex flex-col mr-3 rtl:ml-3 rtl:mr-0">
                          <span className="text-xs font-bold text-slate-700 truncate">{item.label}</span>
                          <span className="text-[10px] text-slate-400">{item.count}</span>
                        </div>
                        <div className="flex-1 bg-slate-100 rounded-full h-3 md:h-4 overflow-hidden flex rtl:justify-end">
                          <div 
                            className="h-full rounded-full bg-[#0B3D91] transition-all duration-700 ease-out group-hover:bg-[#00A5A5]" 
                            style={{ width: `${item.val}%` }}
                          ></div>
                        </div>
                        <div className="w-12 shrink-0 text-right rtl:text-left text-xs font-bold text-[#0B3D91] ml-3 rtl:mr-3 rtl:ml-0">
                          {item.val}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Time-to-Hire Breakdown */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-6 flex items-center"><Clock className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-[#0B3D91]" /> Time-to-Hire by Role</h3>
                  <div className="space-y-5">
                    {[
                      { role: 'Construction Worker', days: 12, max: 30 },
                      { role: 'Heavy Vehicle Driver', days: 18, max: 30 },
                      { role: 'Industrial Electrician', days: 24, max: 30 },
                      { role: 'Housekeeping', days: 15, max: 30 }
                    ].map((item, i) => (
                      <div key={i} className="group cursor-pointer">
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium text-slate-700 group-hover:text-[#0B3D91] transition">{item.role}</span>
                          <span className={`font-bold ${item.days > 20 ? 'text-amber-600' : 'text-slate-600'}`}>{item.days} Days</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ease-out ${item.days > 20 ? 'bg-amber-500' : 'bg-[#00A5A5]'}`} style={{ width: `${(item.days / item.max) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-6 flex items-center"><History className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-slate-400" /> Recent Activity</h3>
                  <div className="space-y-5">
                    <ActivityItem text="Maria Santos accepted offer for Housekeeping" time="2 hours ago" type="success" />
                    <ActivityItem text="New Agent submission: 5 candidates for Electrician" time="4 hours ago" type="info" />
                    <ActivityItem text="Visa expiry warning: Tariq Ali (Heavy Driver)" time="1 day ago" type="warning" />
                    <ActivityItem text="Interview scheduled for Imran Khan" time="1 day ago" type="info" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PIPELINE (KANBAN / LIST) */}
          {activeView === 'pipeline' && (
            <div className="h-full flex flex-col">
              {/* Header / Toggles */}
              <div className="flex justify-between items-center mb-4">
                {isAgent ? (
                  <div className="flex space-x-4 rtl:space-x-reverse">
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 text-sm"><span className="text-slate-500">My Submissions:</span> <span className="font-bold">{visibleCandidates.length}</span></div>
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 text-sm"><span className="text-slate-500">Est. Commission:</span> <span className="font-bold text-green-600">SAR {visibleCandidates.reduce((a, c) => a + (c.agentCommission || 0), 0)}</span></div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <span className="text-sm text-slate-500 mr-2 rtl:ml-2 rtl:mr-0">Filter by Job:</span>
                      <select className="bg-white border border-slate-300 rounded-md text-sm px-3 py-1.5 outline-none focus:border-[#0B3D91]">
                        <option>All Active Jobs</option>
                        {jobs.map(j => <option key={j.id}>{j.title}</option>)}
                      </select>
                    </div>
                    <button onClick={() => setActiveView('add_candidate')} className="bg-[#0B3D91] text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center">
                      <Plus className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:mr-0" /> {strings.addCandidate}
                    </button>
                  </div>
                )}

                <div className="bg-slate-200/60 p-1 rounded-lg flex items-center">
                  <button onClick={() => setPipelineMode('kanban')} className={`px-4 py-1.5 rounded-md text-sm font-medium flex items-center transition ${pipelineMode==='kanban' ? 'bg-white shadow-sm text-[#0B3D91]' : 'text-slate-500 hover:text-slate-700'}`}>
                    <KanbanIcon className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:mr-0" /> {strings.boardView}
                  </button>
                  <button onClick={() => setPipelineMode('list')} className={`px-4 py-1.5 rounded-md text-sm font-medium flex items-center transition ${pipelineMode==='list' ? 'bg-white shadow-sm text-[#0B3D91]' : 'text-slate-500 hover:text-slate-700'}`}>
                    <List className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:mr-0" /> {strings.listView}
                  </button>
                </div>
              </div>

              {/* Kanban View */}
              {pipelineMode === 'kanban' && (
                <div className="flex-1 flex space-x-4 rtl:space-x-reverse overflow-x-auto pb-4 items-start">
                  {stages.map(stage => {
                    const stageCandidates = visibleCandidates.filter(c => c.stage === stage);
                    const isRestrictedForAgent = isAgent && RESTRICTED_AGENT_STAGES.includes(stage);

                    // Stylize Rejected and On Hold columns
                    const isRejectedCol = stage === "Rejected";
                    const isHoldCol = stage === "On Hold";
                    let bgClass = isRestrictedForAgent ? 'bg-slate-50 border-slate-200 opacity-80' : 'bg-slate-100/50 border-slate-200';
                    if (isRejectedCol) bgClass = 'bg-red-50/50 border-red-200';
                    if (isHoldCol) bgClass = 'bg-amber-50/50 border-amber-200';

                    return (
                      <div 
                        key={stage} 
                        className={`w-[320px] flex-shrink-0 flex flex-col rounded-xl border max-h-full ${bgClass}`}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, stage)}
                      >
                        <div className={`p-3 border-b border-slate-200 flex justify-between items-center rounded-t-xl sticky top-0 ${isRejectedCol ? 'bg-red-100/80 text-red-900' : isHoldCol ? 'bg-amber-100/80 text-amber-900' : 'bg-white/60 text-slate-700'}`}>
                          <div className="flex items-center">
                            <h3 className="font-bold text-sm">{stage}</h3>
                            {isRestrictedForAgent && <Lock className="w-3 h-3 text-slate-400 ml-2 rtl:mr-2 rtl:ml-0" title="Managed by Employer" />}
                          </div>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full border shadow-sm ${isRejectedCol ? 'bg-white text-red-600 border-red-200' : isHoldCol ? 'bg-white text-amber-600 border-amber-200' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {stageCandidates.length}
                          </span>
                        </div>
                        
                        <div className="p-3 overflow-y-auto space-y-3 custom-scrollbar flex-1">
                          {stageCandidates.map(c => (
                            <CandidateCard 
                              key={c.id} 
                              candidate={c} 
                              onDragStart={handleDragStart} 
                              onClick={() => setSelectedCandidate(c)}
                              isDraggable={!isRestrictedForAgent || isEmployer}
                              isRtl={isRtl}
                            />
                          ))}
                          {stageCandidates.length === 0 && (
                            <div className={`h-24 border-2 border-dashed rounded-lg flex items-center justify-center text-xs ${isRejectedCol ? 'border-red-200 text-red-400' : isHoldCol ? 'border-amber-200 text-amber-400' : 'border-slate-300 text-slate-400'}`}>
                              Drop candidate here
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* List View */}
              {pipelineMode === 'list' && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Candidate Name</th>
                        <th className="px-6 py-4">Job Role</th>
                        <th className="px-6 py-4">Stage</th>
                        <th className="px-6 py-4">AI Score</th>
                        <th className="px-6 py-4">Source</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visibleCandidates.map(c => (
                        <tr key={c.id} className="hover:bg-slate-50 cursor-pointer transition" onClick={() => setSelectedCandidate(c)}>
                          <td className="px-6 py-4 font-bold text-[#0B3D91] flex items-center">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center mr-3 rtl:ml-3 rtl:mr-0 font-bold text-xs shrink-0">{c.name.charAt(0)}</div>
                            {c.name}
                          </td>
                          <td className="px-6 py-4">{c.role}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-medium border ${c.stage === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' : c.stage === 'On Hold' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>{c.stage}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[#00A5A5] font-bold">{c.score}%</span>
                          </td>
                          <td className="px-6 py-4 text-xs">{c.source}</td>
                          <td className="px-6 py-4 text-right flex justify-end space-x-2 rtl:space-x-reverse">
                            <button className="text-[#00A5A5] hover:underline text-xs font-medium">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 3. JOBS MANAGEMENT */}
          {activeView === 'jobs' && isEmployer && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold">Active Job Requisitions</h3>
                <button onClick={() => setIsCreatingJob(true)} className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center shadow-sm hover:bg-blue-800 transition">
                  <Plus className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Create New Job
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {jobs.map(job => (
                  <div key={job.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`text-xs font-bold px-2 py-1 rounded-md ${job.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                        {job.status}
                      </div>
                      <button className="text-slate-400 hover:text-[#0B3D91]"><Settings className="w-4 h-4" /></button>
                    </div>
                    <h4 className="font-bold text-[#0B3D91] text-lg mb-1">{job.title}</h4>
                    <p className="text-sm text-slate-500 flex items-center mb-3"><MapPin className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" /> {job.location}</p>
                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-700">{job.salary}</span>
                      <span className="text-[#00A5A5] font-bold bg-teal-50 px-2 py-1 rounded">{job.applicants} Candidates</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. WORKFLOW BUILDER */}
          {activeView === 'workflows' && isEmployer && (
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0B3D91]">Custom Hiring Workflows</h3>
                  <p className="text-sm text-slate-500">Customize ATS stages per job role or template. Drag to reorder.</p>
                </div>
                <div className="flex items-center space-x-3 rtl:space-x-reverse w-full md:w-auto">
                  <select 
                    value={selectedTemplate}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedTemplate(val);
                      if (val.includes('Driver')) setWorkflowStages(["New", "AI Shortlisted", "Screening", "Driving Test", "Documentation", "Offer", "Hired", "On Hold", "Rejected"]);
                      else if (val.includes('Electrician')) setWorkflowStages(["New", "AI Shortlisted", "Technical Interview", "GAMCA Medical", "Visa Processing", "Offer", "Hired", "On Hold", "Rejected"]);
                      else setWorkflowStages([...DEFAULT_STAGES]);
                    }}
                    className="bg-white border border-slate-300 rounded-lg text-sm px-3 py-2 outline-none focus:border-[#0B3D91] flex-1 md:w-56 text-slate-700 font-medium shadow-sm"
                  >
                    <option>Global Default Workflow</option>
                    <option>Template: Heavy Vehicle Driver</option>
                    <option>Template: Electrician (GAMCA req)</option>
                    <option>Template: Housekeeping</option>
                  </select>
                  <button 
                    onClick={() => {
                      setStages(workflowStages);
                      showToast(`Workflow saved and applied to Kanban board!`, "success");
                    }} 
                    className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm whitespace-nowrap flex items-center"
                  >
                    Save & Apply
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-3">
                {workflowStages.map((stage, index) => {
                  const isCore = ["New", "Offer", "Hired", "On Hold", "Rejected"].includes(stage);
                  const isEditing = editingStageIdx === index;

                  return (
                    <div 
                      key={`${stage}-${index}`} 
                      draggable={!isEditing && !isCore}
                      onDragStart={(e) => { if(!isCore) { setDraggedIdx(index); e.dataTransfer.effectAllowed = "move"; } }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (draggedIdx === null || draggedIdx === index || isCore) return;
                        const newStages = [...workflowStages];
                        const draggedStage = newStages[draggedIdx];
                        newStages.splice(draggedIdx, 1);
                        newStages.splice(index, 0, draggedStage);
                        setDraggedIdx(index);
                        setWorkflowStages(newStages);
                      }}
                      onDragEnd={() => setDraggedIdx(null)}
                      className={`flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm group transition-all ${draggedIdx === index ? 'opacity-50 border-dashed border-[#00A5A5]' : 'border-slate-200'}`}
                    >
                      <div className="flex items-center flex-1">
                        <div className={`mr-4 rtl:ml-4 rtl:mr-0 ${isEditing ? 'text-slate-100' : isCore ? 'text-slate-200 cursor-not-allowed' : 'text-slate-300 hover:text-slate-500 cursor-move'}`}>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" /></svg>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-[#0B3D91] flex items-center justify-center font-bold text-sm mr-4 rtl:ml-4 rtl:mr-0 shrink-0">{index + 1}</div>
                        
                        {isEditing ? (
                          <div className="flex flex-1 items-center mr-4 rtl:ml-4 rtl:mr-0">
                            <input 
                              autoFocus
                              type="text" 
                              value={editStageName} 
                              onChange={(e) => setEditStageName(e.target.value)}
                              className="flex-1 bg-slate-50 border border-[#0B3D91] rounded px-3 py-1 text-sm outline-none"
                            />
                            <button onClick={() => {
                              if(editStageName.trim()) {
                                const newStages = [...workflowStages];
                                newStages[index] = editStageName.trim();
                                setWorkflowStages(newStages);
                              }
                              setEditingStageIdx(null);
                            }} className="ml-2 text-green-600 p-1 hover:bg-green-50 rounded"><CheckCircle className="w-5 h-5" /></button>
                          </div>
                        ) : (
                          <span className="font-semibold text-slate-700">{stage}</span>
                        )}
                      </div>

                      {!isEditing && (
                        <div className="flex items-center space-x-2 rtl:space-x-reverse shrink-0">
                          {isCore && <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-1 rounded-full flex items-center border border-slate-200 mr-2"><Lock className="w-3 h-3 mr-1" /> Core Stage</span>}
                          {!isCore && <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-full flex items-center border border-blue-100 mr-2">Customizable</span>}

                          <div className={`flex items-center opacity-0 group-hover:opacity-100 transition ${isCore ? 'hidden' : ''}`}>
                            <button onClick={() => { setEditingStageIdx(index); setEditStageName(stage); }} className="p-2 text-slate-400 hover:text-[#0B3D91] rounded-md hover:bg-slate-50"><Pencil className="w-4 h-4" /></button>
                            <button onClick={() => {
                              setWorkflowStages(workflowStages.filter((_, i) => i !== index));
                            }} className="p-2 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {isAddingStage ? (
                  <div className="flex items-center p-4 bg-slate-50 border border-[#00A5A5] rounded-lg shadow-sm mt-4">
                    <div className="w-8 h-8 rounded-full bg-teal-100 text-[#00A5A5] flex items-center justify-center font-bold text-sm mr-4 rtl:ml-4 rtl:mr-0 shrink-0"><Plus className="w-4 h-4" /></div>
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Enter new stage name (e.g., Medical Check)..."
                      value={newStageName} 
                      onChange={(e) => setNewStageName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && newStageName.trim()) {
                           const newStages = [...workflowStages];
                           const insertIdx = newStages.indexOf("Offer") !== -1 ? newStages.indexOf("Offer") : newStages.length - 2;
                           newStages.splice(insertIdx, 0, newStageName.trim());
                           setWorkflowStages(newStages);
                           setNewStageName("");
                           setIsAddingStage(false);
                        }
                      }}
                      className="flex-1 bg-white border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:border-[#0B3D91]"
                    />
                    <div className="flex space-x-2 rtl:space-x-reverse ml-3 rtl:mr-3 rtl:ml-0">
                      <button onClick={() => setIsAddingStage(false)} className="px-3 py-1.5 text-slate-500 hover:bg-slate-200 rounded text-sm font-medium">Cancel</button>
                      <button onClick={() => {
                        if (newStageName.trim()) {
                           const newStages = [...workflowStages];
                           const insertIdx = newStages.indexOf("Offer") !== -1 ? newStages.indexOf("Offer") : newStages.length - 2;
                           newStages.splice(insertIdx, 0, newStageName.trim());
                           setWorkflowStages(newStages);
                           setNewStageName("");
                           setIsAddingStage(false);
                        }
                      }} className="px-3 py-1.5 bg-[#00A5A5] text-white rounded text-sm font-medium hover:bg-teal-600">Add</button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsAddingStage(true)}
                    className="w-full py-4 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 font-medium hover:border-[#00A5A5] hover:bg-teal-50/50 hover:text-[#00A5A5] transition flex items-center justify-center mt-4"
                  >
                    <Plus className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> Add Custom Stage
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 5. INTERVIEW CALENDAR (Detailed View) */}
          {activeView === 'calendar' && isEmployer && (
            <div className="h-full flex flex-col md:flex-row gap-6">
              
              {/* Left Side: Schedule */}
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-200 flex flex-wrap justify-between items-center bg-slate-50 gap-4">
                  <div>
                    <h3 className="font-bold text-lg text-[#0B3D91]">Today's Interviews</h3>
                    <p className="text-sm text-slate-500">October 14, 2024</p>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <button className="flex items-center px-3 py-1.5 bg-white border border-slate-300 rounded-md text-sm text-slate-600 hover:bg-slate-50 transition shadow-sm">
                      <Filter className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Filter Stage
                    </button>
                    <div className="flex space-x-1 rtl:space-x-reverse bg-slate-200 p-1 rounded-lg">
                      <button className="px-3 py-1 bg-white rounded text-sm shadow-sm font-medium">Day</button>
                      <button className="px-3 py-1 text-slate-500 hover:text-slate-700 rounded text-sm font-medium">Week</button>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50 custom-scrollbar">
                  {[
                    { id: "c4", time: "09:00 AM", candidate: "Maria Santos", role: "Housekeeping", stage: "HR Screening", mode: "Virtual Meeting", status: "Completed", interviewer: "Sarah Ahmed" },
                    { id: "c7", time: "11:30 AM", candidate: "Imran Khan", role: "Machine Operator", stage: "Technical Assessment", mode: "In-Person (Riyadh)", status: "Upcoming", interviewer: "Raj Patel" },
                    { id: "c5", time: "02:00 PM", candidate: "Sipho Ndlovu", role: "Electrician", stage: "Document Verification", mode: "Virtual Meeting", status: "Upcoming", interviewer: "Ahmed Al-Fayed" },
                    { id: "c2", time: "04:30 PM", candidate: "Tariq Ali", role: "Heavy Vehicle Driver", stage: "Final Review", mode: "Virtual Meeting", status: "Upcoming", interviewer: "Sarah Ahmed" }
                  ].map((interview, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row bg-white border border-slate-200 rounded-xl shadow-sm hover:border-[#00A5A5] transition overflow-hidden">
                      <div className="bg-slate-50 border-r border-slate-200 p-4 md:w-32 flex flex-col items-center justify-center shrink-0">
                        <span className="font-bold text-[#0B3D91] text-sm">{interview.time.split(' ')[0]}</span>
                        <span className="text-xs text-slate-500 font-medium">{interview.time.split(' ')[1]}</span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <div className="flex items-center mb-1">
                            <h4 className="font-bold text-lg text-slate-800 mr-3 rtl:ml-3 rtl:mr-0">{interview.candidate}</h4>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${interview.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-blue-50 text-blue-600 border-blue-200'}`}>
                              {interview.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">{interview.role}</p>
                          <div className="flex flex-wrap gap-2 text-xs">
                            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded flex items-center">
                              <CheckSquare className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> {interview.stage}
                            </span>
                            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded flex items-center">
                              {interview.mode.includes('Virtual') ? <Video className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> : <MapPin className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" />} 
                              {interview.mode}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                          {interview.status === 'Upcoming' ? (
                            <div className="flex gap-2 w-full sm:w-auto">
                               <button onClick={() => showToast("Opening virtual meeting room...", "success")} className="w-full sm:w-auto bg-[#00A5A5] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition shadow-sm flex items-center justify-center">
                                 <Video className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Join
                               </button>
                               <button onClick={() => updateCandidateStage(interview.id, 'On Hold')} className="bg-amber-50 text-amber-600 px-3 py-2 rounded-lg hover:bg-amber-100 transition shadow-sm flex items-center justify-center" title="Put On Hold">
                                 <PauseCircle className="w-4 h-4" />
                               </button>
                               <button onClick={() => updateCandidateStage(interview.id, 'Rejected')} className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition shadow-sm flex items-center justify-center" title="Reject Candidate">
                                 <XCircle className="w-4 h-4" />
                               </button>
                            </div>
                          ) : (
                            <button className="w-full sm:w-auto bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center justify-center">
                              <MessageSquare className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Log Feedback
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Action Panel */}
              <div className="w-full md:w-80 flex flex-col gap-6 shrink-0">
                {/* Needs Feedback Box */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-amber-50 flex items-center">
                    <AlertCircle className="w-5 h-5 text-amber-600 mr-2 rtl:ml-2 rtl:mr-0" />
                    <h3 className="font-bold text-amber-900">Pending Feedback (2)</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="border border-slate-100 p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition">
                      <p className="font-bold text-sm text-slate-800">Maria Santos</p>
                      <p className="text-xs text-slate-500 mb-2">HR Screening • Today, 09:00 AM</p>
                      <div className="flex justify-between items-center mt-2">
                        <button className="text-[#00A5A5] text-xs font-bold hover:underline">Submit Scorecard &rarr;</button>
                        <button onClick={(e) => { e.stopPropagation(); updateCandidateStage('c4', 'Rejected'); }} className="text-red-500 text-xs font-bold hover:underline">Reject</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-800 mb-4">Weekly Overview</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Total Scheduled</span>
                      <span className="font-bold text-[#0B3D91] bg-blue-50 px-2 py-1 rounded">18</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Completed</span>
                      <span className="font-bold text-green-600 bg-green-50 px-2 py-1 rounded">12</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">No Shows / Rescheduled</span>
                      <span className="font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">2</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* 6. ADD CANDIDATE FORM (Both Views) */}
          {activeView === 'add_candidate' && (
            <AddCandidateForm onSubmit={handleAddCandidate} onCancel={() => setActiveView('pipeline')} isRtl={isRtl} isEmployer={isEmployer} showToast={showToast} jobs={jobs} />
          )}

          {/* 7. CANDIDATE MASTER POOL */}
          {activeView === 'candidates' && (
            <div className="space-y-6 h-full flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
                <div>
                  <h3 className="text-lg font-bold text-[#0B3D91]">Candidate Master Pool</h3>
                  <p className="text-sm text-slate-500">
                    Centralized database of all {isAgent ? "your submitted" : "global"} profiles.
                  </p>
                </div>
                <div className="flex space-x-3 rtl:space-x-reverse w-full md:w-auto">
                  <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm flex items-center flex-1 justify-center md:flex-none">
                    <Filter className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Advanced Filters
                  </button>
                  <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm flex items-center flex-1 justify-center md:flex-none">
                    Export CSV
                  </button>
                  {isEmployer && (
                    <button onClick={() => setActiveView('add_candidate')} className="bg-[#0B3D91] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition shadow-sm flex items-center flex-1 justify-center md:flex-none">
                      <Plus className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {strings.addCandidate}
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
                <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-[#0B3D91] shadow-sm text-slate-700">
                  <option>All Job Roles</option>
                  <option>Heavy Vehicle Driver</option>
                  <option>Construction Worker</option>
                  <option>Industrial Electrician</option>
                </select>
                <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-[#0B3D91] shadow-sm text-slate-700">
                  <option>All Nationalities</option>
                  <option>India</option>
                  <option>Pakistan</option>
                  <option>Bangladesh</option>
                  <option>Philippines</option>
                </select>
                <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-[#0B3D91] shadow-sm text-slate-700">
                  <option>Compliance Status</option>
                  <option>Verified & Ready</option>
                  <option>Missing Documents</option>
                  <option>Expiring Soon (Alerts)</option>
                </select>
                <select className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-[#0B3D91] shadow-sm text-slate-700">
                  <option>Sort by: AI Score (High to Low)</option>
                  <option>Sort by: Recently Added</option>
                  <option>Sort by: Name (A-Z)</option>
                </select>
              </div>

              {/* Master Data Table */}
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="overflow-x-auto overflow-y-auto flex-1 custom-scrollbar">
                  <table className="w-full text-left text-sm text-slate-600 whitespace-nowrap">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200 sticky top-0 z-10 shadow-sm">
                      <tr>
                        <th className="px-6 py-4">Candidate Profile</th>
                        <th className="px-6 py-4">Best Role Match</th>
                        <th className="px-6 py-4">Nationality</th>
                        <th className="px-6 py-4">ATS Stage</th>
                        <th className="px-6 py-4">Compliance Alerts</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visibleCandidates.map(c => (
                        <tr key={`master-${c.id}`} className="hover:bg-slate-50 cursor-pointer transition group" onClick={() => setSelectedCandidate(c)}>
                          <td className="px-6 py-4 font-bold text-[#0B3D91] flex items-center">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center mr-3 rtl:ml-3 rtl:mr-0 font-bold text-xs shrink-0">
                              {c.name.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                              <span>{c.name}</span>
                              <span className="text-xs text-slate-400 font-normal">ID: {c.id.toUpperCase()}-2024</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-800">{c.role}</div>
                            <div className="text-xs text-[#00A5A5] font-bold mt-0.5 flex items-center">
                              <Sparkles className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> AI Score: {c.score}%
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="flex items-center text-slate-600">
                              <Globe className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-slate-400" /> {c.nationality}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded text-xs font-semibold border ${c.stage === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' : c.stage === 'On Hold' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                              {c.stage}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {c.alert ? (
                              <span className="inline-flex items-center bg-amber-50 text-amber-700 px-2.5 py-1 rounded text-xs font-bold border border-amber-200">
                                <AlertCircle className="w-3 h-3 mr-1.5 rtl:ml-1.5 rtl:mr-0 shrink-0" /> {c.alert}
                              </span>
                            ) : c.visaStatus === 'None' ? (
                              <span className="inline-flex items-center text-slate-500 text-xs font-medium">
                                <Clock className="w-3 h-3 mr-1.5 rtl:ml-1.5 rtl:mr-0 shrink-0" /> Visa Pending
                              </span>
                            ) : (
                              <span className="inline-flex items-center text-green-600 text-xs font-bold">
                                <CheckCircle className="w-3 h-3 mr-1.5 rtl:ml-1.5 rtl:mr-0 shrink-0" /> Compliant
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button className="text-[#0B3D91] hover:text-[#00A5A5] font-medium text-sm transition opacity-0 group-hover:opacity-100 focus:opacity-100">
                              View Profile &rarr;
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ========================================== */}
      {/* MODALS */}
      {/* ========================================== */}

      {/* Create New Job Modal */}
      {isCreatingJob && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[60] p-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-slide-up">
            <div className="bg-[#0B3D91] px-6 py-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-xl font-bold flex items-center">
                <Briefcase className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 text-[#00A5A5]" /> 
                {isRtl ? 'إنشاء طلب وظيفة جديد' : 'Create New Job Requisition'}
              </h2>
              <button onClick={() => setIsCreatingJob(false)} className="text-white/70 hover:text-white transition"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const newJob = {
                id: `j${Date.now()}`,
                title: formData.get('title'),
                location: formData.get('location'),
                salary: formData.get('salary'),
                applicants: 0,
                status: formData.get('status')
              };
              setJobs([...jobs, newJob]);
              setIsCreatingJob(false);
              showToast(isRtl ? "تم إنشاء الوظيفة بنجاح!" : "New job created successfully!", "success");
            }} className="p-6 space-y-5">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'المسمى الوظيفي' : 'Job Title'}</label>
                <input name="title" type="text" required placeholder={isRtl ? 'مثال: سباك أول' : 'e.g. Senior Plumber'} className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الموقع' : 'Location'}</label>
                <input name="location" type="text" required placeholder={isRtl ? 'مثال: الرياض، المملكة العربية السعودية' : 'e.g. Riyadh, KSA'} className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الراتب' : 'Salary (SAR)'}</label>
                <input name="salary" type="text" required placeholder={isRtl ? 'مثال: ٢٥٠٠ ريال' : 'e.g. 2500 SAR'} className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الحالة' : 'Status'}</label>
                <select name="status" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="Active">{isRtl ? 'نشط' : 'Active'}</option>
                  <option value="Draft">{isRtl ? 'مسودة' : 'Draft'}</option>
                </select>
              </div>
              
              <div className="pt-4 flex justify-end space-x-3 rtl:space-x-reverse border-t border-slate-100">
                <button type="button" onClick={() => setIsCreatingJob(false)} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>
                <button type="submit" className="px-6 py-2 bg-[#0B3D91] text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md flex items-center">
                  <Plus className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'إنشاء وظيفة' : 'Create Job'}
                </button>
              </div>
              
            </form>
          </div>
        </div>
      )}

      {/* Onboard Agency Modal */}
      {onboardModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[60] p-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-slide-up">
            <div className="bg-[#0B3D91] px-6 py-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-xl font-bold flex items-center">
                <Building className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 text-[#00A5A5]" /> 
                {isRtl ? 'إضافة وكالة جديدة' : 'Onboard New Agency'}
              </h2>
              <button onClick={() => setOnboardModalOpen(false)} className="text-white/70 hover:text-white transition"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const newAgency = {
                id: `a${Date.now()}`,
                name: formData.get('name'),
                region: formData.get('region'),
                tier: formData.get('tier'),
                sub: 0,
                hired: 0,
                status: "Active"
              };
              setAgencyList([...agencyList, newAgency]);
              setOnboardModalOpen(false);
              showToast(isRtl ? "تمت إضافة الوكالة بنجاح!" : "Agency onboarded successfully!", "success");
            }} className="p-6 space-y-5">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'اسم الوكالة' : 'Agency Name'}</label>
                <input name="name" type="text" required placeholder="e.g. Skyline Recruits" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'المنطقة / الدولة' : 'Region / Country'}</label>
                <select name="region" required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="India">India</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="Bangladesh">Bangladesh</option>
                  <option value="Philippines">Philippines</option>
                  <option value="South Africa">South Africa</option>
                  <option value="Sri Lanka">Sri Lanka</option>
                  <option value="Nepal">Nepal</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'فئة العمولة' : 'Commission Tier'}</label>
                <select name="tier" required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="Standard (5%)">Standard (5%)</option>
                  <option value="Silver (10%)">Silver (10%)</option>
                  <option value="Gold (15%)">Gold (15%)</option>
                  <option value="Platinum (20%)">Platinum (20%)</option>
                </select>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex text-sm text-[#0B3D91]">
                <Shield className="w-4 h-4 mr-2 shrink-0 mt-0.5" />
                <p>New agencies will immediately receive an email with their login credentials and API keys.</p>
              </div>
              
              <div className="pt-4 flex justify-end space-x-3 rtl:space-x-reverse border-t border-slate-100">
                <button type="button" onClick={() => setOnboardModalOpen(false)} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>
                <button type="submit" className="px-6 py-2 bg-[#0B3D91] text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'إضافة وكالة' : 'Onboard Agency'}
                </button>
              </div>
              
            </form>
          </div>
        </div>
      )}

      {/* Add Employee (User Management) Modal */}
      {userModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[60] p-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-slide-up">
            <div className="bg-[#0B3D91] px-6 py-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-xl font-bold flex items-center">
                <UserPlus className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 text-[#00A5A5]" /> 
                {isRtl ? 'إضافة موظف جديد' : 'Add New Employee'}
              </h2>
              <button onClick={() => setUserModalOpen(false)} className="text-white/70 hover:text-white transition"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const newUser = {
                id: `u${Date.now()}`,
                name: formData.get('name'),
                email: formData.get('email'),
                role: formData.get('role'),
                status: "Active"
              };
              setInternalUsers([...internalUsers, newUser]);
              setUserModalOpen(false);
              showToast(isRtl ? "تم الإنشاء! تم إرسال بيانات الاعتماد إلى البريد." : "User created! Auto-generated credentials sent to email.", "success");
            }} className="p-6 space-y-5">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الاسم الكامل' : 'Full Name'} *</label>
                <input name="name" type="text" required placeholder="e.g. John Doe" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'البريد الإلكتروني للعمل' : 'Work Email Address'} *</label>
                <input name="email" type="email" required placeholder="name@itpl.com" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الدور والصلاحيات (RBAC)' : 'System Role (RBAC)'} *</label>
                <select name="role" required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="Employer / Recruiter">Employer / Recruiter</option>
                  <option value="HR Manager">HR Manager</option>
                  <option value="Compliance Officer">Compliance Officer</option>
                  <option value="System Admin">System Admin</option>
                </select>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-100 p-4 rounded-xl flex text-sm text-[#0B3D91]">
                <Mail className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 shrink-0 text-[#00A5A5]" />
                <div>
                  <p className="font-bold">{isRtl ? 'إنشاء بيانات الاعتماد الآلي' : 'Auto-Generate Credentials'}</p>
                  <p className="text-xs text-slate-600 mt-1">{isRtl ? 'سيقوم النظام بإنشاء كلمة مرور آمنة عشوائية وإرسالها مباشرة إلى البريد الإلكتروني للموظف مع رابط الدخول.' : 'The system will generate a secure random password and instantly email it to the employee with their login link.'}</p>
                </div>
              </div>
              
              <div className="pt-4 flex justify-end space-x-3 rtl:space-x-reverse border-t border-slate-100">
                <button type="button" onClick={() => setUserModalOpen(false)} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>
                <button type="submit" className="px-6 py-2 bg-[#0B3D91] text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md flex items-center">
                  <Key className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'إنشاء وإرسال الاعتماد' : 'Create & Send Access'}
                </button>
              </div>
              
            </form>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {scheduleModalOpen && selectedCandidate && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[70] p-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-slide-up">
            <div className="bg-[#0B3D91] px-6 py-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-xl font-bold flex items-center">
                <CalendarIcon className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 text-[#00A5A5]" /> 
                {isRtl ? 'جدولة مقابلة' : 'Schedule Interview'}
              </h2>
              <button onClick={() => setScheduleModalOpen(false)} className="text-white/70 hover:text-white transition"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              handleScheduleInterview(selectedCandidate.id);
            }} className="p-6 space-y-5">
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-2 flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center font-bold mr-3 rtl:ml-3 rtl:mr-0 shrink-0">
                  {selectedCandidate.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{selectedCandidate.name}</p>
                  <p className="text-xs text-slate-500">{selectedCandidate.role} • {selectedCandidate.nationality}</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'مرحلة المقابلة' : 'Interview Stage'}</label>
                <select required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="HR Screening">HR Screening</option>
                  <option value="Technical Assessment">Technical Assessment</option>
                  <option value="Document Verification">Document Verification</option>
                  <option value="Final Review">Final Review</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'التاريخ' : 'Date'}</label>
                  <input type="date" required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'الوقت' : 'Time'}</label>
                  <input type="time" required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'نوع المقابلة' : 'Interview Mode'}</label>
                <select required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="Virtual Meeting">Virtual (Zoom/Teams Link auto-generated)</option>
                  <option value="In-Person">In-Person (Agent Office)</option>
                  <option value="Phone Call">Phone Call</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">{isRtl ? 'المحاور' : 'Interviewer'}</label>
                <select required className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none transition text-slate-700">
                  <option value="Sarah Ahmed">Sarah Ahmed (HR)</option>
                  <option value="Raj Patel">Raj Patel (Technical Lead)</option>
                  <option value="Ahmed Al-Fayed">Ahmed Al-Fayed (Director)</option>
                </select>
              </div>
              
              <div className="pt-4 flex justify-end space-x-3 rtl:space-x-reverse border-t border-slate-100">
                <button type="button" onClick={() => setScheduleModalOpen(false)} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>
                <button type="submit" className="px-6 py-2 bg-[#0B3D91] text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'تأكيد وإرسال' : 'Schedule & Send Invite'}
                </button>
              </div>
              
            </form>
          </div>
        </div>
      )}

      {/* Candidate Profile Modal */}
      {selectedCandidate && !offerComposerOpen && !scheduleModalOpen && (
        <CandidateModal 
          candidate={selectedCandidate} 
          isEmployer={isEmployer} 
          onClose={() => setSelectedCandidate(null)} 
          onOpenOffer={() => setOfferComposerOpen(true)}
          onOpenSchedule={() => setScheduleModalOpen(true)}
          updateCandidateStage={updateCandidateStage}
          isRtl={isRtl}
          showToast={showToast}
        />
      )}

      {/* Offer Letter Composer Modal */}
      {offerComposerOpen && selectedCandidate && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[60] p-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col h-[90vh] animate-slide-up">
            <div className="bg-[#0B3D91] px-6 py-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-xl font-bold flex items-center">
                <FileSignature className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 text-[#00A5A5]" /> Automate Offer Letter
              </h2>
              <button onClick={() => setOfferComposerOpen(false)} className="text-white/70 hover:text-white transition"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 flex overflow-hidden">
              {/* Form Side */}
              <div className="w-1/3 bg-slate-50 border-r border-slate-200 p-6 overflow-y-auto">
                <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-200 pb-2">Merge Fields</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Candidate Name</label>
                    <input type="text" readOnly value={selectedCandidate.name} className="w-full bg-slate-200 text-slate-600 rounded-lg px-3 py-2 text-sm border border-slate-300 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Position</label>
                    <input type="text" defaultValue={selectedCandidate.role} className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Basic Salary (SAR)</label>
                    <input type="number" defaultValue="2500" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Accommodation</label>
                    <select className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none">
                      <option>Company Provided</option>
                      <option>Allowance Provided (500 SAR)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Expected Joining Date</label>
                    <input type="date" className="w-full bg-white rounded-lg px-3 py-2 text-sm border border-slate-300 focus:border-[#0B3D91] outline-none" />
                  </div>
                </div>
              </div>

              {/* Preview Side */}
              <div className="flex-1 p-8 overflow-y-auto bg-slate-100 flex justify-center items-start">
                <div className="bg-[#D1E6FA] p-12 border-2 border-slate-900 shadow-2xl max-w-2xl w-full brutalist-body text-slate-900 relative overflow-hidden">
                  {/* Decorative accent matching the new color theme */}
                  <div className="absolute top-0 left-0 w-full h-3 bg-[#0B3D91]"></div>

                  <div className="border-b-2 border-slate-900/10 pb-8 mb-10 mt-4">
                    <h1 className="text-6xl sm:text-7xl font-black text-slate-900 brutalist-title mb-1">ITPL</h1>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0B3D91] brutalist-title mb-6">CONTRACTING</h1>
                    <p className="text-slate-600 uppercase tracking-[0.25em] text-xs font-bold brutalist-title">Riyadh, Kingdom of Saudi Arabia</p>
                  </div>
                  
                  <div className="flex justify-between mb-12 text-sm">
                    <div>
                      <p className="font-black text-slate-900 text-xl brutalist-title uppercase mb-1">TO: {selectedCandidate.name}</p>
                      <p className="tracking-wide font-medium">Passport No: <span className="text-slate-600">[Auto-extracted]</span></p>
                      <p className="tracking-wide font-medium">Nationality: <span className="text-slate-600">{selectedCandidate.nationality}</span></p>
                    </div>
                    <div className="text-right tracking-wide font-medium">
                      <p>Date: <span className="text-slate-600">{new Date().toLocaleDateString()}</span></p>
                      <p>Ref: <span className="text-slate-600">OFF-{Math.floor(Math.random() * 10000)}</span></p>
                    </div>
                  </div>

                  <p className="text-4xl mb-6 font-black brutalist-title text-slate-900 uppercase">OFFER OF EMPLOYMENT</p>

                  <p className="mb-6 text-lg font-bold text-slate-900">Dear {selectedCandidate.name.split(' ')[0]},</p>
                  <p className="mb-10 text-slate-700 font-medium text-base leading-relaxed">We are pleased to offer you the position of <strong className="text-white font-black bg-[#0B3D91] px-2 py-0.5 uppercase tracking-wide">{selectedCandidate.role}</strong> with ITPL Contracting. This offer is contingent upon the successful completion of your GAMCA medical evaluation and visa stamping processes required by the Kingdom of Saudi Arabia.</p>
                  
                  <table className="w-full mb-16 border-collapse text-sm">
                    <tbody>
                      <tr className="border-b border-slate-900/10">
                        <td className="py-5 font-bold text-slate-500 uppercase tracking-[0.15em] w-1/2 text-xs">Basic Salary</td>
                        <td className="py-5 text-[#0B3D91] font-black text-2xl brutalist-title">2,500 SAR <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.15em] ml-1">/ Month</span></td>
                      </tr>
                      <tr className="border-b border-slate-900/10">
                        <td className="py-5 font-bold text-slate-500 uppercase tracking-[0.15em] text-xs">Accommodation</td>
                        <td className="py-5 text-slate-900 font-bold tracking-wide">Company Provided Camp</td>
                      </tr>
                      <tr className="border-b border-slate-900/10">
                        <td className="py-5 font-bold text-slate-500 uppercase tracking-[0.15em] text-xs">Transportation</td>
                        <td className="py-5 text-slate-900 font-bold tracking-wide">Company Provided Bus</td>
                      </tr>
                      <tr className="border-b border-slate-900/10">
                        <td className="py-5 font-bold text-slate-500 uppercase tracking-[0.15em] text-xs">Contract Duration</td>
                        <td className="py-5 text-slate-900 font-bold tracking-wide">2 Years (Renewable)</td>
                      </tr>
                      <tr className="border-b border-slate-900/10">
                        <td className="py-5 font-bold text-slate-500 uppercase tracking-[0.15em] text-xs">Annual Leave</td>
                        <td className="py-5 text-slate-900 font-bold tracking-wide">21 Days Paid Leave</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="flex justify-between items-end mt-8">
                    <div>
                      <div className="text-4xl text-[#0B3D91] signature-font mb-2 transform -rotate-2">ITPL Contracting</div>
                      <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold brutalist-title">HR Director, ITPL</p>
                    </div>
                    <p className="text-slate-600 text-xs max-w-[200px] text-right font-medium leading-relaxed">This is an electronically generated document.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 border-t border-slate-200 flex justify-end space-x-3 shrink-0">
              <button onClick={() => setOfferComposerOpen(false)} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">Cancel</button>
              <button onClick={() => handleSendOffer(selectedCandidate.id)} className="px-6 py-2 bg-[#0B3D91] text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md flex items-center">
                <FileSignature className="w-4 h-4 mr-2" /> Send Offer to Candidate App
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// ==========================================
// COMPONENTS
// ==========================================

function SidebarItem({ icon: Icon, label, active, onClick, isRtl }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        active 
        ? 'bg-[#00A5A5] text-white shadow-md' 
        : 'text-blue-100 hover:bg-white/10 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${isRtl ? 'ml-3' : 'mr-3'} ${active ? 'text-white' : 'text-blue-300'}`} />
      {label}
    </button>
  );
}

function KPICard({ title, value, icon: Icon, color = "text-[#0B3D91]", trend, trendUp }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-slate-300 transition group">
      <div>
        <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wider">{title}</p>
        <div className="flex items-end space-x-3 rtl:space-x-reverse">
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
          {trend && (
            <span className={`text-xs font-bold mb-1 flex items-center ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
              <TrendingUp className={`w-3 h-3 mr-0.5 rtl:ml-0.5 rtl:mr-0 ${trendUp ? '' : 'rotate-180 transform'}`} /> {trend}
            </span>
          )}
        </div>
      </div>
      <div className={`p-3 rounded-full bg-slate-50 group-hover:scale-110 transition-transform ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}

function ActivityItem({ text, time, type }) {
  const colors = {
    success: "bg-green-100 text-green-600 border-green-200",
    info: "bg-blue-100 text-[#0B3D91] border-blue-200",
    warning: "bg-amber-100 text-amber-600 border-amber-200"
  };
  return (
    <div className="flex items-start">
      <div className={`w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${type === 'success' ? 'bg-green-500' : type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
      <div>
        <p className="text-sm text-slate-700">{text}</p>
        <p className="text-xs text-slate-400 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function CandidateCard({ candidate, onDragStart, onClick, isDraggable, isRtl }) {
  return (
    <div 
      draggable={isDraggable} 
      onDragStart={(e) => onDragStart(e, candidate.id)}
      onClick={onClick}
      className={`bg-white p-4 rounded-xl shadow-sm border border-slate-200 transition group ${isDraggable ? 'cursor-grab active:cursor-grabbing hover:border-[#0B3D91]' : 'cursor-pointer hover:border-slate-300'}`}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className={`font-bold text-sm ${candidate.stage === 'Rejected' ? 'text-red-700 line-through opacity-70' : 'text-[#0B3D91]'}`}>{candidate.name}</h4>
        {candidate.score > 80 ? (
          <span className="bg-teal-50 text-[#00A5A5] text-[10px] font-bold px-2 py-0.5 rounded flex items-center border border-teal-100">
            AI {candidate.score}%
          </span>
        ) : (
          <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded">
            {candidate.score}%
          </span>
        )}
      </div>
      <p className="text-xs text-slate-600 mb-2">{candidate.role}</p>
      
      {candidate.alert && (
        <div className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] px-2 py-1 rounded mb-2 flex items-center">
          <AlertCircle className="w-3 h-3 mr-1" /> {candidate.alert}
        </div>
      )}

      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-100 mt-2">
        <span className="flex items-center"><MapPin className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0" /> {candidate.nationality}</span>
        {candidate.source === "Me" && <span className="text-[#00A5A5] font-bold bg-teal-50 px-1.5 py-0.5 rounded border border-teal-100">My Candidate</span>}
      </div>
    </div>
  );
}

function AddCandidateForm({ onSubmit, onCancel, isRtl, isEmployer, showToast, jobs }) {
  const [entryMode, setEntryMode] = useState('ai'); // 'ai' or 'manual'
  const [step, setStep] = useState('upload'); // 'upload', 'parsing', 'review'
  const [extractedData, setExtractedData] = useState(null);

  // Manual form state
  const [manualData, setManualData] = useState({
    name: '', nationality: '', role: '', passportExpiry: '', visaStatus: 'None', skills: '', experience: ''
  });

  const handleUploadMock = (e) => {
    e.preventDefault();
    setStep('parsing');
    // Mock AI Parsing delay
    setTimeout(() => {
      setExtractedData({
        name: "Syed Rahman",
        nationality: "Bangladesh",
        role: "Industrial Electrician",
        score: 92,
        stage: "New", // Placed in "New" ATS stage by default
        source: isEmployer ? "Direct" : "Me",
        agentCommission: isEmployer ? 0 : 600,
        passportExpiry: "2029-05-05",
        visaStatus: "None",
        skills: ["High Voltage Wiring", "Circuit Diagnostics", "Safety Protocols", "Blueprint Reading"],
        experience: "5+ years GCC experience in commercial construction. Ex-Saudi Oger. Proven track record in large-scale industrial projects.",
        complianceAlert: "Passport valid. GAMCA medical required."
      });
      setStep('review');
    }, 2500);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    const newCandidate = {
      name: manualData.name,
      nationality: manualData.nationality,
      role: manualData.role,
      score: 75, // Default/Pending score for manual entry
      stage: "New",
      source: isEmployer ? "Direct" : "Me",
      agentCommission: isEmployer ? 0 : 600,
      passportExpiry: manualData.passportExpiry,
      visaStatus: manualData.visaStatus,
      skills: manualData.skills ? manualData.skills.split(',').map(s => s.trim()) : ["General Labor"],
      experience: manualData.experience,
      alert: ""
    };
    onSubmit(newCandidate);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full max-h-[85vh]">
      <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-[#0B3D91]">{isRtl ? 'إضافة مرشح' : 'Add Candidate Profile'}</h2>
          <p className="text-sm text-slate-500">{isRtl ? 'اختر الطريقة المفضلة لإدخال المرشح إلى النظام.' : 'Choose your preferred method to input a candidate into the system.'}</p>
        </div>
        
        {/* Toggle between AI and Manual Entry */}
        <div className="flex bg-slate-200 p-1 rounded-lg">
          <button 
            onClick={() => setEntryMode('ai')} 
            className={`px-4 py-2 rounded-md text-sm font-medium flex items-center transition ${entryMode === 'ai' ? 'bg-white shadow-sm text-[#0B3D91]' : 'text-slate-600 hover:text-slate-800'}`}
          >
            <Sparkles className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'التحليل بالذكاء الاصطناعي' : 'AI Resume Parsing'}
          </button>
          <button 
            onClick={() => setEntryMode('manual')} 
            className={`px-4 py-2 rounded-md text-sm font-medium flex items-center transition ${entryMode === 'manual' ? 'bg-white shadow-sm text-[#0B3D91]' : 'text-slate-600 hover:text-slate-800'}`}
          >
            <User className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'إدخال يدوي' : 'Manual Entry'}
          </button>
        </div>
      </div>
      
      <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
        {/* AI PARSING FLOW */}
        {entryMode === 'ai' && (
          <>
            {step === 'upload' && (
              <form onSubmit={handleUploadMock} className="space-y-6">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:border-[#00A5A5] hover:bg-teal-50/30 transition cursor-pointer">
                  <UploadCloud className="w-12 h-12 text-slate-400 mb-4" />
                  <p className="text-slate-700 font-medium mb-1">{isRtl ? 'انقر للتحميل أو اسحب وأفلت' : 'Click to upload or drag and drop'}</p>
                  <p className="text-xs text-slate-500 mb-6">PDF, DOCX up to 10MB</p>
                  <button type="submit" className="bg-[#0B3D91] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition">
                    {isRtl ? 'تحليل السيرة الذاتية' : 'Parse Resume'}
                  </button>
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <button type="button" onClick={onCancel} className="text-slate-500 hover:text-slate-800 text-sm font-medium">{isRtl ? 'إلغاء' : 'Cancel'}</button>
                  <div className="flex items-center text-xs text-slate-400">
                    <Shield className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" /> Secure & Compliant Upload
                  </div>
                </div>
              </form>
            )}
            
            {step === 'parsing' && (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 border-4 border-slate-200 border-t-[#00A5A5] rounded-full animate-spin mb-4"></div>
                <h3 className="text-lg font-bold text-[#0B3D91] mb-2">{isRtl ? 'جاري التحليل...' : 'AI is analyzing the document...'}</h3>
                <p className="text-sm text-slate-500 mb-2">Extracting skills, experience, and compliance data.</p>
                <div className="w-64 bg-slate-200 rounded-full h-1.5 mt-4 overflow-hidden">
                  <div className="bg-[#00A5A5] h-1.5 rounded-full animate-pulse w-3/4"></div>
                </div>
              </div>
            )}

            {step === 'review' && extractedData && (
              <div className="animate-slide-up space-y-6">
                <div className="flex items-center justify-between bg-gradient-to-r from-teal-50 to-blue-50 p-4 rounded-xl border border-teal-100 shadow-sm">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#00A5A5] font-bold text-2xl shadow-sm mr-4 rtl:ml-4 rtl:mr-0 border-2 border-teal-100">
                      {extractedData.score}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0B3D91] text-lg">Strong Match Found!</h4>
                      <p className="text-sm text-slate-600">This candidate is a highly recommended fit for <strong className="text-slate-800">{extractedData.role}</strong>.</p>
                    </div>
                  </div>
                  <CheckCircle className="w-10 h-10 text-[#00A5A5] opacity-20" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center">
                      <FileText className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-slate-400" /> Parsed Details
                    </h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Full Name</label>
                      <input type="text" defaultValue={extractedData.name} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-800" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Nationality</label>
                        <input type="text" defaultValue={extractedData.nationality} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-800" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Passport Expiry</label>
                        <input type="text" defaultValue={extractedData.passportExpiry} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-800" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center">
                      <Zap className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-[#00A5A5]" /> AI Analysis
                    </h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-2">Detected Skills</label>
                      <div className="flex flex-wrap gap-2">
                        {extractedData.skills.map(skill => (
                          <span key={skill} className="bg-blue-50 text-[#0B3D91] px-2.5 py-1 rounded-md text-xs font-bold border border-blue-100">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Experience Summary</label>
                      <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed">
                        {extractedData.experience}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-200 mt-4">
                  <button 
                    type="button" 
                    onClick={() => {
                      showToast("Candidate discarded and removed from process.", "error");
                      onCancel();
                    }} 
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-md text-sm font-medium transition flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:mr-0" /> {isRtl ? 'تجاهل المرشح' : 'Discard Candidate'}
                  </button>
                  <div className="flex space-x-3 rtl:space-x-reverse">
                    <button type="button" onClick={() => setStep('upload')} className="text-slate-500 hover:text-slate-800 text-sm font-medium transition px-3">
                      {isRtl ? 'إعادة التحميل' : 'Re-upload'}
                    </button>
                    <button 
                      onClick={() => onSubmit(extractedData)} 
                      className="bg-[#0B3D91] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-800 transition shadow-md flex items-center"
                    >
                      {isRtl ? 'تأكيد وإضافة إلى القائمة' : 'Confirm & Submit Candidate'} <ChevronRight className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* MANUAL ENTRY FLOW */}
        {entryMode === 'manual' && (
          <form onSubmit={handleManualSubmit} className="space-y-6 animate-slide-in">
            <div className="bg-blue-50 text-[#0B3D91] p-4 rounded-xl border border-blue-100 flex items-start">
              <FileText className="w-5 h-5 mr-3 rtl:ml-3 rtl:mr-0 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">Manually input candidate details. A base matching score will be generated automatically, and semantic matching will run in the background after submission.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Details */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2">Personal Information</h4>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Full Name *</label>
                  <input required value={manualData.name} onChange={e => setManualData({...manualData, name: e.target.value})} type="text" placeholder="e.g. John Doe" className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Nationality *</label>
                    <select required value={manualData.nationality} onChange={e => setManualData({...manualData, nationality: e.target.value})} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none">
                      <option value="">Select...</option>
                      <option value="India">India</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Bangladesh">Bangladesh</option>
                      <option value="Philippines">Philippines</option>
                      <option value="South Africa">South Africa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">{isEmployer ? 'Target Job Requisition *' : 'Target Role *'}</label>
                    {isEmployer && jobs ? (
                      <select required value={manualData.role} onChange={e => setManualData({...manualData, role: e.target.value})} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none text-slate-700">
                        <option value="">Select an active job...</option>
                        {jobs.map(j => <option key={j.id} value={j.title}>{j.title}</option>)}
                      </select>
                    ) : (
                      <input required value={manualData.role} onChange={e => setManualData({...manualData, role: e.target.value})} type="text" placeholder="e.g. Electrician" className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none" />
                    )}
                  </div>
                </div>
              </div>

              {/* Compliance Details */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-2">Compliance & Docs</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Passport Expiry *</label>
                    <input required value={manualData.passportExpiry} onChange={e => setManualData({...manualData, passportExpiry: e.target.value})} type="date" className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Current Visa Status</label>
                    <select value={manualData.visaStatus} onChange={e => setManualData({...manualData, visaStatus: e.target.value})} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none">
                      <option value="None">None</option>
                      <option value="Valid">Valid / Transferable</option>
                      <option value="Processing">Processing</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Key Skills (Comma Separated)</label>
                  <input value={manualData.skills} onChange={e => setManualData({...manualData, skills: e.target.value})} type="text" placeholder="e.g. Carpentry, Masonry, English" className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none" />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Experience Summary</label>
                <textarea value={manualData.experience} onChange={e => setManualData({...manualData, experience: e.target.value})} rows="3" placeholder="Briefly describe the candidate's past experience..." className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[#0B3D91] outline-none resize-none"></textarea>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-200 mt-6">
              <button type="button" onClick={onCancel} className="text-slate-500 hover:text-slate-800 text-sm font-medium transition">
                {isRtl ? 'إلغاء' : 'Cancel'}
              </button>
              <button type="submit" className="bg-[#0B3D91] text-white px-8 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-800 transition shadow-md flex items-center">
                {isRtl ? 'إنشاء ملف وإرسال' : 'Create Profile & Submit'} <ChevronRight className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function CandidateModal({ candidate, isEmployer, onClose, onOpenOffer, onOpenSchedule, updateCandidateStage, isRtl, showToast }) {
  const [tab, setTab] = useState('profile'); // profile, docs, timeline

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-end z-50">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-slide-in">
        
        {/* Modal Header */}
        <div className="bg-[#0B3D91] p-6 text-white shrink-0">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center">
                {candidate.name} 
                {candidate.stage === 'Rejected' && <span className="ml-3 rtl:mr-3 rtl:ml-0 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">Rejected</span>}
                {candidate.stage === 'On Hold' && <span className="ml-3 rtl:mr-3 rtl:ml-0 bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">On Hold</span>}
              </h2>
              <p className="text-blue-200 flex items-center text-sm mt-1">
                <MapPin className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" /> {candidate.nationality} • {candidate.role}
              </p>
            </div>
            <button onClick={onClose} className="text-white hover:text-slate-300 font-bold text-xl">&times;</button>
          </div>
          
          {/* Tabs */}
          <div className="flex space-x-6 rtl:space-x-reverse border-b border-white/20">
            <button onClick={() => setTab('profile')} className={`pb-2 text-sm font-medium border-b-2 transition ${tab==='profile' ? 'border-[#00A5A5] text-white' : 'border-transparent text-white/60 hover:text-white'}`}>Profile & Match</button>
            <button onClick={() => setTab('docs')} className={`pb-2 text-sm font-medium border-b-2 transition ${tab==='docs' ? 'border-[#00A5A5] text-white' : 'border-transparent text-white/60 hover:text-white'}`}>Documents</button>
            <button onClick={() => setTab('timeline')} className={`pb-2 text-sm font-medium border-b-2 transition ${tab==='timeline' ? 'border-[#00A5A5] text-white' : 'border-transparent text-white/60 hover:text-white'}`}>Timeline</button>
          </div>
        </div>

        {/* Modal Content - Scrollable */}
        <div className="p-6 flex-1 overflow-y-auto bg-slate-50 space-y-6">
          
          {/* TAB: PROFILE */}
          {tab === 'profile' && (
            <>
              <div className={`flex items-center justify-between p-4 rounded-xl border shadow-sm ${candidate.stage === 'Rejected' ? 'bg-red-50 border-red-200' : candidate.stage === 'On Hold' ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Current Stage</p>
                  <p className={`font-bold ${candidate.stage === 'Rejected' ? 'text-red-700' : candidate.stage === 'On Hold' ? 'text-amber-700' : 'text-slate-800'}`}>{candidate.stage}</p>
                </div>
                {candidate.score > 80 ? (
                  <div className="bg-teal-50 text-[#00A5A5] px-3 py-1 rounded-full border border-teal-100 flex items-center font-bold text-sm bg-white">
                    <CheckCircle className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" /> AI Match: {candidate.score}%
                  </div>
                ) : (
                  <div className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200 flex items-center font-bold text-sm bg-white">
                    Score: {candidate.score}%
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 text-[#0B3D91] p-5 rounded-xl border border-blue-100 shadow-sm">
                <h4 className="font-bold text-sm flex items-center mb-3"><CheckSquare className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> Extract / Summary</h4>
                <ul className="text-sm space-y-2 list-disc list-inside text-slate-700 font-medium">
                  {candidate.experience ? (
                    <li>{candidate.experience}</li>
                  ) : (
                    <>
                      <li>Candidate has relevant experience in the designated region.</li>
                      <li>Automatically evaluated based on historical hiring patterns for {candidate.role}.</li>
                    </>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Master Profile Data</h3>
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-slate-100">
                      <tr><td className="p-3 text-slate-500 font-medium bg-slate-50 w-1/3">Full Name</td><td className="p-3 font-semibold">{candidate.name}</td></tr>
                      <tr><td className="p-3 text-slate-500 font-medium bg-slate-50">Nationality</td><td className="p-3 font-semibold">{candidate.nationality}</td></tr>
                      <tr><td className="p-3 text-slate-500 font-medium bg-slate-50">Source</td><td className="p-3 font-semibold">{candidate.source === 'Me' ? 'Your Agency' : 'Direct Application'}</td></tr>
                      <tr><td className="p-3 text-slate-500 font-medium bg-slate-50">Extracted Skills</td><td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {candidate.skills ? candidate.skills.map(s => <span key={s} className="bg-slate-100 px-2 py-0.5 rounded text-xs border border-slate-200">{s}</span>) : ["Safety", "Manual Labor", "Communication"].map(s => <span key={s} className="bg-slate-100 px-2 py-0.5 rounded text-xs border border-slate-200">{s}</span>)}
                        </div>
                      </td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB: DOCUMENTS */}
          {tab === 'docs' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                  <h3 className="font-bold text-slate-800">Compliance & Visas</h3>
                  {candidate.alert && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded font-bold">{candidate.alert}</span>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Passport Status</p>
                    <p className="font-bold flex items-center">
                      Exp: {candidate.passportExpiry} 
                      {candidate.alert ? <AlertCircle className="w-4 h-4 ml-2 text-amber-500"/> : <CheckCircle className="w-4 h-4 ml-2 text-green-500"/>}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Visa Processing</p>
                    <p className="font-bold flex items-center">
                      {candidate.visaStatus}
                      {candidate.visaStatus === 'Valid' && <CheckCircle className="w-4 h-4 ml-2 text-green-500"/>}
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="font-bold text-lg pt-2">Uploaded Files</h3>
              {[
                { name: "Original_Resume.pdf", type: "Verified", date: "Oct 12, 2024" },
                { name: "Passport_Scan.jpg", type: "Verified", date: "Oct 12, 2024" },
                { name: "GAMCA_Medical.pdf", type: "Pending", date: "-" }
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                  <div className="flex items-center">
                    <FileText className="w-8 h-8 text-blue-300 mr-3 rtl:ml-3 rtl:mr-0" />
                    <div>
                      <p className="font-bold text-sm text-[#0B3D91]">{doc.name}</p>
                      <p className="text-xs text-slate-500">Uploaded: {doc.date}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${doc.type === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {doc.type}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* TAB: TIMELINE */}
          {tab === 'timeline' && (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-lg mb-6">Application Timeline</h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                {[
                  { title: "Application Received", desc: "Profile added into the Master Pool.", time: "Oct 12, 10:00 AM", done: true },
                  { title: "AI Matched", desc: "Initial parsing and semantic scoring.", time: "Oct 12, 10:02 AM", done: true },
                  { title: "Screening Passed", desc: "Agent verified basic compliance.", time: "Oct 14, 2:30 PM", done: candidate.stage !== 'New' && candidate.stage !== 'AI Shortlisted' },
                  { title: "Interview Scheduled", desc: "Pending technical interview.", time: "Pending", done: candidate.stage === 'Interview' || candidate.stage === 'Offer' || candidate.stage === 'Hired' },
                  { title: "Offer Generated", desc: "Awaiting employer signature.", time: "Pending", done: candidate.stage === 'Offer' || candidate.stage === 'Hired' }
                ].map((event, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm ${event.done ? 'bg-[#00A5A5] text-white' : 'bg-slate-200 text-slate-400'}`}>
                      {event.done ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center justify-between mb-1">
                        <div className={`font-bold text-sm ${event.done ? 'text-slate-800' : 'text-slate-400'}`}>{event.title}</div>
                        <div className="text-xs text-slate-400">{event.time}</div>
                      </div>
                      <div className="text-slate-500 text-sm">{event.desc}</div>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          )}

        </div>

        {/* Action Footer (Role Based) */}
        <div className="p-6 border-t border-slate-200 bg-white shrink-0">
          {isEmployer ? (
            <div className="flex justify-between items-center w-full">
              {/* Quick Actions (Reject/Hold) */}
              <div className="flex space-x-2 rtl:space-x-reverse">
                <button 
                  onClick={() => { updateCandidateStage(candidate.id, 'Rejected'); onClose(); }} 
                  title="Reject Candidate"
                  className="px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition shadow-sm border border-red-100 flex items-center justify-center group"
                >
                  <XCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
                <button 
                  onClick={() => { updateCandidateStage(candidate.id, 'On Hold'); onClose(); }} 
                  title="Put On Hold"
                  className="px-4 py-3 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition shadow-sm border border-amber-100 flex items-center justify-center group"
                >
                  <PauseCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Primary Pipeline Actions */}
              <div className="flex space-x-3 rtl:space-x-reverse flex-1 ml-4 rtl:mr-4 rtl:ml-0">
                <button onClick={onOpenSchedule} className="flex-1 bg-white border border-slate-300 text-slate-700 py-3 rounded-lg font-bold hover:bg-slate-50 transition shadow-sm">
                  {isRtl ? 'جدولة مقابلة' : 'Schedule Interview'}
                </button>
                <button onClick={onOpenOffer} className="flex-1 bg-[#00A5A5] text-white py-3 rounded-lg font-bold hover:bg-teal-600 transition shadow-md flex items-center justify-center whitespace-nowrap">
                  <FileSignature className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 shrink-0" /> {isRtl ? 'إنشاء خطاب عرض' : 'Generate Offer'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-center">
              <div className="bg-amber-50 text-amber-700 p-3 rounded-lg text-sm flex items-center justify-center border border-amber-200 mb-4">
                <AlertCircle className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {isRtl ? 'لا يمكنك إنشاء العروض أو الجدولة.' : 'You cannot generate offers or schedule interviews.'}
              </div>
              <button className="w-full bg-white border border-slate-300 text-slate-700 py-3 rounded-lg font-bold hover:bg-slate-100 transition">
                Upload Additional Documents
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}