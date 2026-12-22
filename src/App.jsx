import React, { useState, useEffect } from 'react';
import {
  Home,
  UserCheck,
  Briefcase,
  FilePlus2,
  Calendar,
  LayoutDashboard,
  FolderLock,
  MessageSquare,
  CreditCard,
  BookOpen,
  User,
  Shield,
  Bell,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react';
import {
  FIRM_INFO,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_APPOINTMENTS,
  INITIAL_DOCUMENTS,
  INITIAL_MESSAGES,
  INITIAL_INVOICES,
  INITIAL_ARTICLES,
  INITIAL_ENQUIRIES,
} from './data/sampleData';
import { LoginScreen } from './screens/LoginScreen';
import {
  HomeScreen,
  AboutExpertScreen,
  ServicesScreen,
  EnquiryScreen,
  BookCallScreen,
} from './screens/PublicScreens';
import {
  ClientDashboardScreen,
  DocumentsScreen,
  MessagesScreen,
  BillingScreen,
} from './screens/PortalScreens';
import { ArticlesScreen, ProfileScreen, AdminScreen, AccountScreen } from './screens/MoreScreens';
import { PharmacyScreen } from './screens/PharmacyScreen';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, group: 'Firm' },
  { id: 'about', label: 'About Expert', icon: UserCheck, group: 'Firm' },
  { id: 'services', label: 'Services', icon: Briefcase, group: 'Firm' },
  { id: 'enquiry', label: 'Enquiry', icon: FilePlus2, group: 'Firm' },
  { id: 'book-call', label: 'Book a Call', icon: Calendar, group: 'Firm' },
  { id: 'dashboard', label: 'Cases', icon: LayoutDashboard, group: 'Client Portal' },
  { id: 'documents', label: 'Documents', icon: FolderLock, group: 'Client Portal' },
  { id: 'messages', label: 'Messages', icon: MessageSquare, group: 'Client Portal' },
  { id: 'billing', label: 'Billing', icon: CreditCard, group: 'Client Portal' },
  { id: 'articles', label: 'Articles', icon: BookOpen, group: 'Resources' },
  { id: 'pharmacy', label: 'Pharmacy', icon: Briefcase, group: 'Retail' },
  { id: 'profile', label: 'Profile', icon: User, group: 'Resources' },
  { id: 'admin', label: 'Admin', icon: Shield, group: 'Administration' },
];

const VALID_ROUTES = new Set([
  'home',
  'about',
  'services',
  'enquiry',
  'book-call',
  'dashboard',
  'documents',
  'messages',
  'billing',
  'articles',
  'pharmacy',
  'profile',
  'account',
  'admin',
]);

function getRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return raw || 'home';
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState(null);
  const [activeScreen, setActiveScreen] = useState(getRouteFromHash);
  const [preselectedService, setPreselectedService] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onHashChange = () => setActiveScreen(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // App state
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);

  if (showSplash) {
    return (
      <div className="phone-stage">
        <div className="phone-frame" style={{ background: '#ffffff', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <img
            src="/logo.png"
            alt="ExpertPharma, LLC"
            className="screen-enter"
            style={{ width: '100%', maxWidth: 260, height: 'auto', objectFit: 'contain' }}
          />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="phone-stage">
        <div className="phone-frame">
          <div className="app-scroll" style={{ paddingBottom: 0 }}>
            <LoginScreen onLogin={(u) => setUser(u)} />
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navigateTo = (screenId) => {
    window.location.hash = `#/${screenId}`;
    setActiveScreen(screenId);
    setShowNotifications(false);
  };

  const handleToggleMilestone = (projectId, milestoneId) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              milestones: p.milestones.map((m) => (m.id === milestoneId ? { ...m, done: !m.done } : m)),
            }
          : p
      )
    );
  };

  const handleAddAppointment = (apt) => {
    setAppointments((prev) => [apt, ...prev]);
  };

  const handleUpdateAppointment = (id, patch) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const handleUploadDocument = (doc) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const handleChangeDocAccess = (id, access) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, access, history: [...d.history, `Access updated to "${access}" (Dec 22, 2026)`] }
          : d
      )
    );
  };

  const handleSendMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: user.name,
        role: 'client',
        text,
        time: 'Just now',
      },
    ]);
  };

  const handlePayInvoice = (id) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status: 'Paid' } : inv)));
  };

  const handleSubmitEnquiry = (enq) => {
    setEnquiries((prev) => [enq, ...prev]);
  };

  const handleUpdateEnquiryStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const handleAddArticle = (art) => {
    setArticles((prev) => [art, ...prev]);
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return (
          <HomeScreen
            onNavigate={navigateTo}
            appointments={appointments}
            projects={projects}
            notifications={notifications}
          />
        );
      case 'about':
        return <AboutExpertScreen onNavigate={navigateTo} />;
      case 'services':
        return (
          <ServicesScreen
            onSelectServiceForEnquiry={(srvTitle) => {
              setPreselectedService(srvTitle);
              navigateTo('enquiry');
            }}
          />
        );
      case 'enquiry':
        return (
          <EnquiryScreen
            preselectedService={preselectedService}
            onSubmitEnquiry={handleSubmitEnquiry}
          />
        );
      case 'book-call':
        return (
          <BookCallScreen
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
            onUpdateAppointment={handleUpdateAppointment}
          />
        );
      case 'dashboard':
        return (
          <ClientDashboardScreen
            projects={projects}
            onToggleMilestone={handleToggleMilestone}
            onNavigate={navigateTo}
            userRole={user.role}
          />
        );
      case 'documents':
        return (
          <DocumentsScreen
            documents={documents}
            onUploadDocument={handleUploadDocument}
            onChangeAccess={handleChangeDocAccess}
          />
        );
      case 'messages':
        return <MessagesScreen messages={messages} onSendMessage={handleSendMessage} />;
      case 'billing':
        return <BillingScreen invoices={invoices} onPayInvoice={handlePayInvoice} />;
      case 'articles':
        return <ArticlesScreen articles={articles} />;
      case 'pharmacy':
        return <PharmacyScreen />;
      case 'profile':
        return <ProfileScreen user={user} onLogout={() => setUser(null)} />;
      case 'account':
        return <AccountScreen user={user} onNavigate={navigateTo} onLogout={() => setUser(null)} />;
      case 'admin':
        return (
          <AdminScreen
            enquiries={enquiries}
            onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
            projects={projects}
            appointments={appointments}
            invoices={invoices}
            articles={articles}
            onAddArticle={handleAddArticle}
          />
        );
      default:
        return (
          <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>Page Not Found</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 18 }}>
              The requested section does not exist in ExpertPharma, LLC.
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => navigateTo('home')}>
              Back to Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="phone-stage">
      <div className="phone-frame">
        <div className="app-scroll">
          {/* Topbar */}
          {activeScreen === 'home' ? (
            <header className="topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: 'var(--green-deep)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={17} />
                </div>
                <span style={{ fontWeight: 700, color: 'var(--green-deep)', fontSize: 15 }}>
                  {FIRM_INFO.name}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
                <span className="badge badge-green" style={{ fontSize: 11 }}>{user.role}</span>

                <button
                  type="button"
                  aria-label="Notifications"
                  onClick={() => setShowNotifications((s) => !s)}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--bg-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <Bell size={17} style={{ color: 'var(--green-deep)' }} />
                  {unreadCount > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 5,
                        right: 6,
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: '#d97706',
                      }}
                    />
                  )}
                </button>

                {showNotifications && (
                  <div
                    className="card"
                    style={{
                      position: 'absolute',
                      top: 44,
                      right: 0,
                      width: 290,
                      zIndex: 50,
                      boxShadow: 'var(--shadow-md)',
                      padding: 14,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong style={{ fontSize: 14, color: 'var(--green-deep)' }}>Notifications</strong>
                      <button
                        type="button"
                        style={{ fontSize: 12, color: 'var(--green-primary)', fontWeight: 600 }}
                        onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                      >
                        Mark all read
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          style={{
                            padding: 10,
                            borderRadius: 'var(--radius-sm)',
                            background: n.read ? 'var(--bg-subtle)' : 'var(--bg-highlight)',
                            fontSize: 12.5,
                          }}
                        >
                          <div style={{ fontWeight: 600, color: 'var(--green-deep)' }}>{n.title}</div>
                          <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{n.body}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </header>
          ) : (
            <header className="topbar" style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                aria-label="Back"
                onClick={() => {
                  if (window.history.length > 1) {
                    window.history.back();
                  } else {
                    navigateTo('home');
                  }
                }}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronLeft size={20} />
              </button>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 13.5,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                }}
              >
                {NAV_ITEMS.find((n) => n.id === activeScreen)?.label || activeScreen}
              </span>
              <div style={{ width: 34 }} />
            </header>
          )}

          <main key={activeScreen} className="page-container screen-enter">
            {renderScreen()}
          </main>
        </div>

        {/* Floating Pill Bottom Navigation */}
        <div className="bottom-nav-wrap">
          <nav className="bottom-nav" aria-label="Mobile Navigation">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'dashboard', label: 'Cases', icon: LayoutDashboard },
              { id: 'services', label: 'Services', icon: Briefcase },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  title={item.label}
                  className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                >
                  <Icon size={19} strokeWidth={isActive ? 2.3 : 1.9} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-label="Account"
              title="Account"
              className={`bottom-nav-item ${activeScreen === 'account' ? 'active' : ''}`}
              onClick={() => navigateTo('account')}
            >
              <User size={19} strokeWidth={activeScreen === 'account' ? 2.3 : 1.9} />
              <span>Account</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default App;
