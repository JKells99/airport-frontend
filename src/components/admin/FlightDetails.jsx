import { useState, useEffect } from 'react';
import { api } from '../../services/AdminAPICalls';

export default function FlightDetails({ flightId, onBack }) {
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function loadFlight() {
    setLoading(true);
    api.flights.getOne(flightId)
      .then(data => { setFlight(data); setError(null); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadFlight();
  }, [flightId]);

  async function handleRemovePassenger(passengerId) {
    await api.flights.removePassenger(flightId, passengerId);
    loadFlight();
  }

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!flight) return <div className="error">Flight not found</div>;

  return (
    <div className="flight-details">
      <button className="btn-cancel" onClick={onBack}>← Back to Flights</button>
      <h3>Flight {flight.flightNumber}</h3>

      <div className="flight-info-grid">
        <div className="info-card">
          <span className="info-label">Status</span>
          <span className="info-value">{flight.status}</span>
        </div>
        <div className="info-card">
          <span className="info-label">Departure</span>
          <span className="info-value">
            {flight.departureAirport?.code} — Gate {flight.departureGate?.name}
          </span>
          <span className="info-sub">{new Date(flight.departureTime).toLocaleString()}</span>
        </div>
        <div className="info-card">
          <span className="info-label">Arrival</span>
          <span className="info-value">
            {flight.arrivalAirport?.code} — Gate {flight.arrivalGate?.name}
          </span>
          <span className="info-sub">{new Date(flight.arrivalTime).toLocaleString()}</span>
        </div>
        <div className="info-card">
          <span className="info-label">Aircraft</span>
          <span className="info-value">
            {flight.aircraft?.manufacturer} {flight.aircraft?.model}
          </span>
        </div>
      </div>

      <h4>Passengers ({flight.passengers?.length || 0})</h4>
      {flight.passengers?.length > 0 ? (
        <div className="entity-table">
          <div className="entity-table-header" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            <span className="col">ID</span>
            <span className="col">Name</span>
            <span className="col">Email</span>
            <span className="col">Phone</span>
            <span className="col">Actions</span>
          </div>
          {flight.passengers.map(p => (
            <div key={p.id} className="entity-table-row" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
              <span className="col" data-label="ID">{p.id}</span>
              <span className="col" data-label="Name">{p.firstName} {p.lastName}</span>
              <span className="col" data-label="Email">{p.email}</span>
              <span className="col" data-label="Phone">{p.phoneNumber}</span>
              <span className="col actions" data-label="Actions">
                <button className="btn-delete" onClick={() => handleRemovePassenger(p.id)}>Remove</button>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">No passengers on this flight</div>
      )}
    </div>
  );
}
