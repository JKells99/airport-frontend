import { useState, useEffect } from 'react';
import { api } from '../../services/AdminAPICalls';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function loadUsers() {
    setLoading(true);
    api.users.getAll()
      .then(data => { setUsers(data); setError(null); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadUsers(); }, []);

  async function handleToggleRole(user) {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      await api.users.updateRole(user.id, newRole);
      loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="user-management">
      <h3>User Management</h3>
      <div className="entity-table">
        <div className="entity-table-header" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <span className="col">ID</span>
          <span className="col">Email</span>
          <span className="col">Role</span>
          <span className="col">Actions</span>
        </div>
        {users.map(u => (
          <div key={u.id} className="entity-table-row" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <span className="col" data-label="ID">{u.id}</span>
            <span className="col" data-label="Email">{u.email}</span>
            <span className="col" data-label="Role">
              <span className={`role-badge ${u.role}`}>{u.role}</span>
            </span>
            <span className="col actions" data-label="Actions">
              <button
                className={u.role === 'admin' ? 'btn-delete' : 'btn-edit'}
                onClick={() => handleToggleRole(u)}
              >
                {u.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
