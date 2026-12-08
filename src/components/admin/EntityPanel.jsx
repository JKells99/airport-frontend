import { useState, useEffect } from 'react';
import { api } from '../../services/AdminAPICalls';
import EntityForm from './EntityForm';

export default function EntityPanel({ entity, onViewFlight }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [statusEditing, setStatusEditing] = useState(null);
  const [statusValue, setStatusValue] = useState('');

  function loadItems() {
    setLoading(true);
    api[entity.key].getAll()
      .then(data => { setItems(data); setError(null); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    setEditing(null);
    setShowForm(false);
    setStatusEditing(null);
    loadItems();
  }, [entity.key]);

  async function handleCreate(formData) {
    await api[entity.key].create(formData);
    setShowForm(false);
    loadItems();
  }

  async function handleUpdate(formData) {
    await api[entity.key].update(editing.id, formData);
    setEditing(null);
    loadItems();
  }

  async function handleDelete(id) {
    await api[entity.key].delete(id);
    loadItems();
  }

  function startEdit(item) {
    setEditing(item);
    setShowForm(false);
  }

  function startStatusChange(item) {
    setStatusEditing(item.id);
    setStatusValue(item.status || '');
  }

  async function handleStatusSave(id) {
    await api[entity.key].update(id, { status: statusValue });
    setStatusEditing(null);
    loadItems();
  }

  const hasActions = entity.canEdit || entity.canDelete || entity.canChangeStatus;

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="entity-panel">
      {editing ? (
        <div className="panel-form-section">
          <div className="panel-form-header">
            <h3>Edit {entity.label.replace(/s$/, '')}</h3>
            <button className="btn-cancel" onClick={() => setEditing(null)}>Cancel</button>
          </div>
          <EntityForm fields={entity.fields} initial={editing} onSubmit={handleUpdate} submitLabel="Save Changes" />
        </div>
      ) : showForm ? (
        <div className="panel-form-section">
          <div className="panel-form-header">
            <h3>Add {entity.label.replace(/s$/, '')}</h3>
            <button className="btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
          <EntityForm fields={entity.fields} onSubmit={handleCreate} submitLabel="Create" />
        </div>
      ) : (
        <button className="btn-add" onClick={() => setShowForm(true)}>
          + Add {entity.label.replace(/s$/, '')}
        </button>
      )}

      <div className="entity-table">
        <div className="entity-table-header" style={{ gridTemplateColumns: `repeat(${entity.columns.length + (hasActions ? 1 : 0)}, 1fr)` }}>
          {entity.columns.map(col => {
            const colKey = typeof col === 'object' ? col.key : col;
            const colLabel = typeof col === 'object' ? col.label : col;
            return <span key={colKey} className="col">{colLabel}</span>;
          })}
          {hasActions && <span className="col">Actions</span>}
        </div>
        {items.length === 0 && <div className="empty">No items found</div>}
        {items.map(item => (
          <div
            key={item.id}
            className="entity-table-row"
            style={{ gridTemplateColumns: `repeat(${entity.columns.length + (hasActions ? 1 : 0)}, 1fr)` }}
          >
            {entity.columns.map(col => {
              const colKey = typeof col === 'object' ? col.key : col;
              const colLabel = typeof col === 'object' ? col.label : col;
              const colRender = typeof col === 'object' ? col.render : null;
              return (
              <span key={colKey} className="col" data-label={colLabel}>
                {colKey === 'status' && statusEditing === item.id ? (
                  <span className="status-edit-inline">
                    <select
                      className="status-select"
                      value={statusValue}
                      onChange={e => setStatusValue(e.target.value)}
                    >
                      {entity.statuses.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button className="btn-status-save" onClick={() => handleStatusSave(item.id)}>Save</button>
                    <button className="btn-cancel-sm" onClick={() => setStatusEditing(null)}>X</button>
                  </span>
                ) : (
                  colRender ? colRender(item) : typeof item[colKey] === 'object' ? JSON.stringify(item[colKey]) : String(item[colKey] ?? '')
                )}
              </span>
              );
            })}
            {hasActions && (
              <span className="col actions" data-label="Actions">
                {entity.canChangeStatus && statusEditing !== item.id && (
                  <button className="btn-status" onClick={() => startStatusChange(item)}>Change Status</button>
                )}
                {entity.key === 'flights' && onViewFlight && (
                  <button className="btn-edit" onClick={() => onViewFlight(item.id)}>View</button>
                )}
                {entity.canEdit && <button className="btn-edit" onClick={() => startEdit(item)}>Edit</button>}
                {entity.canDelete && <button className="btn-delete" onClick={() => handleDelete(item.id)}>Delete</button>}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
