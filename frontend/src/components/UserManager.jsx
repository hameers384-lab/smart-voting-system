import React, { useEffect, useState } from 'react';
import { getAllUsers, deleteUser } from '../services/userService';

const UserManager = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch {
      alert('Access Denied: Admin privileges required.');
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Permanently delete this user?')) {
      try {
        await deleteUser(id);
        alert('User removed');
        fetchUsers();
      } catch {
        alert('Failed to delete user');
      }
    }
  };

  return (
    <section className="admin-section">
      <div className="section-heading">
        <p className="eyebrow">Admin control</p>
        <h2>User Administration</h2>
      </div>

      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id}>
            <div className="user-summary">
              <div className="mini-avatar">{u.name?.charAt(0).toUpperCase() || 'U'}</div>
              <div>
                <strong>{u.name}</strong>
                <small>{u.email}</small>
                <span className="phone-text">Mobile: {u.mobile}</span>
              </div>
            </div>
            <div className="user-actions">
              <span className={`badge ${u.role.toLowerCase()}`}>{u.role}</span>
              <button onClick={() => handleDelete(u.id)} className="btn-danger">Delete User</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default UserManager;
