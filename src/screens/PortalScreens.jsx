import React, { useState, useRef, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  Calendar,
  Upload,
  Download,
  Lock,
  History,
  Send,
  CreditCard,
  Clock,
  FileText,
  X,
  Search,
  LayoutGrid,
  List,
  ArrowRight,
  ChevronRight,
  MessageSquare,
  FolderLock,
} from 'lucide-react';
import { StateView } from '../components/StateView';

/* 7. CLIENT DASHBOARD SCREEN (CASES) */
export function ClientDashboardScreen({ projects, onToggleMilestone, onNavigate, userRole }) {
  const isAdmin = userRole === 'Admin';
  const [viewState, setViewState] = useState('ready'); // ready | loading | empty | error
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [layoutMode, setLayoutMode] = useState('grid'); // grid | list
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const filteredProjects = projects.filter((p) => {
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchQuery =
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.id.toLowerCase().includes(query.toLowerCase()) ||
      p.service.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });

  const inProgressCount = projects.filter((p) => p.status === 'In Progress').length;
  const reviewCount = projects.filter((p) => p.status === 'Review').length;

  const totalMilestones = projects.reduce((sum, p) => sum + p.milestones.length, 0);
  const doneMilestones = projects.reduce(
    (sum, p) => sum + p.milestones.filter((m) => m.done).length,
    0
  );
  const avgProgress =
    totalMilestones > 0 ? Math.round((doneMilestones / totalMilestones) * 100) : 0;
  const nextCallProject = projects.find((p) => Boolean(p.nextCall));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Executive Case Summary Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0d2b5c 0%, #133b7a 60%, #1a4f9e 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 16px 14px',
          color: '#ffffff',
          border: '1px solid rgba(243, 210, 137, 0.28)',
          boxShadow: '0 6px 20px rgba(19, 59, 122, 0.16)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 8,
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>{projects.length}</div>
            <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.78)', marginTop: 3, letterSpacing: '0.02em' }}>
              Active Cases
            </div>
          </div>
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.16)', borderRight: '1px solid rgba(255,255,255,0.16)' }}>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>{avgProgress}%</div>
            <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.78)', marginTop: 3, letterSpacing: '0.02em' }}>
              Overall Progress
            </div>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>
              {doneMilestones}/{totalMilestones}
            </div>
            <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.78)', marginTop: 3, letterSpacing: '0.02em' }}>
              Steps Done
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 14,
            height: 5,
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${avgProgress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #d9aa4c 0%, #f3d289 100%)',
              borderRadius: 999,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Search + Grid/List Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 13,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cases, IDs..."
            style={{
              padding: '9px 12px 9px 36px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 13,
              borderColor: 'var(--border-light)',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-pill)',
            padding: 3,
            gap: 2,
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            aria-label="Grid view"
            onClick={() => setLayoutMode('grid')}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: layoutMode === 'grid' ? 'var(--navy-gradient)' : 'transparent',
              color: layoutMode === 'grid' ? '#ffffff' : 'var(--text-muted)',
              boxShadow: layoutMode === 'grid' ? 'var(--navy-shadow-sm)' : 'none',
              transition: 'all 0.15s ease',
            }}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            type="button"
            aria-label="List view"
            onClick={() => setLayoutMode('list')}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: layoutMode === 'list' ? 'var(--navy-gradient)' : 'transparent',
              color: layoutMode === 'list' ? '#ffffff' : 'var(--text-muted)',
              boxShadow: layoutMode === 'list' ? 'var(--navy-shadow-sm)' : 'none',
              transition: 'all 0.15s ease',
            }}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {[
          { id: 'All', label: `All (${projects.length})` },
          { id: 'In Progress', label: `In Progress (${inProgressCount})` },
          { id: 'Review', label: `Review (${reviewCount})` },
        ].map((f) => {
          const active = statusFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              style={{
                flexShrink: 0,
                fontSize: 12,
                padding: '6px 13px',
                borderColor: active ? 'transparent' : 'var(--border-light)',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {viewState === 'loading' && <StateView type="loading" />}
      {viewState === 'error' && (
        <StateView type="error" onAction={() => setViewState('ready')} actionLabel="Retry Connection" />
      )}
      {viewState === 'empty' && (
        <StateView
          type="empty"
          title="No active cases"
          message="Submit a new enquiry to start a consulting or expert witness case."
          actionLabel="New Enquiry"
          onAction={() => onNavigate('enquiry')}
        />
      )}

      {viewState === 'ready' && filteredProjects.length === 0 && (
        <StateView type="empty" title="No matching cases" message="Try a different search or filter." />
      )}

      {/* Case Cards */}
      {viewState === 'ready' && filteredProjects.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: layoutMode === 'grid' ? 'repeat(2, 1fr)' : '1fr',
            gap: 12,
            alignItems: 'stretch',
          }}
        >
          {filteredProjects.map((proj) => {
            const doneCount = proj.milestones.filter((m) => m.done).length;
            const pct = Math.round((doneCount / proj.milestones.length) * 100);
            const imgSrc = proj.id === 'EP-2026-041' ? '/service-witness.jpg' : '/service-lab.jpg';

            if (layoutMode === 'list') {
              return (
                <div
                  key={proj.id}
                  className="card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProjectId(proj.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProjectId(proj.id);
                    }
                  }}
                  style={{
                    padding: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={imgSrc}
                    alt={proj.title}
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 10,
                      objectFit: 'cover',
                      flexShrink: 0,
                      display: 'block',
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13.5,
                        color: 'var(--navy-deep)',
                        lineHeight: 1.25,
                      }}
                    >
                      {proj.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {proj.service} • {proj.status}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div
                        style={{
                          flex: 1,
                          height: 5,
                          background: 'var(--bg-subtle)',
                          borderRadius: 999,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: 'var(--navy-deep)',
                            borderRadius: 999,
                          }}
                        />
                      </div>
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--navy-deep)', whiteSpace: 'nowrap' }}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={17} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </div>
              );
            }

            return (
              <div
                key={proj.id}
                className="card"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProjectId(proj.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProjectId(proj.id);
                  }
                }}
                style={{
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  cursor: 'pointer',
                }}
              >
                <div style={{ height: 88, borderRadius: 10, overflow: 'hidden' }}>
                  <img
                    src={imgSrc}
                    alt={proj.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block',
                    }}
                  />
                </div>

                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: 'var(--navy-deep)',
                    lineHeight: 1.3,
                    flex: 1,
                  }}
                >
                  {proj.title}
                </div>

                <div
                  style={{
                    height: 4,
                    background: 'var(--bg-subtle)',
                    borderRadius: 999,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: 'var(--navy-deep)',
                      borderRadius: 999,
                    }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 12, color: 'var(--navy-deep)' }}>
                    {pct}% Done
                  </span>
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: 'var(--navy-gradient)',
                      boxShadow: 'var(--navy-shadow-sm)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Next Consultation Call Card */}
      {nextCallProject && (
        <div
          className="card"
          style={{
            padding: '13px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0, flex: 1 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'var(--bg-subtle)',
                color: 'var(--navy-deep)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Calendar size={19} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Next Consultation
              </div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: 'var(--navy-deep)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  marginTop: 1,
                }}
              >
                {nextCallProject.nextCall}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ flexShrink: 0, padding: '7px 12px', fontSize: 12 }}
            onClick={() => onNavigate('book-call')}
          >
            Manage
          </button>
        </div>
      )}

      {/* Case Detail & Timeline Modal */}
      {selectedProject && (() => {
        const doneCount = selectedProject.milestones.filter((m) => m.done).length;
        const pct = Math.round((doneCount / selectedProject.milestones.length) * 100);
        const firstPendingIdx = selectedProject.milestones.findIndex((m) => !m.done);
        const modalImg = selectedProject.id === 'EP-2026-041' ? '/service-witness.jpg' : '/service-lab.jpg';

        return (
          <div className="modal-backdrop" onClick={() => setSelectedProjectId(null)}>
            <div
              className="modal-panel"
              style={{ padding: 0, overflow: 'hidden' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: 'relative', height: 120 }}>
                <img
                  src={modalImg}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.92)',
                    color: 'var(--navy-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-neutral">{selectedProject.id}</span>
                  <span className="badge badge-green">{selectedProject.status}</span>
                  <span className="badge badge-neutral">{selectedProject.service}</span>
                </div>
                <h2 style={{ fontSize: 17.5, lineHeight: 1.3, marginBottom: 12 }}>
                  {selectedProject.title}
                </h2>

                <div
                  style={{
                    background: 'var(--bg-highlight)',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    fontSize: 12.5,
                    color: 'var(--navy-deep)',
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                    <Calendar size={14} style={{ flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {selectedProject.nextCall}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProjectId(null);
                      onNavigate('book-call');
                    }}
                    style={{
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: 'var(--navy-deep)',
                      textDecoration: 'underline',
                      flexShrink: 0,
                    }}
                  >
                    Call
                  </button>
                </div>

                {/* Progress Bar */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, color: 'var(--text-secondary)' }}>
                    <span>Case Progress</span>
                    <strong style={{ color: 'var(--navy-deep)' }}>
                      {pct}% ({doneCount}/{selectedProject.milestones.length})
                    </strong>
                  </div>
                  <div style={{ height: 6, background: 'var(--bg-subtle)', borderRadius: 999, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: 'var(--navy-deep)',
                        borderRadius: 999,
                        transition: 'width 0.25s ease',
                      }}
                    />
                  </div>
                </div>

                {/* Vertical Timeline Stepper */}
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 16 }}>
                  {selectedProject.milestones.map((m, idx) => {
                    const isLast = idx === selectedProject.milestones.length - 1;
                    const isCurrent = idx === firstPendingIdx;
                    return (
                      <div
                        key={m.id}
                        role={isAdmin ? 'button' : undefined}
                        tabIndex={isAdmin ? 0 : undefined}
                        onClick={() => isAdmin && onToggleMilestone(selectedProject.id, m.id)}
                        onKeyDown={(e) => {
                          if (isAdmin && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            onToggleMilestone(selectedProject.id, m.id);
                          }
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'stretch',
                          gap: 12,
                          cursor: isAdmin ? 'pointer' : 'default',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20 }}>
                          {m.done ? (
                            <CheckCircle2 size={18} style={{ color: 'var(--navy-deep)', flexShrink: 0 }} />
                          ) : isCurrent ? (
                            <span
                              style={{
                                width: 16,
                                height: 16,
                                borderRadius: '50%',
                                border: '2px solid var(--navy-deep)',
                                background: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                marginTop: 1,
                              }}
                            >
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--navy-deep)' }} />
                            </span>
                          ) : (
                            <Circle size={17} style={{ color: 'var(--border-medium)', flexShrink: 0 }} />
                          )}
                          {!isLast && (
                            <div
                              style={{
                                width: 2,
                                flex: 1,
                                minHeight: 18,
                                background: m.done ? 'var(--navy-deep)' : 'var(--border-light)',
                                margin: '3px 0',
                              }}
                            />
                          )}
                        </div>
                        <div style={{ paddingBottom: isLast ? 0 : 14, flex: 1 }}>
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: m.done || isCurrent ? 600 : 500,
                              color: m.done || isCurrent ? 'var(--navy-deep)' : 'var(--text-secondary)',
                            }}
                          >
                            {m.label}
                          </div>
                          <div style={{ fontSize: 11, color: isCurrent ? 'var(--navy-primary)' : 'var(--text-muted)', marginTop: 1 }}>
                            {m.done ? 'Completed' : isCurrent ? 'In Progress' : 'Upcoming'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Modal Action Buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setSelectedProjectId(null);
                      onNavigate('messages');
                    }}
                  >
                    <MessageSquare size={14} /> Message
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setSelectedProjectId(null);
                      onNavigate('documents');
                    }}
                  >
                    <FolderLock size={14} /> Open Docs
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

/* 8. DOCUMENTS SCREEN */
export function DocumentsScreen({ documents, onUploadDocument, onChangeAccess }) {
  const [historyDoc, setHistoryDoc] = useState(null);
  const [filter, setFilter] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadDocument({
      id: `doc-${Date.now()}`,
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      uploadedBy: 'Current User',
      date: 'Dec 22, 2026',
      access: 'Sponsor & Consultant',
      history: [`Uploaded by Current User (Dec 22, 2026)`],
    });
    e.target.value = '';
  };

  const handleDownload = (doc) => {
    const blob = new Blob([`Sample placeholder content for ${doc.name}\nAccess: ${doc.access}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const [accessFilter, setAccessFilter] = useState('All');

  const filtered = documents.filter((d) => {
    const matchQuery = d.name.toLowerCase().includes(filter.toLowerCase());
    const matchAccess =
      accessFilter === 'All' ||
      (accessFilter === 'Counsel' && d.access.includes('Counsel')) ||
      (accessFilter === 'Sponsor' && d.access.includes('Sponsor'));
    return matchQuery && matchAccess;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Mobile Search + Upload Icon Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            className="input"
            placeholder="Search files..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ paddingLeft: 34, borderRadius: 'var(--radius-pill)', fontSize: 13 }}
          />
        </div>

        <label
          aria-label="Upload Document"
          className="btn btn-primary btn-sm"
          style={{ cursor: 'pointer', borderRadius: 'var(--radius-pill)', padding: '9px 14px', flexShrink: 0 }}
        >
          <Upload size={15} /> Upload
          <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} />
        </label>
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
        {[
          { id: 'All', label: `All (${documents.length})` },
          { id: 'Sponsor', label: 'Sponsor & Consultant' },
          { id: 'Counsel', label: 'Counsel Only' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setAccessFilter(f.id)}
            className={`btn btn-sm ${accessFilter === f.id ? 'btn-primary' : 'btn-outline'}`}
            style={{ flexShrink: 0, fontSize: 12 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <StateView type="empty" title="No matching documents" message="Upload a file or clear your search filter." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((doc) => (
            <div key={doc.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: 'var(--bg-highlight)',
                    color: 'var(--green-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <FileText size={19} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {doc.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                    {doc.size} • {doc.date}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Download ${doc.name}`}
                  onClick={() => handleDownload(doc)}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--bg-highlight)',
                    color: 'var(--green-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Download size={15} />
                </button>
                <button
                  type="button"
                  aria-label={`History for ${doc.name}`}
                  onClick={() => setHistoryDoc(doc)}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <History size={15} />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Lock size={13} style={{ color: 'var(--green-deep)', flexShrink: 0 }} />
                <select
                  aria-label={`Access control for ${doc.name}`}
                  className="select"
                  style={{ padding: '5px 10px', fontSize: 12, background: 'var(--bg-subtle)', border: 'none' }}
                  value={doc.access}
                  onChange={(e) => onChangeAccess(doc.id, e.target.value)}
                >
                  <option value="Sponsor & Consultant">Sponsor &amp; Consultant</option>
                  <option value="Confidential - Counsel Only">Confidential - Counsel Only</option>
                  <option value="Admin Only">Admin Only</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {historyDoc && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 18 }}>Activity History: {historyDoc.name}</h2>
              <button type="button" onClick={() => setHistoryDoc(null)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-secondary)' }}>
              {historyDoc.history.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

/* 9. MESSAGES SCREEN (Full-Screen Chat) */
export function MessagesScreen({ messages, onSendMessage }) {
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, height: '100%' }}>
      {/* Instagram-style Chat Header */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          paddingBottom: 12,
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'var(--navy-gradient)',
            boxShadow: 'var(--navy-shadow-sm)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 13,
            flexShrink: 0,
          }}
        >
          FC
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy-deep)' }}>Frank A. Chrzanowski, Ph.D.</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Principal Consultant • Confidential</div>
        </div>
      </div>

      {/* Scrollable Thread (No visible scrollbar) */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '14px 2px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          scrollbarWidth: 'none',
        }}
      >
        {messages.length === 0 ? (
          <StateView type="empty" title="No messages yet" message="Start a confidential conversation below." />
        ) : (
          messages.map((m) => {
            const isClient = m.role === 'client';
            return (
              <div
                key={m.id}
                style={{
                  alignSelf: isClient ? 'flex-end' : 'flex-start',
                  maxWidth: '78%',
                  background: isClient ? 'var(--navy-gradient)' : 'var(--bg-subtle)',
                  boxShadow: isClient ? 'var(--navy-shadow-sm)' : 'none',
                  color: isClient ? '#ffffff' : 'var(--text-primary)',
                  padding: '10px 14px',
                  borderRadius: 20,
                  borderBottomRightRadius: isClient ? 6 : 20,
                  borderBottomLeftRadius: isClient ? 20 : 6,
                }}
              >
                <div style={{ fontSize: 13.5, lineHeight: 1.4 }}>{m.text}</div>
                <div style={{ fontSize: 10.5, opacity: 0.7, marginTop: 4, textAlign: isClient ? 'right' : 'left' }}>
                  {m.time}
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      {/* Instagram-style Pill Input Bar */}
      <form
        onSubmit={handleSend}
        style={{
          flexShrink: 0,
          marginTop: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: '#ffffff',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-pill)',
          padding: '5px 5px 5px 14px',
          boxShadow: '0 2px 10px rgba(19, 59, 122, 0.06)',
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message..."
          style={{
            border: 'none',
            outline: 'none',
            flex: 1,
            fontSize: 13.5,
            background: 'transparent',
            color: 'var(--text-primary)',
          }}
        />
        <button
          type="submit"
          aria-label="Send message"
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'var(--navy-gradient)',
            boxShadow: 'var(--navy-shadow-sm)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}

/* 10. BILLING SCREEN */
export function BillingScreen({ invoices, onPayInvoice }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="grid-2">
        <div className="card-highlight">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green-deep)', fontWeight: 600, fontSize: 13.5 }}>
            <Clock size={16} /> Logged Billable Hours (Current Cycle)
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--green-deep)', marginTop: 8 }}>24.5 hrs</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>Across 2 active matters</div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontWeight: 600, fontSize: 13.5 }}>
            <CreditCard size={16} /> Fee Schedule &amp; Retainer
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--green-deep)', marginTop: 8 }}>Per Engagement Agreement</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>ACH, Wire, and Online Card accepted</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {invoices.map((inv) => (
          <div key={inv.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy-deep)' }}>{inv.id}</span>
              <span className={`badge ${inv.status === 'Paid' ? 'badge-green' : 'badge-warn'}`}>{inv.status}</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {inv.matterId} • {inv.period} • <strong>{inv.hours}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{inv.amountLabel}</span>
              {inv.status === 'Pending' ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onPayInvoice(inv.id)}>
                  Pay Online
                </button>
              ) : (
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--navy-deep)' }}>Settled</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
