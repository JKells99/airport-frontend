import { useState, useEffect } from 'react';
import { fetchArrivalFlights, fetchDepartureFlights } from '../services/FlightAPICalls';
import FlightRow from './FlightRow';

export default function FlightBoard({ type, airportId }) {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isArrival = type === 'arrivals';

  useEffect(() => {
    setLoading(true);
    const fetcher = isArrival ? fetchArrivalFlights : fetchDepartureFlights;
    fetcher(airportId)
      .then(data => {
        setFlights(data);
        setError(null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [airportId, type]);

  if (loading) return <div className="loading">Loading flights...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (flights.length === 0) return <div className="empty">No {type} found for this airport</div>;

  return (
    <div className="flight-board">
      <div className="board-header">
        <span className="col col-flight">Flight</span>
        <span className="col col-airport">{isArrival ? 'From' : 'To'}</span>
        <span className="col col-time">{isArrival ? 'Arrival' : 'Departure'}</span>
        <span className="col col-gate">Gate</span>
        <span className="col col-aircraft">Aircraft</span>
        <span className="col col-status">Status</span>
      </div>
      {flights.map(flight => (
        <FlightRow key={flight.id} flight={flight} type={type} />
      ))}
    </div>
  );
}
