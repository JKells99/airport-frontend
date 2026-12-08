import { useState } from 'react';
import EntityPanel from '../components/admin/EntityPanel';

const ENTITIES = [
  {
    key: 'flights',
    label: 'Flights',
    fields: [
      { name: 'flightNumber', label: 'Flight Number', type: 'text' },
      { name: 'departureTime', label: 'Departure Time', type: 'datetime-local' },
      { name: 'arrivalTime', label: 'Arrival Time', type: 'datetime-local' },
      { name: 'departureAirportId', label: 'Departure Airport', type: 'select', source: 'airports', displayKey: item => `${item.code} — ${item.name}` },
      { name: 'arrivalAirportId', label: 'Arrival Airport', type: 'select', source: 'airports', displayKey: item => `${item.code} — ${item.name}` },
      { name: 'aircraftId', label: 'Aircraft', type: 'select', source: 'aircrafts', displayKey: item => `${item.manufacturer} ${item.model}` },
      { name: 'departureGateId', label: 'Departure Gate', type: 'select', source: 'gates', displayKey: item => item.name },
      { name: 'arrivalGateId', label: 'Arrival Gate', type: 'select', source: 'gates', displayKey: item => item.name },
    ],
    columns: ['id', 'flightNumber', 'status'],
    canEdit: false,
    canDelete: false,
    canChangeStatus: true,
    statuses: ['Scheduled', 'Boarding', 'Departed', 'In Flight', 'Landed', 'Arrived', 'Delayed', 'Cancelled'],
  },
  {
    key: 'airports',
    label: 'Airports',
    fields: [
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'code', label: 'Code (3 letters)', type: 'text' },
      { name: 'country', label: 'Country', type: 'text' },
      { name: 'cityId', label: 'City', type: 'select', source: 'cities', displayKey: item => `${item.name}, ${item.provinceOrState}` },
    ],
    columns: ['id', 'name', 'code', 'country'],
    canEdit: true,
    canDelete: true,
  },
  {
    key: 'cities',
    label: 'Cities',
    fields: [
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'provinceOrState', label: 'Province/State', type: 'text' },
      { name: 'country', label: 'Country', type: 'text' },
      { name: 'population', label: 'Population', type: 'number' },
    ],
    columns: ['id', 'name', 'provinceOrState', 'country', 'population'],
    canEdit: true,
    canDelete: true,
  },
  {
    key: 'gates',
    label: 'Gates',
    fields: [
      { name: 'name', label: 'Gate Name', type: 'text' },
    ],
    columns: ['id', 'name'],
    canEdit: true,
    canDelete: true,
  },
  {
    key: 'aircrafts',
    label: 'Aircraft',
    fields: [
      { name: 'model', label: 'Model', type: 'text' },
      { name: 'manufacturer', label: 'Manufacturer', type: 'text' },
      { name: 'capacity', label: 'Capacity', type: 'number' },
      { name: 'range', label: 'Range (km)', type: 'number' },
    ],
    columns: ['id', 'model', 'manufacturer', 'capacity', 'range'],
    canEdit: false,
    canDelete: false,
  },
  {
    key: 'passengers',
    label: 'Passengers',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text' },
      { name: 'lastName', label: 'Last Name', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phoneNumber', label: 'Phone Number', type: 'text' },
      { name: 'cityId', label: 'City', type: 'select', source: 'cities', displayKey: item => `${item.name}, ${item.provinceOrState}` },
    ],
    columns: ['id', 'firstName', 'lastName', 'email', 'phoneNumber'],
    canEdit: true,
    canDelete: true,
  },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('flights');
  const entity = ENTITIES.find(e => e.key === activeTab);

  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin Dashboard</h1>
      <div className="admin-tabs">
        {ENTITIES.map(e => (
          <button
            key={e.key}
            className={`admin-tab ${activeTab === e.key ? 'active' : ''}`}
            onClick={() => setActiveTab(e.key)}
          >
            {e.label}
          </button>
        ))}
      </div>
      <EntityPanel entity={entity} />
    </div>
  );
}
