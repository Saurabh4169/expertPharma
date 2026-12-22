import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  X,
  User,
  Settings,
  HelpCircle,
  LogOut,
  CheckCircle2,
  Plus,
  ChevronRight,
  UserCheck,
  Briefcase,
  FilePlus2,
  Calendar,
  CreditCard,
  Shield,
  MessageSquare,
} from 'lucide-react';
import { StateView } from '../components/StateView';

/* 11. ARTICLES SCREEN */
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, marginBottom: 4 }}>Regulatory &amp; Formulation Insights</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Technical briefings and perspectives from ExpertPharma, LLC.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            style={{ paddingLeft: 36 }}
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <StateView type="empty" title="No articles match your search" message="Try a different keyword or category." />
      ) : (
        <div className="grid-3">
          {filtered.map((art) => (
            <div key={art.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-green">{art.category}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{art.readTime}</span>
              </div>
              <h2 style={{ fontSize: 17 }}>{art.title}</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0, flex: 1 }}>{art.summary}</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => setActiveArticle(art)}
              >
                <BookOpen size={14} /> Read Brief
              </button>
            </div>
          ))}
        </div>
      )}

      {activeArticle && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: 8 }}>{activeArticle.category}</span>
                <h2 style={{ fontSize: 20 }}>{activeArticle.title}</h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                  {activeArticle.date} • {activeArticle.readTime}
                </div>
              </div>
              <button type="button" onClick={() => setActiveArticle(null)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14.5 }}>{activeArticle.content}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* 12. PROFILE SCREEN */
export function ProfileScreen({ user, onLogout }) {
  const [twoFA, setTwoFA] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
      <div>
        <h1 style={{ fontSize: 24, marginBottom: 4 }}>Account &amp; Settings</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Manage your portal profile, security, and preferences.</p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: 'var(--bg-highlight)',
              color: 'var(--green-deep)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <User size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: 18 }}>{user.name}</h2>
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
              {user.email} • <span className="badge badge-green">{user.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Settings size={18} style={{ color: 'var(--green-deep)' }} />
          <h2 style={{ fontSize: 18 }}>Security &amp; Notifications</h2>
        </div>

        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <span>
            <strong style={{ display: 'block', fontSize: 14.5 }}>Two-Step Verification (2FA)</strong>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Require a 6-digit code at sign-in</span>
          </span>
          <input type="checkbox" checked={twoFA} onChange={(e) => setTwoFA(e.target.checked)} />
        </label>

        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <span>
            <strong style={{ display: 'block', fontSize: 14.5 }}>Matter &amp; Document Alerts</strong>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Email notifications for data room uploads</span>
          </span>
          <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} />
        </label>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleSave}>
            Save Preferences
          </button>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--green-deep)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle2 size={15} /> Saved
            </span>
          )}
        </div>
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HelpCircle size={20} style={{ color: 'var(--green-deep)' }} />
          <div>
            <div style={{ fontWeight: 600 }}>Portal Support</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Contact ExpertPharma, LLC administration for access or billing help.</div>
          </div>
        </div>
        <button type="button" className="btn btn-danger btn-sm" onClick={onLogout}>
          <LogOut size={15} /> Log Out
        </button>
      </div>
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
    { id: 'projects', label: `Projects (${projects.length})` },
    { id: 'appointments', label: `Appointments (${appointments.length})` },
    { id: 'invoices', label: `Invoices (${invoices.length})` },
    { id: 'content', label: `Content (${articles.length})` },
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, marginBottom: 4 }}>Firm Administration</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Manage enquiries, conflict checks, client engagements, appointments, invoices, and published insights.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`btn btn-sm ${tab === t.id ? 'btn-primary' : 'btn-outline'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'enquiries' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client Type</th>
                  <th>Service</th>
                  <th>Parties / Conflict Check</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enq) => (
                  <tr key={enq.id}>
                    <td style={{ fontWeight: 600 }}>{enq.id}</td>
                    <td>{enq.clientType}</td>
                    <td>{enq.service}</td>
                    <td>{enq.parties}</td>
                    <td>
                      <span className={`badge ${enq.status === 'Conflict Cleared' ? 'badge-green' : 'badge-warn'}`}>
                        {enq.status}
                      </span>
                    </td>
                    <td>
                      {enq.status !== 'Conflict Cleared' && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onUpdateEnquiryStatus(enq.id, 'Conflict Cleared')}
                        >
                          Clear Conflict
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'clients' && (
        <div className="grid-2">
          <div className="card">
            <span className="badge badge-green" style={{ marginBottom: 8 }}>Law Firm</span>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>Litigation Counsel Account</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)' }}>
              Active Matter: EP-2026-041 • Portal Access: Verified
            </p>
          </div>
          <div className="card">
            <span className="badge badge-green" style={{ marginBottom: 8 }}>Pharma Company</span>
            <h3 style={{ fontSize: 17, marginBottom: 4 }}>Sponsor R&amp;D Account</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)' }}>
              Active Matter: EP-2026-038 • Portal Access: Verified
            </p>
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="grid-2">
          {projects.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-neutral">{p.id}</span>
                <span className="badge badge-green">{p.status}</span>
              </div>
              <h3 style={{ fontSize: 16.5, marginBottom: 4 }}>{p.title}</h3>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.clientType} • {p.service}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'appointments' && (
        <div className="grid-2">
          {appointments.map((a) => (
            <div key={a.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="badge badge-neutral">{a.matterId}</span>
                <span className={`badge ${a.status === 'Cancelled' ? 'badge-error' : 'badge-green'}`}>{a.status}</span>
              </div>
              <div style={{ fontWeight: 600 }}>{a.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{a.date} • {a.time}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'invoices' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Matter</th>
                  <th>Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td style={{ fontWeight: 600 }}>{inv.id}</td>
                    <td>{inv.matterId}</td>
                    <td>{inv.hours}</td>
                    <td>
                      <span className={`badge ${inv.status === 'Paid' ? 'badge-green' : 'badge-warn'}`}>{inv.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'content' && (
        <form className="card" onSubmit={handlePublishArticle} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 620 }}>
          <h2 style={{ fontSize: 18 }}>Publish New Insight Article</h2>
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
        </form>
      )}
    </div>
  );
}

/* ACCOUNT HUB SCREEN (Replaces "More" drawer) */
export function AccountScreen({ user, onNavigate, onLogout }) {
  const sections = [
    {
      title: 'ACCOUNT',
      items: [
        { id: 'profile', label: 'Profile & Security Settings', icon: User },
        { id: 'about', label: 'About Frank A. Chrzanowski, Ph.D.', icon: UserCheck },
      ],
    },
    {
      title: 'ENGAGEMENTS & SERVICES',
      items: [
        { id: 'documents', label: 'Secure Data Room (Docs)', icon: Briefcase },
        { id: 'messages', label: 'Private Consultant Messages', icon: MessageSquare },
        { id: 'enquiry', label: 'New Enquiry & Conflict Check', icon: FilePlus2 },
        { id: 'book-call', label: 'Book or Manage a Call', icon: Calendar },
        { id: 'billing', label: 'Billing & Invoices', icon: CreditCard },
      ],
    },
    {
      title: 'RETAIL PHARMACY',
      items: [
        { id: 'pharmacy', label: 'Order Medicines & Upload Rx', icon: Plus },
      ],
    },
    {
      title: 'RESOURCES',
      items: [
        { id: 'articles', label: 'Regulatory & Formulation Articles', icon: BookOpen },
      ],
    },
    {
      title: 'ADMINISTRATION',
      items: [
        { id: 'admin', label: 'Firm Admin Portal', icon: Shield, badge: user.role === 'Admin' ? 'Active' : undefined },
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
          background: 'linear-gradient(135deg, #ffffff 0%, #f2f9f5 100%)',
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: 'var(--green-deep)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          {user.name
            .split(' ')
            .map((w) => w[0])
            .slice(0, 2)
            .join('')}
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--green-deep)' }}>{user.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user.email}
          </div>
        </div>
        <span className="badge badge-green" style={{ fontSize: 11, flexShrink: 0 }}>{user.role}</span>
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
                        background: 'var(--bg-highlight)',
                        color: 'var(--green-deep)',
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {item.badge && <span className="badge badge-green" style={{ fontSize: 11 }}>{item.badge}</span>}
                    <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
                  </div>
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
