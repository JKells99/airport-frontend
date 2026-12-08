export default function FlightRow({ flight, type }) {
  const isArrival = type === 'arrivals';

  const airport = isArrival ? flight.departureAirport : flight.arrivalAirport;
  const time = isArrival ? flight.arrivalTime : flight.departureTime;
  const gate = isArrival ? flight.arrivalGate : flight.departureGate;

  const formatted = new Date(time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const statusClass = flight.status?.toLowerCase().replace(/\s+/g, '-') || '';

  return (
    <div className="flight-row">
      <span className="col col-flight">{flight.flightNumber}</span>
      <span className="col col-airport">
        {airport?.name || 'N/A'}
        {airport?.code ? ` (${airport.code})` : ''}
      </span>
      <span className="col col-time">{formatted}</span>
      <span className="col col-gate">
        {gate?.gateNumber || gate?.name || 'N/A'}
      </span>
      <span className="col col-aircraft">
        {flight.aircraft?.model || flight.aircraft?.name || 'N/A'}
      </span>
      <span className={`col col-status status-${statusClass}`}>
        {flight.status || 'Unknown'}
      </span>
    </div>
  );
}
