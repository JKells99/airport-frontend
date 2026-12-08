import { useState, useEffect } from 'react';
import { api } from '../../services/AdminAPICalls';

export default function EntityForm({ fields, initial, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState(() => {
    const data = {};
    fields.forEach(f => {
      let val = initial?.[f.name] ?? '';
      if (f.type === 'datetime-local' && val) {
        val = new Date(val).toISOString().slice(0, 16);
      }
      data[f.name] = val;
    });
    return data;
  });
  const [options, setOptions] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sources = [...new Set(fields.filter(f => f.type === 'select').map(f => f.source))];
    sources.forEach(source => {
      api[source].getAll().then(data => {
        setOptions(prev => ({ ...prev, [source]: data }));
      });
    });
  }, [fields]);

  function handleChange(name, value, type) {
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: (type === 'number' || type === 'select') ? (value === '' ? '' : Number(value)) : value,
      };
      fields.forEach(f => {
        if (f.filterBy && f.filterBy.field === name) {
          updated[f.name] = '';
        }
      });
      return updated;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="entity-form" onSubmit={handleSubmit}>
      {error && <div className="auth-error">{error}</div>}
      {fields.map(f => (
        <div key={f.name} className="form-group">
          <label htmlFor={f.name}>{f.label}</label>
          {f.type === 'select' ? (
            <select
              id={f.name}
              className="form-select"
              value={formData[f.name]}
              onChange={e => handleChange(f.name, e.target.value, 'select')}
              required
            >
              <option value="">Select {f.label}</option>
              {(options[f.source] || [])
                .filter(item => {
                  if (!f.filterBy) return true;
                  const selectedVal = formData[f.filterBy.field];
                  if (!selectedVal) return false;
                  const val = f.filterBy.key.split('.').reduce((o, k) => o?.[k], item);
                  return val === Number(selectedVal);
                })
                .map(item => (
                <option key={item.id} value={item.id}>
                  {f.displayKey(item)}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={f.name}
              type={f.type}
              value={formData[f.name]}
              onChange={e => handleChange(f.name, e.target.value, f.type)}
              required
            />
          )}
        </div>
      ))}
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
