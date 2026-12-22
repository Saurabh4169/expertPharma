import React, { useState } from 'react';
import {
  Phone,
  Mail,
  ArrowRight,
  Calendar,
  FileText,
  Download,
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Scale,
  FlaskConical,
  ClipboardList,
  SearchCheck,
  X,
  Clock,
  Globe,
} from 'lucide-react';
import { FIRM_INFO, EXPERT_PROFILE, SERVICES } from '../data/sampleData';
import { StateView } from '../components/StateView';

const SERVICE_ICONS = {
  'expert-witness': Scale,
  'regulatory-documents': FileText,
  'product-development': FlaskConical,
  'project-management': ClipboardList,
  'due-diligence': SearchCheck,
};

/* 2. HOME SCREEN */
export function HomeScreen({ onNavigate, appointments, projects, notifications }) {
  const [searchQuery, setSearchQuery] = useState('');
  const unreadCount = notifications.filter((n) => !n.read).length;
  const nextApt = appointments.find((a) => a.status === 'Confirmed');

  const practiceQuick = [
    { id: 'expert-witness', label: 'Expert Witness', icon: Scale },
    { id: 'regulatory-documents', label: 'Regulatory', icon: FileText },
    { id: 'product-development', label: 'Formulation', icon: FlaskConical },
    { id: 'due-diligence', label: 'Due Diligence', icon: SearchCheck },
  ];

  const filteredServices = SERVICES.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Search Bar */}
      <div style={{ position: 'relative' }}>
        <SearchCheck
          size={17}
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          className="input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search services"
          style={{
            paddingLeft: 40,
            borderRadius: 'var(--radius-pill)',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-xs)',
          }}
        />
      </div>

      {/* Hero Banner with AI-Generated Image */}
      <div
        style={{
          borderRadius: 20,
          background: 'linear-gradient(135deg, #133b7a 0%, #1a4f9e 100%)',
          color: '#ffffff',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          alignItems: 'stretch',
          height: 142,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ padding: '16px 12px 16px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ color: '#ffffff', fontSize: 18, lineHeight: 1.2, margin: 0 }}>
              ExpertPharma, LLC
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'rgba(255,255,255,0.86)', lineHeight: 1.35 }}>
              Consulting &amp; Expert Witness
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{
                background: '#ffffff',
                color: 'var(--green-deep)',
                fontSize: 11.5,
                padding: '6px 10px',
                whiteSpace: 'nowrap',
              }}
              onClick={() => onNavigate('enquiry')}
            >
              Consult Now
            </button>
            <a
              href={`tel:${FIRM_INFO.phone.replace(/[^+\d]/g, '')}`}
              aria-label="Call ExpertPharma"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.18)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Phone size={13} />
            </a>
            <a
              href={`mailto:${FIRM_INFO.email}`}
              aria-label="Email ExpertPharma"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.18)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Mail size={13} />
            </a>
          </div>
        </div>

        <div style={{ position: 'relative', height: '100%' }}>
          <img
            src="/hero-expert.jpg"
            alt="Frank A. Chrzanowski, Ph.D."
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'right top',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* Practice Areas (Circular Icon Row) */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 17 }}>Practice Areas</h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-primary)' }}
          >
            See All
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {practiceQuick.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('services')}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: '#ffffff',
                    border: '1px solid var(--border-light)',
                    boxShadow: 'var(--shadow-xs)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--green-deep)',
                  }}
                >
                  <Icon size={22} />
                </div>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Matters & Next Call Horizontal Cards */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 17 }}>Portal Overview</h2>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-primary)' }}
          >
            See All
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          <div
            className="card"
            style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer' }}
            onClick={() => onNavigate('dashboard')}
          >
            <span className="badge badge-green" style={{ alignSelf: 'flex-start', fontSize: 11 }}>
              {projects.length} Active
            </span>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--green-deep)' }}>Client Matters</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Track milestones &amp; status
            </div>
          </div>

          <div
            className="card"
            style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer' }}
            onClick={() => onNavigate('book-call')}
          >
            <span className="badge badge-neutral" style={{ alignSelf: 'flex-start', fontSize: 11 }}>
              {nextApt ? nextApt.time : 'Available'}
            </span>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--green-deep)' }}>Next Call</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {nextApt ? nextApt.date : 'Book consultation'}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Services (2-Column Tall Cards matching reference) */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 17 }}>Featured Services</h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-primary)' }}
          >
            See All
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {filteredServices.slice(0, 2).map((srv) => {
            const Icon = SERVICE_ICONS[srv.id] || FileText;
            return (
              <div
                key={srv.id}
                className="card"
                style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10, cursor: 'pointer' }}
                onClick={() => onNavigate('services')}
              >
                <div
                  style={{
                    height: 92,
                    borderRadius: 14,
                    overflow: 'hidden',
                    position: 'relative',
                    background: 'var(--bg-highlight)',
                  }}
                >
                  <img
                    src="/hero-expert.jpg"
                    alt={srv.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: srv.id === 'expert-witness' ? 'left center' : 'right top',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      left: 8,
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.94)',
                      color: 'var(--green-deep)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                    }}
                  >
                    <Icon size={15} />
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--green-deep)', lineHeight: 1.3 }}>
                  {srv.title}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {srv.deliverables[0]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 3. ABOUT THE EXPERT SCREEN */
export function AboutExpertScreen({ onNavigate }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadCV = () => {
    const cvText = `${EXPERT_PROFILE.name}\n${EXPERT_PROFILE.role} - ${FIRM_INFO.name}\n\nSUMMARY\n${EXPERT_PROFILE.summary}\n\nEXPERIENCE\n${EXPERT_PROFILE.experience
      .map((e) => `- ${e.title} (${e.period}): ${e.desc}`)
      .join('\n')}\n\nEDUCATION\n${EXPERT_PROFILE.education
      .map((ed) => `- ${ed.degree}, ${ed.institution} (${ed.focus})`)
      .join('\n')}\n\nAFFILIATIONS\n${EXPERT_PROFILE.affiliations.map((a) => `- ${a}`).join('\n')}\n`;

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Frank_A_Chrzanowski_PhD_CV.txt';
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 18,
                background: 'var(--bg-highlight)',
                color: 'var(--green-deep)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              FC
            </div>
            <div>
              <h1 style={{ fontSize: 24, marginBottom: 4 }}>{EXPERT_PROFILE.name}</h1>
              <p style={{ margin: 0, color: 'var(--green-primary)', fontWeight: 600, fontSize: 14.5 }}>
                {EXPERT_PROFILE.role}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={handleDownloadCV}>
              <Download size={16} />
              {downloaded ? 'CV Downloaded' : 'Download CV'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('enquiry')}>
              Request Consultation
            </button>
          </div>
        </div>

        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.65 }}>
          {EXPERT_PROFILE.summary}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <Briefcase size={20} style={{ color: 'var(--green-deep)' }} />
            <h2 style={{ fontSize: 18 }}>Experience</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {EXPERT_PROFILE.experience.map((item, idx) => (
              <div key={idx} style={{ borderLeft: '2px solid var(--green-border)', paddingLeft: 14 }}>
                <span className="badge badge-green" style={{ marginBottom: 6 }}>{item.period}</span>
                <h3 style={{ fontSize: 15.5, marginBottom: 2 }}>{item.title}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>{item.org}</div>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <GraduationCap size={20} style={{ color: 'var(--green-deep)' }} />
              <h2 style={{ fontSize: 18 }}>Education</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {EXPERT_PROFILE.education.map((ed, idx) => (
                <div key={idx} style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontWeight: 600, color: 'var(--green-deep)', fontSize: 14.5 }}>{ed.degree}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{ed.institution}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{ed.focus}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Award size={20} style={{ color: 'var(--green-deep)' }} />
              <h2 style={{ fontSize: 18 }}>Professional Affiliations</h2>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {EXPERT_PROFILE.affiliations.map((aff, idx) => (
                <li key={idx}>{aff}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. SERVICES SCREEN */
export function ServicesScreen({ onSelectServiceForEnquiry }) {
  const [selectedService, setSelectedService] = useState(null);
  const [query, setQuery] = useState('');

  const filtered = SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  // Full-page Service Detail View (HiveTennis reference - no gradient, no scroll)
  if (selectedService) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Clean Hero Image (No gradient) */}
        <div style={{ borderRadius: 16, overflow: 'hidden', height: 140 }}>
          <img
            src="/hero-expert.jpg"
            alt={selectedService.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        </div>

        {/* Concise Details Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
          <h1 style={{ fontSize: 18, margin: 0 }}>{selectedService.title}</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 12.5, lineHeight: 1.45 }}>
            {selectedService.shortDesc}
          </p>

          <ul style={{ margin: 0, paddingLeft: 16, color: 'var(--text-secondary)', fontSize: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {selectedService.details.slice(0, 2).map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {selectedService.deliverables.map((del, i) => (
              <span key={i} className="badge badge-neutral" style={{ fontSize: 11 }}>{del}</span>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Confidential</div>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--navy-deep)' }}>Conflict Check</div>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelectServiceForEnquiry(selectedService.title)}
          >
            Enquire Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Mobile Search Bar */}
      <div style={{ position: 'relative' }}>
        <SearchCheck
          size={16}
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search consulting services..."
          style={{ paddingLeft: 38, borderRadius: 'var(--radius-pill)', fontSize: 13 }}
        />
      </div>

      {/* 2-Column Grid with ENQUIRY Button */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {filtered.map((srv, idx) => {
          const positions = ['left center', 'right top', 'center', 'left top', 'right center'];
          return (
            <div
              key={srv.id}
              className="card"
              style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}
            >
              <div
                onClick={() => setSelectedService(srv)}
                style={{
                  height: 82,
                  borderRadius: 12,
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
              >
                <img
                  src="/hero-expert.jpg"
                  alt={srv.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: positions[idx % positions.length],
                    display: 'block',
                  }}
                />
              </div>

              <div
                onClick={() => setSelectedService(srv)}
                style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--navy-deep)', lineHeight: 1.25, cursor: 'pointer' }}
              >
                {srv.title}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.3, flex: 1 }}>
                {srv.deliverables[0]}
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%', borderRadius: 10, fontSize: 12, letterSpacing: '0.03em' }}
                onClick={() => setSelectedService(srv)}
              >
                ENQUIRY
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. ENQUIRY SCREEN */
export function EnquiryScreen({ preselectedService, onSubmitEnquiry }) {
  const [clientType, setClientType] = useState('Law Firm');
  const [service, setService] = useState(preselectedService || 'Expert Witness');
  const [parties, setParties] = useState('');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!parties.trim() || !description.trim()) {
      setError('Please provide the parties involved (for conflict check) and a brief description.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      const newId = `ENQ-2026-${Math.floor(100 + Math.random() * 900)}`;
      onSubmitEnquiry({
        id: newId,
        clientType,
        service,
        parties,
        deadline: deadline || 'Flexible',
        description,
        status: 'Pending Review',
      });
      setSubmitting(false);
      setSubmittedId(newId);
    }, 600);
  };

  if (submitting) {
    return <StateView type="loading" title="Submitting Enquiry" message="Logging conflict check details securely..." />;
  }

  if (submittedId) {
    return (
      <div className="card" style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center', padding: '36px 24px' }}>
        <CheckCircle2 size={44} style={{ color: 'var(--green-deep)', margin: '0 auto 12px' }} />
        <h2 style={{ fontSize: 22, marginBottom: 8 }}>Enquiry Received ({submittedId})</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, marginBottom: 20 }}>
          Thank you. ExpertPharma, LLC has logged your conflict-check information for <strong>{service}</strong>.
          Dr. Chrzanowski’s office will respond promptly.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setSubmittedId('');
            setParties('');
            setDescription('');
            setDeadline('');
          }}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
      {error && (
        <div role="alert" style={{ background: 'var(--status-error-bg)', color: 'var(--status-error-text)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: 12.5 }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div>
          <label className="label" htmlFor="enq-client-type" style={{ fontSize: 12, marginBottom: 4 }}>Client Type</label>
          <select id="enq-client-type" className="select" style={{ padding: '8px 10px', fontSize: 13 }} value={clientType} onChange={(e) => setClientType(e.target.value)}>
            <option value="Law Firm">Law Firm</option>
            <option value="Pharma Company">Pharma Co.</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="enq-service" style={{ fontSize: 12, marginBottom: 4 }}>Service</label>
          <select id="enq-service" className="select" style={{ padding: '8px 10px', fontSize: 13 }} value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="enq-parties" style={{ fontSize: 12, marginBottom: 4 }}>Parties Involved (Conflict Check)</label>
        <input
          id="enq-parties"
          className="input"
          style={{ padding: '8px 12px', fontSize: 13 }}
          value={parties}
          onChange={(e) => setParties(e.target.value)}
          placeholder="e.g., Plaintiff / Defendant or Sponsor"
        />
      </div>

      <div>
        <label className="label" htmlFor="enq-deadline" style={{ fontSize: 12, marginBottom: 4 }}>Target Deadline</label>
        <input
          id="enq-deadline"
          type="date"
          className="input"
          style={{ padding: '8px 12px', fontSize: 13 }}
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
      </div>

      <div>
        <label className="label" htmlFor="enq-desc" style={{ fontSize: 12, marginBottom: 4 }}>Case Description</label>
        <textarea
          id="enq-desc"
          className="textarea"
          rows={2}
          style={{ padding: '8px 12px', fontSize: 13 }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Briefly describe the dosage form or scope..."
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }}>
        Submit Enquiry &amp; Conflict Check
      </button>
    </form>
  );
}

/* 6. BOOK A CALL SCREEN */
export function BookCallScreen({ appointments, onAddAppointment, onUpdateAppointment }) {
  const [date, setDate] = useState('2026-12-30');
  const [time, setTime] = useState('11:00 AM');
  const [timezone, setTimezone] = useState('America/New_York (EST)');
  const [title, setTitle] = useState('Initial Technical Consultation');
  const [rescheduleId, setRescheduleId] = useState(null);

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:30 PM'];

  const handleBook = (e) => {
    e.preventDefault();
    if (rescheduleId) {
      onUpdateAppointment(rescheduleId, { date, time, timezone, status: 'Confirmed' });
      setRescheduleId(null);
    } else {
      onAddAppointment({
        id: `apt-${Date.now()}`,
        matterId: 'New Consultation',
        title,
        date,
        time,
        timezone,
        status: 'Confirmed',
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, marginBottom: 6 }}>Book or Manage a Consultation Call</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Schedule a confidential call with Frank A. Chrzanowski, Ph.D.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <form className="card" onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: 18 }}>
            {rescheduleId ? 'Reschedule Selected Call' : 'Schedule New Call'}
          </h2>

          <div>
            <label className="label">Topic / Matter</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <label className="label">Date</label>
            <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div>
            <label className="label">Time Slot</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`btn btn-sm ${time === slot ? 'btn-primary' : 'btn-outline'}`}
                >
                  <Clock size={14} /> {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Time Zone</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe size={16} style={{ color: 'var(--text-muted)' }} />
              <select className="select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="America/New_York (EST)">America/New_York (EST)</option>
                <option value="America/Chicago (CST)">America/Chicago (CST)</option>
                <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
                <option value="Europe/London (GMT)">Europe/London (GMT)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button type="submit" className="btn btn-primary">
              {rescheduleId ? 'Confirm Reschedule' : 'Confirm Booking'}
            </button>
            {rescheduleId && (
              <button type="button" className="btn btn-outline" onClick={() => setRescheduleId(null)}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontSize: 18 }}>Scheduled Calls</h2>
          {appointments.length === 0 ? (
            <StateView type="empty" title="No calls scheduled" message="Use the form to book a consultation." />
          ) : (
            appointments.map((apt) => (
              <div key={apt.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-neutral">{apt.matterId}</span>
                  <span className={`badge ${apt.status === 'Cancelled' ? 'badge-error' : 'badge-green'}`}>
                    {apt.status}
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 15.5 }}>{apt.title}</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                  {apt.date} at {apt.time} ({apt.timezone})
                </div>
                {apt.status !== 'Cancelled' && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setRescheduleId(apt.id);
                        setDate(apt.date);
                        setTime(apt.time);
                        setTimezone(apt.timezone);
                      }}
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onUpdateAppointment(apt.id, { status: 'Cancelled' })}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
