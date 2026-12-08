import { useState, useEffect } from 'react';
import { api } from '../../services/AdminAPICalls';

export default function AddPassengerToFlight() {
  const [flights, setFlights] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState('');
  const [selectedPassenger, setSelectedPassenger] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([api.flights.getAll(), api.passengers.getAll()])
      .then(([f, p]) => { setFlights(f); setPassengers(p); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await api.flights.addPassenger(selectedFlight, selectedPassenger);
      const pName = passengers.find(p => p.id === Number(selectedPassenger));
      const fNum = flights.find(f => f.id === Number(selectedFlight));
      setMessage(`Added ${pName?.firstName} ${pName?.lastName} to flight ${fNum?.flightNumber}`);
      setSelectedPassenger('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="add-passenger-flight">
      <h3>Add Passenger to Flight</h3>
      {message && <div className="success-msg">{message}</div>}
      {error && <div className="auth-error">{error}</div>}
      <form className="entity-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="flight-select">Flight</label>
          <select
            id="flight-select"
            className="form-select"
            value={selectedFlight}
            onChange={e => setSelectedFlight(e.target.value)}
            required
          >
            <option value="">Select a flight</option>
            {flights.map(f => (
              <option key={f.id} value={f.id}>{f.flightNumber} — {f.status}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="passenger-select">Passenger</label>
          <select
            id="passenger-select"
            className="form-select"
            value={selectedPassenger}
            onChange={e => setSelectedPassenger(e.target.value)}
            required
          >
            <option value="">Select a passenger</option>
            {passengers.map(p => (
              <option key={p.id} value={p.id}>{p.firstName} {p.lastName} — {p.email}</option>
            ))}
          </select>
        </div>
        <button type="submit">Add Passenger</button>
      </form>
    </div>
  );
}
