import { API_URL } from './config';

export async function fetchAirports() {
  const response = await fetch(`${API_URL}/airports`);
  if (!response.ok) throw new Error('Failed to fetch airports');
  return response.json();
}

export async function fetchArrivalFlights(airportId) {
  const response = await fetch(`${API_URL}/airports/${airportId}/arrival-flights`);
  if (!response.ok) throw new Error('Failed to fetch arrival flights');
  return response.json();
}

export async function fetchDepartureFlights(airportId) {
  const response = await fetch(`${API_URL}/airports/${airportId}/departure-flights`);
  if (!response.ok) throw new Error('Failed to fetch departure flights');
  return response.json();
}
