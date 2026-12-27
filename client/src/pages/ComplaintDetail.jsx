import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

const statuses = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export default function ComplaintDetail({ admin = false }) {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('');
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api(`${admin ? '/admin/complaints' : '/complaints'}/${id}`);
      setData(result);
      setStatus(result.complaint.status);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [id, admin]);

  const update = async (event) => {
    event.preventDefault();
    if (!window.confirm(`Update this complaint to "${status}"?`)) return;
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await api(`/admin/complaints/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, remarks }) });
      setSuccess('Complaint status and history were updated.');
      setRemarks('');
      await load();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const backPath = admin ? '/admin/complaints' : '/complaints';
  if (loading) return <div className="loading-row"><span className="button-spinner" /> Loading complaint…</div>;
  if (!data) return <><PageHeader title="Complaint unavailable" action={<Link className="secondary-btn" to={backPath}><ArrowLeft /> Back to complaints</Link>} />{error && <div className="alert error" role="alert"><AlertCircle />{error}</div>}</>;

  const complaint = data.complaint;
  return (
    <>
      <PageHeader eyebrow={`REQUEST #${String(complaint.id).padStart(4, '0')}`} title="Complaint details" subtitle="Review the report and its status history." action={<Link className="secondary-btn" to={backPath}><ArrowLeft /> Back</Link>} />
      {error && <div className="alert error" role="alert"><AlertCircle />{error}</div>}
      {success && <div className="alert success" role="status"><CheckCircle2 />{success}</div>}
      <div className="detail-grid">
        <section className="panel detail-main">
          <div className="detail-head"><div><span className="section-kicker">COMPLAINT SUMMARY</span><h2>{complaint.title}</h2></div><StatusBadge status={complaint.status} /></div>
          <dl className="detail-facts"><div><dt>Category</dt><dd>{complaint.category}</dd></div><div><dt>Campus location</dt><dd>{complaint.location}</dd></div><div><dt>Submitted</dt><dd>{new Date(complaint.created_at).toLocaleString()}</dd></div>{admin && <div><dt>Student</dt><dd>{complaint.student_name}<small>{complaint.student_email}</small></dd></div>}</dl>
          <div className="description-block"><h3>Description</h3><p>{complaint.description}</p></div>
        </section>
        {admin && <aside className="panel status-panel"><div className="status-panel-title"><div className="form-icon"><ShieldCheck /></div><div><h2>Manage status</h2><p>Record a decision and optional note.</p></div></div><form onSubmit={update}><label className="field-label">Status<select value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label><label className="field-label">Administrator remarks<textarea rows="5" maxLength="1000" value={remarks} onChange={(event) => setRemarks(event.target.value)} placeholder="Add context for the student (optional)" /></label><button className="primary-btn full" disabled={saving}>{saving ? <><span className="button-spinner" /> Saving…</> : <><ShieldCheck /> Save status update</>}</button></form></aside>}
      </div>
      <section className="panel history">
        <div className="panel-head"><div><span className="section-kicker">AUDIT TRAIL</span><h2>Status history</h2></div><Clock3 /></div>
        {data.history?.length ? <div className="timeline">{data.history.map((item) => <div className="timeline-item" key={item.id}><span className="timeline-marker" /><div><strong>{item.old_status} <span>→</span> {item.new_status}</strong><p>{item.remarks || 'No remark was added.'}</p><small>{item.admin_name} · {new Date(item.changed_at).toLocaleString()}</small></div></div>)}</div> : <p className="muted history-empty">No status changes have been recorded yet.</p>}
      </section>
    </>
  );
}
