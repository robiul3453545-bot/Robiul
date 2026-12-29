import { useState, useEffect, type FormEvent } from 'react';
import {
  LayoutDashboard,
  Inbox,
  FileEdit,
  Bot,
  Settings,
  LogOut,
  ExternalLink,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle,
  Trash2,
  Download,
  Search,
  Eye,
  Key,
  Save,
  Globe,
  Sparkles,
  Plus,
  RotateCcw,
  Sun,
  Moon,
  X,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_SYSTEM_PROMPT } from './AIChatAssistant';

export interface Inquiry {
  id: string;
  name: string;
  email?: string;
  phone: string;
  service: string;
  message: string;
  date: string;
  status: 'new' | 'contacted' | 'closed';
}

const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: 'demo-1',
    name: 'তানভীর আহমেদ',
    email: 'tanvir.example@gmail.com',
    phone: '+8801712345678',
    service: 'ই-কমার্স এসইও ও গুগল শপিং অ্যাডস',
    message: 'আমাদের ক্লথিং ব্র্যান্ডের জন্য গুগল অ্যাডস ও এসইও সার্ভিস নিতে চাই। মাসিক বাজেট ৫০ হাজার টাকা।',
    date: new Date(Date.now() - 3600000 * 2).toISOString(),
    status: 'new',
  },
  {
    id: 'demo-2',
    name: 'Rafiqul Islam',
    email: 'rafiqul.example@gmail.com',
    phone: '+8801898765432',
    service: 'Social Media Marketing',
    message: 'Looking for full Facebook & Instagram page management and lead ads for our real estate business.',
    date: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: 'contacted',
  },
];

const ADMIN_TEXTS = {
  bn: {
    portalTitle: 'রবিকনিক অ্যাডমিন পোর্টাল',
    portalSubtitle: 'অ্যাডমিন প্যানেলে লগইন করুন',
    usernameLabel: 'ইউজারনেম (Username)',
    passwordLabel: 'পাসওয়ার্ড (Password)',
    defaultPassHint: 'ডিফল্ট লগইন:',
    loginBtn: 'প্রবেশ করুন (Login)',
    backToSite: '← ওয়েবসাইটে ফিরে যান',
    loginError: 'ইউজারনেম বা পাসওয়ার্ড ভুল হয়েছে!',
    controlCenter: 'কন্ট্রোল সেন্টার',
    tabDashboard: 'ড্যাশবোর্ড',
    tabInquiries: 'মেসেজ ও লিড',
    tabCms: 'কনটেন্ট এডিটর',
    tabAi: 'AI অ্যাসিস্ট্যান্ট',
    tabSettings: 'সেটিংস',
    viewSite: 'ওয়েবসাইটে যান',
    logout: 'লগআউট',
    welcomeHeader: 'স্বাগতম, রবিউল!',
    welcomeSub: 'Robiconic Digital কন্ট্রোল প্যানেল',
    langLabel: 'ভাষা:',
    localNote:
      'নোট: বর্তমানে সব লিড, CMS পরিবর্তন ও পাসওয়ার্ড এই ব্রাউজারে (localStorage) সেভ থাকে। সব ডিভাইস থেকে একসাথে দেখতে চাইলে পরে Supabase/Firebase যুক্ত করতে পারবেন।',
    kpiTotalLeads: 'মোট লিড',
    kpiNewBadge: 'নতুন',
    kpiContacted: 'যোগাযোগকৃত',
    kpiServices: 'অ্যাক্টিভ সার্ভিস',
    kpiRoas: 'গড় ROAS',
    recentLeadsTitle: 'সর্বশেষ মেসেজ ও লিড',
    viewAllBtn: 'সবগুলো দেখুন',
    addLeadBtn: 'নতুন লিড যোগ করুন',
    addLeadTitle: 'ম্যানুয়ালি নতুন লিড যোগ করুন',
    searchPlaceholder: 'নাম, ইমেইল, ফোন বা সার্ভিস দিয়ে খুঁজুন...',
    allStatus: 'সব স্ট্যাটাস',
    statusNew: 'নতুন (New)',
    statusContacted: 'যোগাযোগকৃত',
    statusClosed: 'সম্পন্ন (Closed)',
    exportCsv: 'Export CSV',
    colName: 'গ্রাহক',
    colPhone: 'ফোন / WhatsApp',
    colService: 'সার্ভিস',
    colDate: 'তারিখ',
    colStatus: 'স্ট্যাটাস',
    colActions: 'অ্যাকশন',
    noInquiries: 'কোনো মেসেজ পাওয়া যায়নি।',
    modalTitle: 'মেসেজের বিস্তারিত তথ্য',
    modalCustomer: 'গ্রাহকের নাম:',
    modalEmail: 'ইমেইল ঠিকানা:',
    modalPhone: 'ফোন / হোয়াটসঅ্যাপ:',
    modalService: 'আবেদিত সার্ভিস:',
    modalMessage: 'বার্তা (Message):',
    modalNoNote: 'কোনো অতিরিক্ত নোট দেননি।',
    modalSendWa: 'WhatsApp মেসেজ',
    modalReplyEmail: 'ইমেইলে উত্তর দিন',
    modalClose: 'বন্ধ করুন',
    deleteConfirm: 'আপনি কি এই মেসেজটি মুছে ফেলতে চান?',
    cmsHeroTitle: 'হিরো সেকশন কনটেন্ট (Hero Section)',
    cmsKickerLabel: 'ছোট ট্যাগলাইন (Kicker Text)',
    cmsLeadLabel: 'বর্ণনা (Hero Lead Description)',
    cmsContactTitle: 'যোগাযোগের তথ্য (Contact Information)',
    cmsEmailLabel: 'ইমেইল ঠিকানা',
    cmsPhoneLabel: 'ফোন বা হোয়াটসঅ্যাপ নম্বর',
    cmsLocationLabel: 'অফিস লোকেশন (Location)',
    cmsSaveBtn: 'পরিবর্তন সেভ করুন',
    cmsResetBtn: 'ডিফল্টে রিসেট করুন',
    cmsSaveSuccess: 'সফলভাবে সেভ হয়েছে!',
    cmsResetSuccess: 'ডিফল্ট কনটেন্ট ফিরে এসেছে!',
    aiTitle: 'Gemini AI অ্যাসিস্ট্যান্ট প্রম্পট',
    aiSubtitle: 'AI কাস্টমারদের সাথে কীভাবে কথা বলবে তা নির্ধারণ করুন (লাইভ চ্যাটে সাথে সাথে কার্যকর হবে)',
    aiPromptLabel: 'AI সিস্টেম ইন্সট্রাকশন (System Instructions)',
    aiModelNote: 'বর্তমানে সক্রিয় মডেল ফলব্যাক: Gemini Flash (বাংলা ও ইংরেজি উভয় ভাষায় উত্তর দেয়)।',
    aiSaveBtn: 'AI সেটিংস সেভ করুন',
    aiResetBtn: 'ডিফল্ট প্রম্পট',
    aiSaveSuccess: 'AI প্রম্পট আপডেট হয়েছে!',
    settingsPassTitle: 'পাসওয়ার্ড পরিবর্তন করুন',
    settingsNewPass: 'নতুন অ্যাডমিন পাসওয়ার্ড',
    settingsConfirmPass: 'পাসওয়ার্ড নিশ্চিত করুন',
    settingsNewPassPlaceholder: 'কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড...',
    settingsConfirmPassPlaceholder: 'একই পাসওয়ার্ড আবার লিখুন...',
    settingsUpdateBtn: 'পাসওয়ার্ড আপডেট করুন',
    settingsPassUpdated: 'পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে! এখন থেকে শুধু নতুন পাসওয়ার্ড কাজ করবে।',
    settingsPassMin: 'কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।',
    settingsPassMismatch: 'দুটি পাসওয়ার্ড মেলেনি!',
    settingsResetAllPass: 'ডিফল্ট পাসওয়ার্ডে ফিরুন',
  },
  en: {
    portalTitle: 'Robiconic Admin Portal',
    portalSubtitle: 'Sign in to Admin Dashboard',
    usernameLabel: 'Username',
    passwordLabel: 'Password',
    defaultPassHint: 'Default login:',
    loginBtn: 'Sign In (Login)',
    backToSite: '← Back to Website',
    loginError: 'Incorrect username or password!',
    controlCenter: 'Control Center',
    tabDashboard: 'Dashboard',
    tabInquiries: 'Inquiries & Leads',
    tabCms: 'Content Editor',
    tabAi: 'AI Assistant',
    tabSettings: 'Settings',
    viewSite: 'View Live Site',
    logout: 'Logout',
    welcomeHeader: 'Welcome, Robiul!',
    welcomeSub: 'Robiconic Digital Control Center',
    langLabel: 'Language:',
    localNote:
      'Note: Leads, CMS edits, and password changes are stored locally in this browser (localStorage). Connect a database like Supabase or Firebase later for multi-device cloud sync.',
    kpiTotalLeads: 'Total Leads',
    kpiNewBadge: 'New',
    kpiContacted: 'Contacted',
    kpiServices: 'Active Services',
    kpiRoas: 'Average ROAS',
    recentLeadsTitle: 'Recent Inquiries & Leads',
    viewAllBtn: 'View All',
    addLeadBtn: 'Add Lead',
    addLeadTitle: 'Add a New Lead Manually',
    searchPlaceholder: 'Search by name, email, phone, or service...',
    allStatus: 'All Statuses',
    statusNew: 'New',
    statusContacted: 'Contacted',
    statusClosed: 'Closed',
    exportCsv: 'Export CSV',
    colName: 'Customer',
    colPhone: 'Phone / WhatsApp',
    colService: 'Service',
    colDate: 'Date',
    colStatus: 'Status',
    colActions: 'Actions',
    noInquiries: 'No inquiries found.',
    modalTitle: 'Inquiry Details',
    modalCustomer: 'Customer Name:',
    modalEmail: 'Email Address:',
    modalPhone: 'Phone / WhatsApp:',
    modalService: 'Requested Service:',
    modalMessage: 'Message Content:',
    modalNoNote: 'No additional message provided.',
    modalSendWa: 'WhatsApp',
    modalReplyEmail: 'Reply by Email',
    modalClose: 'Close',
    deleteConfirm: 'Are you sure you want to delete this inquiry?',
    cmsHeroTitle: 'Hero Section Content',
    cmsKickerLabel: 'Kicker / Top Tagline',
    cmsLeadLabel: 'Hero Lead Description',
    cmsContactTitle: 'Contact Information',
    cmsEmailLabel: 'Email Address',
    cmsPhoneLabel: 'Phone / WhatsApp Number',
    cmsLocationLabel: 'Office Location',
    cmsSaveBtn: 'Save Changes',
    cmsResetBtn: 'Reset Defaults',
    cmsSaveSuccess: 'Changes saved successfully!',
    cmsResetSuccess: 'Reset to default content!',
    aiTitle: 'Gemini AI Assistant Configuration',
    aiSubtitle: 'Define how the AI answers customer questions (takes effect immediately in live chat)',
    aiPromptLabel: 'AI System Instructions',
    aiModelNote: 'Active model fallback: Gemini Flash (responds in both Bengali and English).',
    aiSaveBtn: 'Save AI Settings',
    aiResetBtn: 'Reset Default',
    aiSaveSuccess: 'AI Prompt updated successfully!',
    settingsPassTitle: 'Change Password',
    settingsNewPass: 'New Admin Password',
    settingsConfirmPass: 'Confirm New Password',
    settingsNewPassPlaceholder: 'At least 6 characters...',
    settingsConfirmPassPlaceholder: 'Re-enter new password...',
    settingsUpdateBtn: 'Update Password',
    settingsPassUpdated: 'Password updated! Only your new password will work from now on.',
    settingsPassMin: 'Password must be at least 6 characters long.',
    settingsPassMismatch: 'Passwords do not match!',
    settingsResetAllPass: 'Reset to default password',
  },
};

export function AdminPanel({ onExit }: { onExit: () => void }) {
  const { language, toggleLanguage, t } = useLanguage();
  const at = ADMIN_TEXTS[language];

  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_auth') === 'true';
  });

  const [hasCustomPassword, setHasCustomPassword] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('admin_custom_password'));
  });

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<'dashboard' | 'inquiries' | 'cms' | 'ai' | 'settings'>('dashboard');

  // Inquiries State
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    try {
      const saved = localStorage.getItem('robiconic_inquiries');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore invalid JSON
    }
    return DEFAULT_INQUIRIES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'new' | 'contacted' | 'closed'>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', service: '', message: '' });

  // CMS Content State
  const [cmsHeroKicker, setCmsHeroKicker] = useState(() => localStorage.getItem('cms_hero_kicker') || t.hero.kicker);
  const [cmsHeroLead, setCmsHeroLead] = useState(() => localStorage.getItem('cms_hero_lead') || t.hero.lead);
  const [cmsEmail, setCmsEmail] = useState(() => localStorage.getItem('cms_email') || t.contact.email);
  const [cmsPhone, setCmsPhone] = useState(() => localStorage.getItem('cms_phone') || '');
  const [cmsLocation, setCmsLocation] = useState(() => localStorage.getItem('cms_location') || t.contact.location);
  const [cmsNotice, setCmsNotice] = useState<string | null>(null);

  // AI Prompt State
  const [aiSystemPrompt, setAiSystemPrompt] = useState(
    () => localStorage.getItem('admin_ai_prompt') || DEFAULT_SYSTEM_PROMPT
  );
  const [aiSaveSuccess, setAiSaveSuccess] = useState(false);

  // Password Change State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Keep default CMS values synced with active language when no override exists
  useEffect(() => {
    if (!localStorage.getItem('cms_hero_kicker')) setCmsHeroKicker(t.hero.kicker);
    if (!localStorage.getItem('cms_hero_lead')) setCmsHeroLead(t.hero.lead);
    if (!localStorage.getItem('cms_location')) setCmsLocation(t.contact.location);
  }, [language, t]);

  // Persist inquiries
  useEffect(() => {
    try {
      localStorage.setItem('robiconic_inquiries', JSON.stringify(inquiries));
    } catch {
      // Ignore quota errors
    }
  }, [inquiries]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const storedPass = localStorage.getItem('admin_custom_password') || 'admin123';
    const normalizedUser = username.trim().toLowerCase();
    if ((normalizedUser === 'admin' || normalizedUser === 'robiul') && password === storedPass) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError(at.loginError);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    setPassword('');
  };

  const updateStatus = (id: string, status: Inquiry['status']) => {
    setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    if (selectedInquiry?.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const deleteInquiry = (id: string) => {
    if (window.confirm(at.deleteConfirm)) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
    }
  };

  const handleAddLead = (e: FormEvent) => {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.phone.trim()) return;
    const entry: Inquiry = {
      id: Date.now().toString(),
      name: newLead.name.trim(),
      email: newLead.email.trim() || undefined,
      phone: newLead.phone.trim(),
      service: newLead.service.trim() || (language === 'bn' ? 'সাধারণ অনুসন্ধান' : 'General Inquiry'),
      message: newLead.message.trim(),
      date: new Date().toISOString(),
      status: 'new',
    };
    setInquiries((prev) => [entry, ...prev]);
    setNewLead({ name: '', email: '', phone: '', service: '', message: '' });
    setShowAddLead(false);
  };

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Service', 'Message', 'Date', 'Status'];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = inquiries.map((i) => [
      i.id,
      escapeCell(i.name),
      escapeCell(i.email || ''),
      escapeCell(i.phone),
      escapeCell(i.service),
      escapeCell(i.message),
      i.date,
      i.status,
    ]);
    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `robiconic_leads_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const saveCms = () => {
    localStorage.setItem('cms_hero_kicker', cmsHeroKicker.trim());
    localStorage.setItem('cms_hero_lead', cmsHeroLead.trim());
    localStorage.setItem('cms_email', cmsEmail.trim());
    if (cmsPhone.trim()) {
      localStorage.setItem('cms_phone', cmsPhone.trim());
    } else {
      localStorage.removeItem('cms_phone');
    }
    localStorage.setItem('cms_location', cmsLocation.trim());
    setCmsNotice(at.cmsSaveSuccess);
    window.setTimeout(() => setCmsNotice(null), 3000);
  };

  const resetCms = () => {
    localStorage.removeItem('cms_hero_kicker');
    localStorage.removeItem('cms_hero_lead');
    localStorage.removeItem('cms_email');
    localStorage.removeItem('cms_phone');
    localStorage.removeItem('cms_location');
    setCmsHeroKicker(t.hero.kicker);
    setCmsHeroLead(t.hero.lead);
    setCmsEmail(t.contact.email);
    setCmsPhone('');
    setCmsLocation(t.contact.location);
    setCmsNotice(at.cmsResetSuccess);
    window.setTimeout(() => setCmsNotice(null), 3000);
  };

  const saveAiPrompt = () => {
    localStorage.setItem('admin_ai_prompt', aiSystemPrompt.trim() || DEFAULT_SYSTEM_PROMPT);
    setAiSaveSuccess(true);
    window.setTimeout(() => setAiSaveSuccess(false), 3000);
  };

  const resetAiPrompt = () => {
    localStorage.removeItem('admin_ai_prompt');
    setAiSystemPrompt(DEFAULT_SYSTEM_PROMPT);
    setAiSaveSuccess(true);
    window.setTimeout(() => setAiSaveSuccess(false), 3000);
  };

  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setPasswordStatus({ type: 'error', text: at.settingsPassMin });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', text: at.settingsPassMismatch });
      return;
    }
    localStorage.setItem('admin_custom_password', newPassword);
    setHasCustomPassword(true);
    setNewPassword('');
    setConfirmPassword('');
    setPasswordStatus({ type: 'success', text: at.settingsPassUpdated });
  };

  const filteredInquiries = inquiries.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q) ||
      item.phone.includes(searchQuery) ||
      item.service.toLowerCase().includes(q);
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const newLeadsCount = inquiries.filter((i) => i.status === 'new').length;
  const contactedLeadsCount = inquiries.filter((i) => i.status === 'contacted').length;

  const navItems: Array<{
    id: typeof activeTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: 'dashboard', label: at.tabDashboard, icon: LayoutDashboard },
    { id: 'inquiries', label: at.tabInquiries, icon: Inbox, badge: newLeadsCount },
    { id: 'cms', label: at.tabCms, icon: FileEdit },
    { id: 'ai', label: at.tabAi, icon: Bot },
    { id: 'settings', label: at.tabSettings, icon: Settings },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a1330] via-[#0f2257] to-[#1a3c8e] flex items-center justify-center p-4 relative">
        <div className="absolute top-6 right-6">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md hover:bg-white/20 transition-all"
          >
            <Globe className="h-4 w-4 text-[#1ea5e8]" />
            <span className={language === 'bn' ? 'font-extrabold text-[#f8701a]' : 'opacity-70'}>বাংলা</span>
            <span className="opacity-40">/</span>
            <span className={language === 'en' ? 'font-extrabold text-[#f8701a]' : 'opacity-70'}>EN</span>
          </button>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-2xl text-white">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8701a] shadow-lg shadow-[#f8701a]/30">
              <Key className="h-7 w-7 text-white" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{at.portalTitle}</h2>
            <p className="mt-1 text-sm text-blue-200">{at.portalSubtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            {loginError && (
              <div role="alert" className="rounded-lg bg-red-500/20 border border-red-500/50 p-3 text-xs text-red-100">
                {loginError}
              </div>
            )}
            <div>
              <label htmlFor="admin-username" className="block text-xs font-semibold text-blue-100 uppercase tracking-wider mb-1.5">
                {at.usernameLabel}
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#f8701a] focus:bg-white/15 transition-all"
                required
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-blue-100 uppercase tracking-wider mb-1.5">
                {at.passwordLabel}
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#f8701a] focus:bg-white/15 transition-all"
                required
              />
              {!hasCustomPassword && (
                <p className="mt-1.5 text-[11px] text-blue-200">
                  {at.defaultPassHint} <code className="bg-black/30 px-1.5 py-0.5 rounded">admin / admin123</code>
                </p>
              )}
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#f8701a] py-3 text-sm font-bold text-white shadow-lg shadow-[#f8701a]/40 hover:bg-[#e25f0c] transition-all"
            >
              {at.loginBtn}
            </button>
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={onExit}
                className="text-xs text-white/70 hover:text-white transition-colors"
              >
                {at.backToSite}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fc] dark:bg-[#0a1330] text-[#14213f] dark:text-[#eef3ff] flex flex-col md:flex-row">
      {/* Sidebar / Mobile top nav */}
      <aside className="w-full md:w-64 bg-[#0f2257] text-white flex flex-col shrink-0">
        <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h1 className="font-display font-extrabold text-lg tracking-tight">Robiconic Admin</h1>
            </div>
            <p className="text-xs text-blue-200 mt-0.5">{at.controlCenter}</p>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onExit}
              aria-label={at.viewSite}
              className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <ExternalLink className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              aria-label={at.logout}
              className="rounded-lg border border-red-400/30 p-2 text-red-200 hover:bg-red-500/20"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Admin navigation"
          className="flex md:flex-col gap-1 p-3 md:p-4 overflow-x-auto md:flex-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`shrink-0 md:w-full flex items-center justify-between gap-2.5 px-3.5 md:px-4 py-2.5 md:py-3 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive ? 'bg-[#f8701a] text-white shadow-lg' : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge && item.badge > 0 ? (
                  <span className="bg-emerald-500 text-white text-[11px] px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex flex-col p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-all"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{at.viewSite}</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-400/30 px-4 py-2 text-xs font-bold text-red-200 hover:bg-red-500/20 transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span>{at.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#dde6f2] dark:border-[#233468]">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1a3c8e] dark:text-white">
              {activeTab === 'dashboard' && at.welcomeHeader}
              {activeTab === 'inquiries' && at.tabInquiries}
              {activeTab === 'cms' && at.tabCms}
              {activeTab === 'ai' && at.tabAi}
              {activeTab === 'settings' && at.tabSettings}
            </h2>
            <p className="text-sm text-[#58637f] dark:text-[#a6b3d6] mt-0.5">{at.welcomeSub}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dde6f2] bg-white text-[#14213f] shadow-sm hover:border-[#f8701a] dark:border-[#233468] dark:bg-[#132050] dark:text-white"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex h-9 items-center gap-2 rounded-xl border border-[#dde6f2] bg-white px-3.5 text-xs font-bold shadow-sm hover:border-[#f8701a] transition-all dark:border-[#233468] dark:bg-[#132050]"
            >
              <Globe className="h-4 w-4 text-[#0c77bb] dark:text-[#1ea5e8]" />
              <span>
                {at.langLabel} <strong className="text-[#f8701a]">{language === 'bn' ? 'বাংলা' : 'EN'}</strong>
              </span>
            </button>
          </div>
        </div>

        {/* Storage honesty notice */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#0c77bb]/25 bg-[#e8f4fc] px-4 py-3 text-xs text-[#0f2257] dark:border-[#1ea5e8]/30 dark:bg-[#132050] dark:text-[#b8d4f8]">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#0c77bb] dark:text-[#1ea5e8]" />
          <p className="leading-relaxed">{at.localNote}</p>
        </div>

        {/* Tab 1: Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#dde6f2] bg-white p-5 shadow-sm dark:border-[#233468] dark:bg-[#132050]">
                <p className="text-xs font-bold text-[#58637f] uppercase tracking-wider dark:text-[#a6b3d6]">
                  {at.kpiTotalLeads}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-[#1a3c8e] dark:text-white">{inquiries.length}</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-300 px-2 py-1 rounded-lg">
                    +{newLeadsCount} {at.kpiNewBadge}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde6f2] bg-white p-5 shadow-sm dark:border-[#233468] dark:bg-[#132050]">
                <p className="text-xs font-bold text-[#58637f] uppercase tracking-wider dark:text-[#a6b3d6]">
                  {at.kpiContacted}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-[#0c77bb] dark:text-[#1ea5e8]">
                    {contactedLeadsCount}
                  </span>
                  <span className="text-xs text-[#58637f] dark:text-[#a6b3d6]">{at.statusContacted}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde6f2] bg-white p-5 shadow-sm dark:border-[#233468] dark:bg-[#132050]">
                <p className="text-xs font-bold text-[#58637f] uppercase tracking-wider dark:text-[#a6b3d6]">
                  {at.kpiServices}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-[#f8701a]">{t.services.length}</span>
                  <span className="text-xs text-[#58637f] dark:text-[#a6b3d6]">SEO, SEM, SMM, Ads</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde6f2] bg-white p-5 shadow-sm dark:border-[#233468] dark:bg-[#132050]">
                <p className="text-xs font-bold text-[#58637f] uppercase tracking-wider dark:text-[#a6b3d6]">
                  {at.kpiRoas}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-[#1a3c8e] dark:text-white">3x+</span>
                  <span className="text-xs text-[#58637f] dark:text-[#a6b3d6]">Target ROI</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dde6f2] bg-white p-6 shadow-sm dark:border-[#233468] dark:bg-[#132050]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#dde6f2] dark:border-[#233468]">
                <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white">
                  {at.recentLeadsTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs font-bold text-[#f8701a] hover:underline"
                >
                  {at.viewAllBtn} ({inquiries.length}) →
                </button>
              </div>

              <div className="mt-4 divide-y divide-[#dde6f2] dark:divide-[#233468]">
                {inquiries.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#58637f] dark:text-[#a6b3d6]">{at.noInquiries}</p>
                ) : (
                  inquiries.slice(0, 5).map((item) => (
                    <div key={item.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-[#14213f] dark:text-white">{item.name}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              item.status === 'new'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : item.status === 'contacted'
                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                            }`}
                          >
                            {item.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs text-[#58637f] dark:text-[#a6b3d6] mt-0.5 truncate">
                          {item.phone}
                          {item.email ? ` · ${item.email}` : ''} · {item.service}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#dde6f2] px-2.5 py-1.5 text-xs font-semibold hover:bg-[#f2f7fc] dark:border-[#233468] dark:hover:bg-white/10"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Inquiries Inbox */}
        {activeTab === 'inquiries' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dde6f2] bg-white p-4 dark:border-[#233468] dark:bg-[#132050]">
              <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                <Search className="h-4 w-4 text-[#58637f] shrink-0" />
                <input
                  type="text"
                  placeholder={at.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder-[#58637f] dark:text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
                  className="rounded-lg border border-[#dde6f2] bg-white px-3 py-1.5 text-xs font-semibold outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                >
                  <option value="all">
                    {at.allStatus} ({inquiries.length})
                  </option>
                  <option value="new">{at.statusNew}</option>
                  <option value="contacted">{at.statusContacted}</option>
                  <option value="closed">{at.statusClosed}</option>
                </select>

                <button
                  type="button"
                  onClick={() => setShowAddLead(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#f8701a] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#e25f0c]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{at.addLeadBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={exportCSV}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#dde6f2] bg-[#f8fafc] px-3 py-1.5 text-xs font-bold text-[#14213f] hover:bg-[#f2f7fc] dark:border-[#233468] dark:bg-[#0f1a40] dark:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{at.exportCsv}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dde6f2] bg-white overflow-hidden shadow-sm dark:border-[#233468] dark:bg-[#132050]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f8fafc] dark:bg-[#0f1a40] text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] uppercase tracking-wider border-b border-[#dde6f2] dark:border-[#233468]">
                    <tr>
                      <th className="px-5 py-4">{at.colName}</th>
                      <th className="px-5 py-4">{at.colPhone}</th>
                      <th className="px-5 py-4">{at.colService}</th>
                      <th className="px-5 py-4">{at.colDate}</th>
                      <th className="px-5 py-4">{at.colStatus}</th>
                      <th className="px-5 py-4 text-right">{at.colActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dde6f2] dark:divide-[#233468]">
                    {filteredInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-sm text-[#58637f] dark:text-[#a6b3d6]">
                          {at.noInquiries}
                        </td>
                      </tr>
                    ) : (
                      filteredInquiries.map((item) => (
                        <tr key={item.id} className="hover:bg-[#f8fafc] dark:hover:bg-white/5 transition-colors">
                          <td className="px-5 py-4">
                            <p className="font-bold text-[#14213f] dark:text-white">{item.name}</p>
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="text-xs text-[#58637f] hover:text-[#f8701a] dark:text-[#a6b3d6]"
                              >
                                {item.email}
                              </a>
                            )}
                          </td>
                          <td className="px-5 py-4 text-sm font-mono text-[#0c77bb] dark:text-[#1ea5e8] whitespace-nowrap">
                            {item.phone}
                          </td>
                          <td className="px-5 py-4 text-sm">
                            <span className="inline-block rounded-md bg-[#f2f7fc] px-2.5 py-1 text-xs font-semibold text-[#1a3c8e] dark:bg-[#0f1a40] dark:text-[#1ea5e8]">
                              {item.service}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs text-[#58637f] dark:text-[#a6b3d6] whitespace-nowrap">
                            {new Date(item.date).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={item.status}
                              onChange={(e) => updateStatus(item.id, e.target.value as Inquiry['status'])}
                              className={`rounded-lg px-2.5 py-1 text-xs font-bold outline-none border cursor-pointer ${
                                item.status === 'new'
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300'
                                  : item.status === 'contacted'
                                  ? 'bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950/60 dark:border-blue-800 dark:text-blue-300'
                                  : 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300'
                              }`}
                            >
                              <option value="new">{at.statusNew}</option>
                              <option value="contacted">{at.statusContacted}</option>
                              <option value="closed">{at.statusClosed}</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedInquiry(item)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg dark:hover:bg-blue-950/40"
                                title={at.modalTitle}
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {item.email && (
                                <a
                                  href={`mailto:${item.email}`}
                                  className="p-1.5 text-[#0c77bb] hover:bg-sky-50 rounded-lg dark:hover:bg-sky-950/40"
                                  title={at.modalReplyEmail}
                                >
                                  <Mail className="h-4 w-4" />
                                </a>
                              )}
                              <a
                                href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg dark:hover:bg-emerald-950/40"
                                title="WhatsApp"
                              >
                                <MessageSquare className="h-4 w-4" />
                              </a>
                              <a
                                href={`tel:${item.phone}`}
                                className="p-1.5 text-[#f8701a] hover:bg-orange-50 rounded-lg dark:hover:bg-orange-950/40"
                                title="Call"
                              >
                                <Phone className="h-4 w-4" />
                              </a>
                              <button
                                type="button"
                                onClick={() => deleteInquiry(item.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg dark:hover:bg-red-950/40"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: CMS Content Editor */}
        {activeTab === 'cms' && (
          <div className="mt-6 space-y-6 max-w-3xl">
            <div className="rounded-2xl border border-[#dde6f2] bg-white p-6 shadow-sm dark:border-[#233468] dark:bg-[#132050] space-y-5">
              <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white border-b border-[#dde6f2] pb-3 dark:border-[#233468]">
                {at.cmsHeroTitle}
              </h3>

              <div>
                <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.cmsKickerLabel}
                </label>
                <input
                  type="text"
                  value={cmsHeroKicker}
                  onChange={(e) => setCmsHeroKicker(e.target.value)}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.cmsLeadLabel}
                </label>
                <textarea
                  rows={3}
                  value={cmsHeroLead}
                  onChange={(e) => setCmsHeroLead(e.target.value)}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white border-b border-[#dde6f2] pt-4 pb-3 dark:border-[#233468]">
                {at.cmsContactTitle}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                    {at.cmsEmailLabel}
                  </label>
                  <input
                    type="email"
                    value={cmsEmail}
                    onChange={(e) => setCmsEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                    {at.cmsPhoneLabel}
                  </label>
                  <input
                    type="text"
                    placeholder="+880 1XXX-XXXXXX"
                    value={cmsPhone}
                    onChange={(e) => setCmsPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.cmsLocationLabel}
                </label>
                <input
                  type="text"
                  value={cmsLocation}
                  onChange={(e) => setCmsLocation(e.target.value)}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={saveCms}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f8701a] px-6 py-3 font-display text-sm font-bold text-white shadow-lg shadow-[#f8701a]/30 hover:bg-[#e25f0c]"
                >
                  <Save className="h-4 w-4" />
                  <span>{at.cmsSaveBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={resetCms}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dde6f2] px-4 py-3 text-xs font-bold text-[#58637f] hover:bg-[#f2f7fc] dark:border-[#233468] dark:text-[#a6b3d6] dark:hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{at.cmsResetBtn}</span>
                </button>
                {cmsNotice && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" />
                    {cmsNotice}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: AI Settings */}
        {activeTab === 'ai' && (
          <div className="mt-6 space-y-6 max-w-3xl">
            <div className="rounded-2xl border border-[#dde6f2] bg-white p-6 shadow-sm dark:border-[#233468] dark:bg-[#132050] space-y-5">
              <div className="flex items-center gap-3 border-b border-[#dde6f2] pb-4 dark:border-[#233468]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1a3c8e] text-white shrink-0">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white">{at.aiTitle}</h3>
                  <p className="text-xs text-[#58637f] dark:text-[#a6b3d6]">{at.aiSubtitle}</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.aiPromptLabel}
                </label>
                <textarea
                  rows={10}
                  value={aiSystemPrompt}
                  onChange={(e) => setAiSystemPrompt(e.target.value)}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] p-4 font-mono text-xs leading-relaxed dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <div className="rounded-xl bg-[#f2f7fc] p-4 text-xs text-[#1a3c8e] dark:bg-[#0f1a40] dark:text-[#1ea5e8] flex items-center gap-2">
                <Sparkles className="h-5 w-5 shrink-0" />
                <span>{at.aiModelNote}</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={saveAiPrompt}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1a3c8e] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#142e6f]"
                >
                  <Save className="h-4 w-4" />
                  <span>{at.aiSaveBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={resetAiPrompt}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#dde6f2] px-4 py-3 text-xs font-bold text-[#58637f] hover:bg-[#f2f7fc] dark:border-[#233468] dark:text-[#a6b3d6] dark:hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{at.aiResetBtn}</span>
                </button>
                {aiSaveSuccess && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" />
                    {at.aiSaveSuccess}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Settings */}
        {activeTab === 'settings' && (
          <div className="mt-6 space-y-6 max-w-xl">
            <form
              onSubmit={handlePasswordChange}
              className="rounded-2xl border border-[#dde6f2] bg-white p-6 shadow-sm dark:border-[#233468] dark:bg-[#132050] space-y-4"
            >
              <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white border-b border-[#dde6f2] pb-3 dark:border-[#233468]">
                {at.settingsPassTitle}
              </h3>

              {passwordStatus && (
                <div
                  role="alert"
                  className={`rounded-xl px-4 py-3 text-xs font-semibold ${
                    passwordStatus.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300'
                      : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/40 dark:border-red-800 dark:text-red-300'
                  }`}
                >
                  {passwordStatus.text}
                </div>
              )}

              <div>
                <label htmlFor="admin-new-pass" className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.settingsNewPass}
                </label>
                <input
                  id="admin-new-pass"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={at.settingsNewPassPlaceholder}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <div>
                <label htmlFor="admin-confirm-pass" className="block text-xs font-bold text-[#58637f] dark:text-[#a6b3d6] mb-1.5 uppercase">
                  {at.settingsConfirmPass}
                </label>
                <input
                  id="admin-confirm-pass"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={at.settingsConfirmPassPlaceholder}
                  className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-xl bg-[#1a3c8e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#142e6f]"
                >
                  {at.settingsUpdateBtn}
                </button>
                {hasCustomPassword && (
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.removeItem('admin_custom_password');
                      setHasCustomPassword(false);
                      setPasswordStatus({
                        type: 'success',
                        text: language === 'bn' ? 'ডিফল্ট পাসওয়ার্ড (admin123) রিসেট হয়েছে।' : 'Password reset to default (admin123).',
                      });
                    }}
                    className="rounded-xl border border-[#dde6f2] px-4 py-2.5 text-xs font-bold text-[#58637f] hover:bg-[#f2f7fc] dark:border-[#233468] dark:text-[#a6b3d6] dark:hover:bg-white/10"
                  >
                    {at.settingsResetAllPass}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </main>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#0f1a40] border border-[#dde6f2] dark:border-[#233468]">
            <div className="flex items-center justify-between pb-4 border-b border-[#dde6f2] dark:border-[#233468]">
              <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white">{at.modalTitle}</h3>
              <button
                type="button"
                aria-label={at.modalClose}
                onClick={() => setSelectedInquiry(null)}
                className="rounded-lg p-1 text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3.5 text-sm">
              <div>
                <span className="text-xs font-semibold text-[#58637f] dark:text-[#a6b3d6]">{at.modalCustomer}</span>
                <p className="font-bold text-base text-[#14213f] dark:text-white">{selectedInquiry.name}</p>
              </div>
              {selectedInquiry.email && (
                <div>
                  <span className="text-xs font-semibold text-[#58637f] dark:text-[#a6b3d6]">{at.modalEmail}</span>
                  <p className="font-mono text-sm text-[#0c77bb] dark:text-[#1ea5e8]">{selectedInquiry.email}</p>
                </div>
              )}
              <div>
                <span className="text-xs font-semibold text-[#58637f] dark:text-[#a6b3d6]">{at.modalPhone}</span>
                <p className="font-mono text-base text-[#0c77bb] dark:text-[#1ea5e8]">{selectedInquiry.phone}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#58637f] dark:text-[#a6b3d6]">{at.modalService}</span>
                <p className="font-semibold text-sm text-[#f8701a]">{selectedInquiry.service}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#58637f] dark:text-[#a6b3d6]">{at.modalMessage}</span>
                <div className="mt-1 rounded-xl bg-[#f8fafc] p-4 text-sm leading-relaxed dark:bg-[#132050] text-[#14213f] dark:text-white border border-[#dde6f2] dark:border-[#233468]">
                  {selectedInquiry.message || at.modalNoNote}
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2.5 pt-4 border-t border-[#dde6f2] dark:border-[#233468]">
              {selectedInquiry.email && (
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1a3c8e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#142e6f]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{at.modalReplyEmail}</span>
                </a>
              )}
              <a
                href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{at.modalSendWa}</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="rounded-xl border border-[#dde6f2] px-4 py-2.5 text-xs font-bold text-[#58637f] hover:bg-gray-100 dark:border-[#233468] dark:text-white dark:hover:bg-white/10"
              >
                {at.modalClose}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <form
            onSubmit={handleAddLead}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#0f1a40] border border-[#dde6f2] dark:border-[#233468] space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#dde6f2] dark:border-[#233468]">
              <h3 className="font-display font-bold text-lg text-[#14213f] dark:text-white">{at.addLeadTitle}</h3>
              <button
                type="button"
                aria-label={at.modalClose}
                onClick={() => setShowAddLead(false)}
                className="rounded-lg p-1 text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              type="text"
              required
              placeholder={t.contactForm.nameLabel + ' *'}
              value={newLead.name}
              onChange={(e) => setNewLead((s) => ({ ...s, name: e.target.value }))}
              className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
            />
            <input
              type="email"
              placeholder={t.contactForm.emailLabel}
              value={newLead.email}
              onChange={(e) => setNewLead((s) => ({ ...s, email: e.target.value }))}
              className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
            />
            <input
              type="tel"
              required
              placeholder={t.contactForm.phoneLabel + ' *'}
              value={newLead.phone}
              onChange={(e) => setNewLead((s) => ({ ...s, phone: e.target.value }))}
              className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
            />
            <input
              type="text"
              placeholder={t.contactForm.servicePlaceholder}
              value={newLead.service}
              onChange={(e) => setNewLead((s) => ({ ...s, service: e.target.value }))}
              className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
            />
            <textarea
              rows={3}
              placeholder={t.contactForm.messageLabel}
              value={newLead.message}
              onChange={(e) => setNewLead((s) => ({ ...s, message: e.target.value }))}
              className="w-full rounded-xl border border-[#dde6f2] bg-[#f8fafc] px-4 py-2.5 text-sm dark:border-[#233468] dark:bg-[#0a1330] dark:text-white outline-none focus:border-[#f8701a]"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddLead(false)}
                className="rounded-xl border border-[#dde6f2] px-4 py-2 text-xs font-bold text-[#58637f] dark:border-[#233468] dark:text-white"
              >
                {at.modalClose}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#f8701a] px-5 py-2 text-xs font-bold text-white hover:bg-[#e25f0c]"
              >
                {at.addLeadBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
