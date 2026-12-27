import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';

const categories = ['Classroom', 'Laboratory', 'Furniture', 'Electricity', 'Internet Connectivity', 'Washroom', 'Other'];

export default function SubmitComplaint() {
  const [form, setForm] = useState({ title: '', category: '', location: '', description: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const setField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await api('/complaints', { method: 'POST', body: JSON.stringify(form) });
      setSuccess('Your complaint has been submitted. You can track updates in My Complaints.');
      setForm({ title: '', category: '', location: '', description: '' });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="STUDENT SERVICES" title="Report a campus issue" subtitle="Share the details and our team will review your request." />
      <section className="form-panel">
        <div className="form-panel-intro"><div className="form-icon"><Send /></div><div><h2>Complaint details</h2><p>Fields marked with <span>*</span> are required.</p></div></div>
        {error && <div className="alert error" role="alert"><AlertCircle />{error}</div>}
        {success && <div className="alert success" role="status"><CheckCircle2 />{success}</div>}
        <form onSubmit={submit} className="complaint-form">
          <label className="field-label">Complaint title <span className="required">*</span><input value={form.title} onChange={setField('title')} placeholder="For example: Projector not working in Room 204" maxLength="120" required /></label>
          <div className="form-grid">
            <label className="field-label">Category <span className="required">*</span><select value={form.category} onChange={setField('category')} required><option value="">Choose a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className="field-label">Campus location <span className="required">*</span><input value={form.location} onChange={setField('location')} placeholder="Building, floor, room or area" maxLength="150" required /></label>
          </div>
          <label className="field-label">Description <span className="required">*</span><textarea value={form.description} onChange={setField('description')} placeholder="Describe the issue, when it started, and any details that may help the team." minLength="10" rows="6" required /><small className="field-hint">Please provide at least 10 characters so the team can understand the issue.</small></label>
          <div className="form-actions"><Link className="secondary-btn" to="/dashboard"><ArrowLeft /> Cancel</Link><button className="primary-btn" disabled={busy}>{busy ? <><span className="button-spinner" /> Sending…</> : <><Send /> Submit complaint</>}</button></div>
        </form>
      </section>
    </>
  );
}
