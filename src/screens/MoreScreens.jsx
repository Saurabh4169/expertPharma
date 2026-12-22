import React, { useState } from 'react';
import {
  BookOpen,
  User,
  LogOut,
  CheckCircle2,
  Plus,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  Calendar,
  CreditCard,
  MessageSquare,
  Bell,
  FileText,
  CheckCheck,
  ShoppingBag,
  Camera,
  Settings,
  Eye,
  EyeOff,
  Lock,
  Fingerprint,
  Globe,
  FileCheck2,
  ChevronDown,
  X,
} from 'lucide-react';
import { StateView, SearchInput, Avatar, ToggleSwitch } from '../components';

/* 11. ARTICLES SCREEN */
const ARTICLE_IMAGES = {
  'Expert Witness': '/service-witness.jpg',
  Regulatory: '/service-lab.jpg',
  Formulation: '/hero-lab.jpg',
};

export function ArticlesScreen({ articles }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = ['All', 'Expert Witness', 'Regulatory', 'Formulation'];

  const filtered = articles.filter((a) => {
    const matchesCat = category === 'All' || a.category === category;
    const matchesQuery =
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.summary.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  // In-app Article Reader View
  if (activeArticle) {
    const imgSrc = ARTICLE_IMAGES[activeArticle.category] || '/hero-bg.jpg';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ borderRadius: 14, overflow: 'hidden', height: 170, background: 'var(--surface-ice)' }}>
          <img
            src={imgSrc}
            alt={activeArticle.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className="badge badge-gold" style={{ fontSize: 10.5, padding: '3px 9px' }}>
              {activeArticle.category}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
              {activeArticle.date} • {activeArticle.readTime}
            </span>
          </div>

          <h2 style={{ fontSize: 19, lineHeight: 1.3, color: 'var(--navy-deep)', margin: 0 }}>
            {activeArticle.title}
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 0',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <Avatar initials="FC" size={34} fontSize={11.5} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy-deep)' }}>
                Frank A. Chrzanowski, Ph.D.
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Principal Consultant</div>
            </div>
          </div>

          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 13.5, lineHeight: 1.65 }}>
            {activeArticle.content}
          </p>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ alignSelf: 'flex-start', marginTop: 6 }}
            onClick={() => setActiveArticle(null)}
          >
            <ChevronLeft size={15} /> Back to Articles
          </button>
        </div>
      </div>
    );
  }

  const showFeatured = category === 'All' && !query.trim() && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const listItems = showFeatured ? filtered.slice(1) : filtered;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <SearchInput value={query} onChange={setQuery} placeholder="Search articles..." />

      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              style={{
                flexShrink: 0,
                fontSize: 12,
                padding: '6px 14px',
                borderColor: active ? 'transparent' : 'var(--border-light)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <StateView type="empty" title="No articles found" message="Try a different keyword or category." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Featured Top Story Card */}
          {featured && (
            <div
              role="button"
              tabIndex={0}
              className="card"
              onClick={() => setActiveArticle(featured)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveArticle(featured);
                }
              }}
              style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ height: 140, background: 'var(--surface-ice)' }}>
                <img
                  src={ARTICLE_IMAGES[featured.category] || '/hero-bg.jpg'}
                  alt={featured.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 7 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-gold" style={{ fontSize: 10.5, padding: '2px 8px' }}>
                    {featured.category}
                  </span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {featured.date} • {featured.readTime}
                  </span>
                </div>
                <h2 style={{ fontSize: 16, lineHeight: 1.3, color: 'var(--navy-deep)', margin: 0 }}>
                  {featured.title}
                </h2>
              </div>
            </div>
          )}

          {/* Compact Thumbnail List Cards */}
          {listItems.map((art) => (
            <div
              key={art.id}
              role="button"
              tabIndex={0}
              className="card"
              onClick={() => setActiveArticle(art)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveArticle(art);
                }
              }}
              style={{
                padding: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 10,
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: 'var(--surface-ice)',
                }}
              >
                <img
                  src={ARTICLE_IMAGES[art.category] || '/hero-bg.jpg'}
                  alt={art.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span className="badge badge-gold" style={{ alignSelf: 'flex-start', fontSize: 10, padding: '2px 7px' }}>
                  {art.category}
                </span>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13.5,
                    lineHeight: 1.3,
                    color: 'var(--navy-deep)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {art.title}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {art.date} • {art.readTime}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 12. PROFILE SCREEN */
export function ProfileScreen({ user, onUpdateUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (user.avatar && user.avatar.startsWith('blob:')) {
      URL.revokeObjectURL(user.avatar);
    }
    const url = URL.createObjectURL(file);
    if (onUpdateUser) onUpdateUser({ avatar: url });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (onUpdateUser) onUpdateUser({ name: name.trim() || user.name, email: email.trim() || user.email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Centered Profile Photo */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, paddingTop: 8 }}>
        <label style={{ position: 'relative', cursor: 'pointer' }} title="Change profile picture">
          <Avatar initials={initials} src={user.avatar} alt={user.name} size={88} fontSize={28} />
          <span
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'var(--navy-gradient)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2.5px solid #ffffff',
              boxShadow: 'var(--navy-shadow-sm)',
            }}
          >
            <Camera size={14} />
          </span>
          <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
        </label>

        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 18, margin: 0, color: 'var(--navy-deep)' }}>{user.name}</h2>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{user.email}</div>
        </div>
      </div>

      {/* Required Details Form */}
      <form className="card" onSubmit={handleSaveProfile} style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label className="label" style={{ fontSize: 12.5, marginBottom: 6 }}>Full Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="label" style={{ fontSize: 12.5, marginBottom: 6 }}>Email Address</label>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }}>
          {saved ? (
            <>
              <CheckCircle2 size={16} /> Saved
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </form>
    </div>
  );
}

/* 13. ADMIN SCREEN */
export function AdminScreen({
  enquiries,
  onUpdateEnquiryStatus,
  projects,
  appointments,
  invoices,
  articles,
  onAddArticle,
}) {
  const [tab, setTab] = useState('enquiries'); // enquiries | clients | projects | appointments | invoices | content
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState('Regulatory');
  const [newSummary, setNewSummary] = useState('');

  const tabs = [
    { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
    { id: 'clients', label: 'Clients' },
    { id: 'projects', label: `Cases (${projects.length})` },
    { id: 'appointments', label: `Calls (${appointments.length})` },
    { id: 'invoices', label: `Invoices (${invoices.length})` },
    { id: 'content', label: `Publish` },
  ];

  const handlePublishArticle = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    onAddArticle({
      id: `art-${Date.now()}`,
      category: newCat,
      title: newTitle.trim(),
      date: 'Dec 2026',
      readTime: '4 min read',
      summary: newSummary.trim(),
      content: newSummary.trim(),
    });
    setNewTitle('');
    setNewSummary('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Single-row scrollable pill tabs */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              style={{
                flexShrink: 0,
                fontSize: 12,
                padding: '6px 13px',
                borderColor: active ? 'transparent' : 'var(--border-light)',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'enquiries' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {enquiries.map((enq) => (
            <div key={enq.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--navy-deep)' }}>{enq.id}</span>
                <span className={`badge ${enq.status === 'Conflict Cleared' ? 'badge-gold' : 'badge-warn'}`}>
                  {enq.status}
                </span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>
                {enq.clientType} • {enq.service}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{enq.parties}</div>
              {enq.status !== 'Conflict Cleared' && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 2 }}
                  onClick={() => onUpdateEnquiryStatus(enq.id, 'Conflict Cleared')}
                >
                  Clear Conflict
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'clients' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="badge badge-gold" style={{ alignSelf: 'flex-start', fontSize: 10.5 }}>Law Firm</span>
            <h3 style={{ fontSize: 15, margin: 0, color: 'var(--navy-deep)' }}>Litigation Counsel Account</h3>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Active Matter: EP-2026-041 • Portal Access: Verified
            </p>
          </div>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="badge badge-gold" style={{ alignSelf: 'flex-start', fontSize: 10.5 }}>Pharma Company</span>
            <h3 style={{ fontSize: 15, margin: 0, color: 'var(--navy-deep)' }}>Sponsor R&amp;D Account</h3>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Active Matter: EP-2026-038 • Portal Access: Verified
            </p>
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {projects.map((p) => (
            <div key={p.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-neutral" style={{ fontSize: 10.5 }}>{p.id}</span>
                <span className="badge badge-gold" style={{ fontSize: 10.5 }}>{p.status}</span>
              </div>
              <h3 style={{ fontSize: 15, margin: 0, color: 'var(--navy-deep)' }}>{p.title}</h3>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                {p.clientType} • {p.service}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'appointments' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {appointments.map((a) => (
            <div key={a.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-neutral" style={{ fontSize: 10.5 }}>{a.matterId}</span>
                <span className={`badge ${a.status === 'Cancelled' ? 'badge-error' : 'badge-gold'}`} style={{ fontSize: 10.5 }}>
                  {a.status}
                </span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--navy-deep)' }}>{a.title}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{a.date} • {a.time}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'invoices' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {invoices.map((inv) => (
            <div key={inv.id} className="card" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--navy-deep)' }}>{inv.id}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  {inv.matterId} • {inv.hours}
                </div>
              </div>
              <span className={`badge ${inv.status === 'Paid' ? 'badge-gold' : 'badge-warn'}`}>
                {inv.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'content' && (
        <form className="card" onSubmit={handlePublishArticle} style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontSize: 16, margin: 0, color: 'var(--navy-deep)' }}>Publish Insight Article</h2>
          <input
            className="input"
            placeholder="Article title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <select className="select" value={newCat} onChange={(e) => setNewCat(e.target.value)}>
            <option value="Regulatory">Regulatory</option>
            <option value="Formulation">Formulation</option>
            <option value="Expert Witness">Expert Witness</option>
          </select>
          <textarea
            className="textarea"
            rows={3}
            placeholder="Brief summary..."
            value={newSummary}
            onChange={(e) => setNewSummary(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
            <Plus size={15} /> Publish Article
          </button>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
            {articles.length} articles currently published.
          </div>
        </form>
      )}
    </div>
  );
}

/* ACCOUNT HUB SCREEN */
export function AccountScreen({ user, onNavigate, onLogout }) {
  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

  const sections = [
    {
      title: 'PORTAL',
      items: [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'documents', label: 'Documents (Data Room)', icon: Briefcase },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'book-call', label: 'Book a Call', icon: Calendar },
        { id: 'billing', label: 'Billing & Invoices', icon: CreditCard },
      ],
    },
    {
      title: 'MORE',
      items: [
        { id: 'pharmacy', label: 'Retail Pharmacy', icon: ShoppingBag },
        { id: 'articles', label: 'Insights & Articles', icon: BookOpen },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Mobile Profile Header Card */}
      <div
        className="card"
        style={{
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          background: '#ffffff',
        }}
      >
        <Avatar initials={initials} src={user.avatar} alt={user.name} size={48} fontSize={16} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--navy-deep)' }}>{user.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user.email}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ flexShrink: 0 }}
          onClick={() => onNavigate('profile')}
        >
          Edit
        </button>
      </div>

      {sections.map((sec) => (
        <div key={sec.title}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.07em',
              color: 'var(--text-muted)',
              marginBottom: 6,
              paddingLeft: 4,
            }}
          >
            {sec.title}
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {sec.items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderBottom: idx < sec.items.length - 1 ? '1px solid var(--border-light)' : 'none',
                    textAlign: 'left',
                    background: 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        background: 'var(--bg-subtle)',
                        color: 'var(--navy-deep)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <button type="button" className="btn btn-danger" style={{ width: '100%' }} onClick={onLogout}>
        <LogOut size={16} /> Log Out
      </button>
    </div>
  );
}

/* SETTINGS SCREEN */
export function SettingsScreen() {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [twoFA, setTwoFA] = useState(true);
  const [appLock, setAppLock] = useState(false);
  const [caseAlerts, setCaseAlerts] = useState(true);
  const [callReminders, setCallReminders] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [timeZone, setTimeZone] = useState('EST');
  const [infoModal, setInfoModal] = useState(null); // 'privacy' | 'terms' | null

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all password fields.');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword === currentPassword) {
      setError('New password must be different from current password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    setError('');
    setSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const renderPasswordField = (label, value, onChange, visible, toggleVisible, placeholder) => (
    <div>
      <label className="label" style={{ fontSize: 12, marginBottom: 5 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <input
          type={visible ? 'text' : 'password'}
          className="input"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            if (error) setError('');
            if (success) setSuccess(false);
          }}
          placeholder={placeholder}
          style={{ paddingRight: 40, fontSize: 13 }}
        />
        <button
          type="button"
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          onClick={toggleVisible}
          style={{
            position: 'absolute',
            right: 6,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
          }}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );

  const sectionLabelStyle = {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.07em',
    color: 'var(--text-muted)',
    marginBottom: 6,
    paddingLeft: 4,
  };

  const rowStyle = (hasBorder = true) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '12px 14px',
    borderBottom: hasBorder ? '1px solid var(--border-light)' : 'none',
    background: 'var(--bg-surface)',
    textAlign: 'left',
  });

  const iconTileStyle = {
    width: 32,
    height: 32,
    borderRadius: 10,
    background: 'var(--bg-subtle)',
    color: 'var(--navy-deep)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* SECURITY */}
      <div>
        <div style={sectionLabelStyle}>SECURITY</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <button
            type="button"
            onClick={() => setShowPasswordForm((v) => !v)}
            style={rowStyle(true)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={iconTileStyle}><Lock size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Change Password</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Update your sign-in password</div>
              </div>
            </div>
            {showPasswordForm ? (
              <ChevronDown size={16} style={{ color: 'var(--navy-deep)', flexShrink: 0 }} />
            ) : (
              <ChevronRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            )}
          </button>

          {showPasswordForm && (
            <form
              onSubmit={handleSubmit}
              style={{
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                background: 'var(--surface-ice)',
                borderBottom: '1px solid var(--border-light)',
              }}
            >
              {error && (
                <div
                  role="alert"
                  style={{
                    background: 'var(--status-error-bg)',
                    color: 'var(--status-error-text)',
                    padding: '9px 11px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  style={{
                    background: 'var(--gold-bg)',
                    border: '1px solid var(--gold-border)',
                    color: 'var(--navy-deep)',
                    padding: '9px 11px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 12,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <CheckCircle2 size={14} style={{ color: 'var(--gold-deep)', flexShrink: 0 }} />
                  Password updated successfully.
                </div>
              )}

              {renderPasswordField(
                'Current Password',
                currentPassword,
                setCurrentPassword,
                showCurrent,
                () => setShowCurrent((v) => !v),
                'Enter current password'
              )}

              {renderPasswordField(
                'New Password',
                newPassword,
                setNewPassword,
                showNew,
                () => setShowNew((v) => !v),
                'Minimum 8 characters'
              )}

              {renderPasswordField(
                'Confirm New Password',
                confirmPassword,
                setConfirmPassword,
                showConfirm,
                () => setShowConfirm((v) => !v),
                'Re-enter new password'
              )}

              <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%', padding: '10px 14px' }}>
                Update Password
              </button>
            </form>
          )}

          <div style={rowStyle(true)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div style={iconTileStyle}><CheckCircle2 size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Two-Step Verification</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Extra sign-in protection</div>
              </div>
            </div>
            <ToggleSwitch checked={twoFA} onChange={setTwoFA} ariaLabel="Two-Step Verification" />
          </div>

          <div style={rowStyle(false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div style={iconTileStyle}><Fingerprint size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>App Lock</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Use Face ID or fingerprint</div>
              </div>
            </div>
            <ToggleSwitch checked={appLock} onChange={setAppLock} ariaLabel="App Lock" />
          </div>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div>
        <div style={sectionLabelStyle}>NOTIFICATIONS</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={rowStyle(true)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div style={iconTileStyle}><Bell size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Case &amp; Document Alerts</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Milestones &amp; uploads</div>
              </div>
            </div>
            <ToggleSwitch checked={caseAlerts} onChange={setCaseAlerts} ariaLabel="Case and Document Alerts" />
          </div>

          <div style={rowStyle(true)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div style={iconTileStyle}><Calendar size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Call Reminders</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Alerts before scheduled calls</div>
              </div>
            </div>
            <ToggleSwitch checked={callReminders} onChange={setCallReminders} ariaLabel="Call Reminders" />
          </div>

          <div style={rowStyle(false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <div style={iconTileStyle}><MessageSquare size={16} /></div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Email Updates</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Summaries &amp; billing notices</div>
              </div>
            </div>
            <ToggleSwitch checked={emailUpdates} onChange={setEmailUpdates} ariaLabel="Email Updates" />
          </div>
        </div>
      </div>

      {/* PREFERENCES */}
      <div>
        <div style={sectionLabelStyle}>PREFERENCES</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={rowStyle(false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={iconTileStyle}><Globe size={16} /></div>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Time Zone</span>
            </div>
            <select
              aria-label="Time Zone"
              value={timeZone}
              onChange={(e) => setTimeZone(e.target.value)}
              style={{
                background: 'var(--bg-subtle)',
                border: 'none',
                borderRadius: 'var(--radius-pill)',
                padding: '6px 12px',
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--navy-deep)',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="EST">EST</option>
              <option value="CST">CST</option>
              <option value="PST">PST</option>
              <option value="GMT">GMT</option>
            </select>
          </div>
        </div>
      </div>

      {/* LEGAL & APP INFO */}
      <div>
        <div style={sectionLabelStyle}>ABOUT APP</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <button type="button" onClick={() => setInfoModal('privacy')} style={rowStyle(true)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={iconTileStyle}><FileCheck2 size={16} /></div>
              <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>Privacy Policy</span>
            </div>
            <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
          </button>

          <button type="button" onClick={() => setInfoModal('terms')} style={rowStyle(true)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={iconTileStyle}><FileText size={16} /></div>
              <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>Terms of Service</span>
            </div>
            <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
          </button>

          <div style={rowStyle(false)}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Version</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy-deep)' }}>1.0.0</span>
          </div>
        </div>
      </div>

      {infoModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInfoModal(null)}>
          <div className="modal-panel" style={{ borderRadius: 16, padding: 18 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h2 style={{ fontSize: 16.5, margin: 0, color: 'var(--navy-deep)' }}>
                {infoModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'var(--bg-subtle)',
                  color: 'var(--navy-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              {infoModal === 'privacy'
                ? 'ExpertPharma, LLC keeps all client inquiries, case files, and communications strictly confidential. Sample data shown in this preview stays locally on your device.'
                : 'Use of the ExpertPharma, LLC portal is subject to your active engagement agreement and conflict-of-interest clearance. Preview settings apply locally on this device.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* NOTIFICATIONS SCREEN */
export function NotificationsScreen({ notifications, onMarkRead, onMarkAllRead, onNavigate }) {
  const [filter, setFilter] = useState('all'); // all | unread
  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  const getNotifMeta = (notif) => {
    const title = notif.title.toLowerCase();
    if (title.includes('document')) return { icon: FileText, target: 'documents', tag: 'Data Room' };
    if (title.includes('consultation') || title.includes('call')) return { icon: Calendar, target: 'book-call', tag: 'Schedule' };
    if (title.includes('conflict')) return { icon: CheckCircle2, target: 'dashboard', tag: 'Cases' };
    return { icon: Bell, target: 'dashboard', tag: 'Update' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Filter Pills + Mark All Read */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              fontSize: 12,
              padding: '6px 13px',
              borderColor: filter === 'all' ? 'transparent' : 'var(--border-light)',
            }}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`btn btn-sm ${filter === 'unread' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              fontSize: 12,
              padding: '6px 13px',
              borderColor: filter === 'unread' ? 'transparent' : 'var(--border-light)',
            }}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--navy-deep)',
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCheck size={14} /> Read all
          </button>
        )}
      </div>

      {/* Notifications List */}
      {visible.length === 0 ? (
        <StateView
          type="empty"
          title="You're all caught up"
          message={filter === 'unread' ? 'No unread notifications right now.' : 'New case, document, and call alerts will appear here.'}
          actionLabel={filter === 'unread' ? 'Show All' : 'Back to Home'}
          onAction={() => (filter === 'unread' ? setFilter('all') : onNavigate('home'))}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.map((n) => {
            const { icon: Icon, target, tag } = getNotifMeta(n);
            return (
              <div
                key={n.id}
                role="button"
                tabIndex={0}
                className="card"
                onClick={() => {
                  onMarkRead(n.id);
                  onNavigate(target);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onMarkRead(n.id);
                    onNavigate(target);
                  }
                }}
                style={{
                  padding: '13px 14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  cursor: 'pointer',
                  background: n.read ? '#ffffff' : 'var(--bg-highlight)',
                  borderColor: n.read ? 'var(--border-light)' : 'var(--border-medium)',
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: n.read ? 'var(--bg-subtle)' : 'var(--navy-gradient)',
                    color: n.read ? 'var(--navy-deep)' : '#ffffff',
                    boxShadow: n.read ? 'none' : 'var(--navy-shadow-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} />
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 13.5,
                        color: 'var(--navy-deep)',
                        lineHeight: 1.25,
                      }}
                    >
                      {n.title}
                    </span>
                    {!n.read && (
                      <span
                        aria-label="Unread"
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: 'var(--gold-accent)',
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>

                  <p
                    style={{
                      margin: '4px 0 8px',
                      fontSize: 12.5,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.4,
                    }}
                  >
                    {n.body}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className="badge badge-neutral" style={{ fontSize: 10.5, padding: '2px 8px' }}>
                      {tag}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 500 }}>
                      {n.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
