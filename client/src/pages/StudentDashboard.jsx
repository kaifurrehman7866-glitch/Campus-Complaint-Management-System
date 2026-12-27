import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Clock3, FileText, Plus, Wrench } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/complaints/my')
      .then((data) => setRows(data.complaints))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = {
    total: rows.length,
    pending: rows.filter((row) => row.status === 'Pending').length,
    progress: rows.filter((row) => row.status === 'In Progress').length,
    resolved: rows.filter((row) => row.status === 'Resolved').length
  };

  return (
    <>
      <PageHeader
        eyebrow="STUDENT WORKSPACE"
        title={`Good day, ${user.fullName.split(' ')[0]}`}
        subtitle="Here’s an overview of your campus service requests."
        action={<Link className="primary-btn" to="/complaints/new"><Plus /> New complaint</Link>}
      />
      {error && <div className="alert error" role="alert">{error}</div>}
      <div className="stats-grid">
        <StatCard icon={FileText} label="Total complaints" value={counts.total} tone="blue" index={0} />
        <StatCard icon={Clock3} label="Pending" value={counts.pending} tone="amber" index={1} />
        <StatCard icon={Wrench} label="In progress" value={counts.progress} tone="violet" index={2} />
        <StatCard icon={ClipboardList} label="Resolved" value={counts.resolved} tone="green" index={3} />
      </div>
      <section className="panel recent-panel">
        <div className="panel-head"><div><span className="section-kicker">YOUR REQUESTS</span><h2>Recent complaints</h2></div><Link className="panel-link" to="/complaints">View all <ArrowRight /></Link></div>
        {loading ? <div className="loading-row"><span className="button-spinner" /> Loading your complaints…</div> : rows.length ? (
          <div className="table-wrap">
            <table><thead><tr><th>Complaint</th><th>Category</th><th>Location</th><th>Status</th><th>Submitted</th></tr></thead>
              <tbody>{rows.slice(0, 5).map((row) => <tr key={row.id}><td data-label="Complaint"><Link className="table-link" to={`/complaints/${row.id}`}>{row.title}</Link><small className="table-sub">Request #{String(row.id).padStart(4, '0')}</small></td><td data-label="Category">{row.category}</td><td data-label="Location">{row.location}</td><td data-label="Status"><StatusBadge status={row.status} /></td><td data-label="Submitted">{new Date(row.created_at).toLocaleDateString()}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <EmptyState icon={ClipboardList} title="Your campus requests start here" text="Submit a complaint to report a facility issue and follow its progress." action={<Link className="secondary-btn" to="/complaints/new"><Plus /> Create a complaint</Link>} />}
      </section>
    </>
  );
}
