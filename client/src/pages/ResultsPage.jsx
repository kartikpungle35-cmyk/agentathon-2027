import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../services/api';

export default function ResultsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    publicApi
      .getResults()
      .then((res) => setData(res))
      .catch((err) => setError(err.message || 'Unable to load final results.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="portal-page portal-page-paper">
      <div className="container">
        <div className="portal-header">
          <div>
            <span className="eyebrow">PHASE 02 / FINAL OFFLINE HACKATHON</span>
            <h1 className="section-title-display" style={{ marginBottom: 0 }}>
              FINAL RESULTS.
            </h1>
          </div>
          <Link to="/shortlist" className="btn btn-outline-dark btn-sm">
            ← Round 1 Shortlist
          </Link>
        </div>

        {loading && <p className="font-mono">LOADING FINAL RESULTS...</p>}
        {error && <div className="alert-box alert-error">{error}</div>}

        {!loading && data && !data.published && (
          <div className="portal-card-paper">
            <span className="badge-mono badge-offline" style={{ marginBottom: '12px' }}>
              RESULTS PENDING FINALE
            </span>
            <h2 className="font-display" style={{ margin: '0 0 10px', fontSize: '28px' }}>
              FINAL RESULTS NOT YET PUBLISHED.
            </h2>
            <p style={{ maxWidth: '640px', margin: '0 0 16px' }}>
              The one-day offline finale is tentatively scheduled between{' '}
              <strong>26 and 28 January 2027</strong>. Official winners and finalist rankings will be
              published here following live agent testing and human jury evaluation.
            </p>
            <span className="placeholder-tag placeholder-tag-on-paper">Venue: {data.venue}</span>
          </div>
        )}

        {!loading && data && data.published && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div>
              <span className="eyebrow">WINNING AGENTS</span>
              {data.winners.length === 0 ? (
                <div className="portal-card-paper">No winner records assigned yet.</div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  {data.winners.map((w) => (
                    <article
                      key={w._id}
                      style={{
                        background: 'linear-gradient(135deg, #52BAFF 0%, #2F8BFF 55%, #1D5CE5 100%)',
                        color: '#FFFFFF',
                        padding: '24px',
                        borderRadius: '16px',
                        border: '1px solid rgba(168, 224, 255, 0.7)',
                        boxShadow: '0 14px 32px rgba(47, 139, 255, 0.25)'
                      }}
                    >
                      <div className="font-mono" style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px' }}>
                        {w.awardTitle} • {w.teamCode}
                      </div>
                      <h2 className="font-display" style={{ margin: '0 0 8px', fontSize: '26px' }}>{w.teamName}</h2>
                      <p style={{ margin: '0 0 6px', fontWeight: 600 }}>{w.agentName}</p>
                      <p style={{ margin: 0, fontSize: '13px' }}>{w.institution} • {w.domain}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {data.finalists.length > 0 && (
              <div>
                <span className="eyebrow">FINALIST TEAMS</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                  {data.finalists.map((f) => (
                    <article key={f._id} className="portal-card-paper">
                      <div className="font-mono" style={{ fontSize: '11px', color: 'var(--orange)', marginBottom: '6px' }}>
                        {f.teamCode} • {f.domain}
                      </div>
                      <h3 className="font-heading" style={{ margin: '0 0 6px' }}>{f.teamName}</h3>
                      <p style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 600 }}>{f.agentName}</p>
                      <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted-dark)' }}>{f.institution}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
