import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../services/api';
import { useEvent } from '../context/EventContext';

const DOMAIN_FILTERS = [
  'All',
  'Healthcare',
  'Education',
  'Agriculture',
  'Finance',
  'Smart Cities',
  'Environment',
  'Open Innovation'
];

export default function ShortlistPage() {
  const { announcements } = useEvent();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('All');

  useEffect(() => {
    publicApi
      .getShortlist()
      .then((res) => setData(res))
      .catch((err) => setError(err.message || 'Unable to load shortlist.'))
      .finally(() => setLoading(false));
  }, []);

  const shortlistAnnouncements = announcements.filter((a) => a.category === 'shortlist');

  const filteredTeams = (data?.teams || []).filter((t) => {
    if (domain !== 'All' && t.domain !== domain) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return `${t.teamCode} ${t.teamName} ${t.institution} ${t.agentName}`.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <main className="portal-page portal-page-black">
      <div className="container">
        <div className="portal-header">
          <div>
            <span className="eyebrow">PHASE 01 → PHASE 02 ADVANCEMENT</span>
            <h1 className="section-title-display" style={{ color: 'var(--paper)', marginBottom: 0 }}>
              ROUND 1 SHORTLIST.
            </h1>
          </div>
          <Link to="/results" className="btn btn-outline-light btn-sm">
            Final Results Portal →
          </Link>
        </div>

        {loading && <p className="font-mono" style={{ color: 'var(--orange)' }}>LOADING SHORTLIST STATUS...</p>}
        {error && <div className="alert-box alert-error">{error}</div>}

        {!loading && data && !data.published && (
          <div className="portal-card" style={{ borderColor: 'var(--orange)' }}>
            <span className="badge-mono badge-online" style={{ marginBottom: '12px' }}>
              AWAITING PUBLICATION
            </span>
            <h2 className="font-display" style={{ margin: '0 0 10px', fontSize: '28px', color: 'var(--paper)' }}>
              OFFICIAL SHORTLIST NOT YET PUBLISHED.
            </h2>
            <p style={{ color: 'var(--concrete)', maxWidth: '640px', margin: '0 0 18px' }}>
              Round 1 online evaluation takes place around <strong>15 January 2027</strong>. Once the
              evaluation committee confirms advancing teams, the official shortlist will appear here
              automatically.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="placeholder-tag">Target Shortlist Date: {data.shortlistDate}</span>
              <Link to="/dashboard" className="btn btn-outline-light btn-sm">
                Check Team Dashboard →
              </Link>
            </div>
          </div>
        )}

        {!loading && data && data.published && (
          <div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <input
                className="brutal-input"
                style={{ maxWidth: '320px' }}
                placeholder="Search team code, name, or agent..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="brutal-select"
                style={{ maxWidth: '220px' }}
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
              >
                {DOMAIN_FILTERS.map((d) => (
                  <option key={d} value={d}>{d === 'All' ? 'All Domains' : d}</option>
                ))}
              </select>
            </div>

            {filteredTeams.length === 0 ? (
              <div className="portal-card">
                <p style={{ margin: 0, color: 'var(--concrete)' }}>No matching shortlisted teams found.</p>
              </div>
            ) : (
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Team Code</th>
                      <th>Team Name</th>
                      <th>Institution</th>
                      <th>Agent Proposal</th>
                      <th>Domain</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeams.map((t) => (
                      <tr key={t._id}>
                        <td className="font-mono" style={{ color: 'var(--orange)' }}>{t.teamCode}</td>
                        <td><strong>{t.teamName}</strong></td>
                        <td>{t.institution}</td>
                        <td>{t.agentName}</td>
                        <td>{t.domain}</td>
                        <td>
                          <span className={`status-pill status-${t.status}`}>{t.status.toUpperCase()}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {shortlistAnnouncements.length > 0 && (
          <div style={{ marginTop: '28px' }}>
            <span className="eyebrow">SHORTLIST NOTICES</span>
            <div style={{ display: 'grid', gap: '12px' }}>
              {shortlistAnnouncements.map((a) => (
                <div key={a._id} className="portal-card">
                  <strong style={{ display: 'block', marginBottom: '6px' }}>{a.title}</strong>
                  <p style={{ margin: 0, color: 'var(--concrete)', fontSize: '14px' }}>{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
