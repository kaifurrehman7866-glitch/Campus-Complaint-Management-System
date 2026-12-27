import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Ban, CheckCircle2, Clock3, FileText, Wrench } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api('/admin/dashboard/stats'), api('/admin/complaints')])
      .then(([statsResult, complaintsResult]) => {
        setStats(statsResult.stats);
        setRows(complaintsResult.complaints);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader eyebrow="ADMINISTRATOR WORKSPACE" title={`Welcome, ${user.fullName.split(' ')[0]}`} subtitle="Campus maintenance overview and incoming student reports." action={<Link className="secondary-btn" to="/admin/complaints"><FileText /> Manage complaints</Link>} />
      {error && <div className="alert error" role="alert"><AlertCircle />{error}</div>}
      <div className="stats-grid">
        <StatCard icon={FileText} label="Total complaints" value={stats?.total} tone="blue" index={0} />
        <StatCard icon={Clock3} label="Pending" value={stats?.pending} tone="amber" index={1} />
        <StatCard icon={Wrench} label="In progress" value={stats?.inProgress} tone="violet" index={2} />
        <StatCard icon={CheckCircle2} label="Resolved" value={stats?.resolved} tone="green" index={3} />
        <StatCard icon={Ban} label="Rejected" value={stats?.rejected} tone="rose" index={4} />
      </div>
      <section className="panel recent-panel">
        <div className="panel-head"><div><span className="section-kicker">CAMPUS SERVICE QUEUE</span><h2>Latest complaints</h2></div><Link className="panel-link" to="/admin/complaints">Open management <ArrowRight /></Link></div>
        {loading ? <div className="loading-row"><span className="button-spinner" /> Loading campus data…</div> : rows.length ? (
          <div className="table-wrap"><table><thead><tr><th>Complaint</th><th>Student</th><th>Category</th><th>Location</th><th>Status</th><th>Submitted</th></tr></thead>
            <tbody>{rows.slice(0, 7).map((row) => <tr key={row.id}><td data-label="Complaint"><Link className="table-link" to={`/admin/complaints/${row.id}`}>{row.title}</Link><small className="table-sub">#{String(row.id).padStart(4, '0')}</small></td><td data-label="Student">{row.student_name}</td><td data-label="Category">{row.category}</td><td data-label="Location">{row.location}</td><td data-label="Status"><StatusBadge status={row.status} /></td><td data-label="Submitted">{new Date(row.created_at).toLocaleDateString()}</td></tr>)}</tbody>
          </table></div>
        ) : <EmptyState icon={FileText} title="No complaints submitted" text="Student reports will appear here as they are received." />}
      </section>
    </>
  );
}
