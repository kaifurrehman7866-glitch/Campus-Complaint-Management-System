import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';

export default function Profile() {
  const { user } = useAuth();
  return (
    <>
      <PageHeader eyebrow="ACCOUNT SETTINGS" title="Your profile" subtitle="Review the account currently signed in to the campus portal." />
      <section className="profile-card panel">
        <div className="profile-avatar">{user.fullName.charAt(0).toUpperCase()}</div>
        <div><span className="section-kicker">PORTAL ACCOUNT</span><h2>{user.fullName}</h2><p>{user.email}</p><span className="role-pill">{user.role}</span></div>
      </section>
    </>
  );
}
