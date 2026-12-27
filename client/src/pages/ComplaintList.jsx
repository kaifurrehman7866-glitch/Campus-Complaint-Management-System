import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Filter, Search } from 'lucide-react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

const statuses = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
const categories = ['Classroom', 'Laboratory', 'Furniture', 'Electricity', 'Internet Connectivity', 'Washroom', 'Other'];

export default function ComplaintList({ admin = false }) {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async (term = submittedSearch) => {
    setLoading(true);
    setError('');
    const params = new URLSearchParams();
    if (term) params.set('search', term);
    if (admin && status) params.set('status', status);
    if (admin && category) params.set('category', category);
    try {
      const data = await api(`${admin ? '/admin/complaints' : '/complaints/my'}${params.size ? `?${params}` : ''}`);
      setRows(data.complaints);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(''); }, [admin]);

  const submitSearch = (event) => {
    event.preventDefault();
    setSubmittedSearch(search.trim());
    load(search.trim());
  };
  const filteredRows = rows.filter((row) =>
    (!status || row.status === status) && (!category || row.category === category)
  );
  const detailsPath = admin ? '/admin/complaints' : '/complaints';

  return (
    <>
      <PageHeader eyebrow={admin ? 'ADMINISTRATION' : 'STUDENT SERVICES'} title={admin ? 'Complaint management' : 'My complaints'} subtitle={admin ? 'Review incoming requests and keep their progress up to date.' : 'Search your reports and follow the latest status.'} />
      <section className="panel complaint-list-panel">
        <form className="filters" onSubmit={submitSearch}>
          <label className="search-box"><Search aria-hidden="true" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, location or student…" aria-label="Search complaints" /><button className="search-submit" aria-label="Search"><ArrowRight /></button></label>
          <label className="filter-select"><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="filter-select"><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="button" className="secondary-btn filter-apply" onClick={() => load()}><Filter /> Apply filters</button>
        </form>
        {error && <div className="alert error list-error" role="alert">{error}</div>}
        {loading ? <div className="loading-row"><span className="button-spinner" /> Loading complaints…</div> : filteredRows.length ? (
          <div className="table-wrap">
            <table><thead><tr><th>Complaint</th>{admin && <th>Submitted by</th>}<th>Category</th><th>Campus location</th><th>Status</th><th>Date submitted</th><th /></tr></thead>
              <tbody>{filteredRows.map((row) => (
                <tr key={row.id}>
                  <td data-label="Complaint"><Link className="table-link" to={`${detailsPath}/${row.id}`}>{row.title}</Link><small className="table-sub">#{String(row.id).padStart(4, '0')}</small></td>
                  {admin && <td data-label="Student">{row.student_name}<small className="table-sub">{row.student_email}</small></td>}
                  <td data-label="Category">{row.category}</td><td data-label="Location">{row.location}</td><td data-label="Status"><StatusBadge status={row.status} /></td>
                  <td data-label="Submitted">{new Date(row.created_at).toLocaleDateString()}</td>
                  <td data-label="Open"><Link className="row-action" to={`${detailsPath}/${row.id}`}>Details <ArrowRight /></Link></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <EmptyState icon={ClipboardList} title={submittedSearch || status || category ? 'No matching complaints' : 'No complaints to show'} text={submittedSearch || status || category ? 'Try adjusting your search or filters.' : admin ? 'New student submissions will appear here.' : 'Your submitted complaints will appear here.'} />}
      </section>
    </>
  );
}
