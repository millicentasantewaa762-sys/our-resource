import { useState } from 'react'
import { ArrowRight, CircleAlert, MapPin, SlidersHorizontal } from 'lucide-react'
import { CircleMarker, MapContainer, Popup, TileLayer, ZoomControl } from 'react-leaflet'
import { Link } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'

export default function EnvironmentalMap({ center, reports, sites, MapGraphic, showFilters, onShowFilters }) {
  const [tilesUnavailable, setTilesUnavailable] = useState(false)

  return <div className="leaflet-wrap">
    {!showFilters && <button className="map-reopen button button-white" onClick={onShowFilters}><SlidersHorizontal size={15} /> Filters</button>}
    {tilesUnavailable && <div className="map-fallback-art" aria-hidden="true"><MapGraphic reports={reports} /></div>}
    <MapContainer center={center} zoom={6.2} minZoom={5} maxZoom={15} scrollWheelZoom zoomControl={false} className={`leaflet-map ${tilesUnavailable ? 'leaflet-tiles-unavailable' : ''}`}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" eventHandlers={{ tileerror: () => setTilesUnavailable(true), load: () => setTilesUnavailable(false) }} />
      <ZoomControl position="bottomright" />
      {reports.map((report) => <CircleMarker key={report.id} center={[report.lat, report.lng]} radius={8} pathOptions={{ color: '#fff', weight: 2, fillColor: '#36866a', fillOpacity: 0.94 }}>
        <Popup><div className="map-popup"><span className="ref-number">{report.id}</span><strong>{report.title}</strong><small><MapPin size={12} /> {report.community}, {report.region}</small><span className={`status-badge status-${report.status.toLowerCase().replaceAll(' ', '-')}`}><span />{report.status}</span><Link to={`/reports/${report.id}`}>View report <ArrowRight size={13} /></Link></div></Popup>
      </CircleMarker>)}
      {sites.map((site) => <CircleMarker key={site.id} center={[site.lat, site.lng]} radius={6} pathOptions={{ color: '#fff', weight: 2, fillColor: '#d6a64f', fillOpacity: 1 }}>
        <Popup><div className="map-popup"><span className="ref-number">{site.id} · SIMULATED</span><strong>{site.name}</strong><small><MapPin size={12} /> {site.community}, {site.region}</small><small>{site.sensor} · {site.status}</small><Link to="/insights">Explore demo readings <ArrowRight size={13} /></Link></div></Popup>
      </CircleMarker>)}
    </MapContainer>
    {tilesUnavailable && <div className="tile-warning" role="status"><CircleAlert size={14} /> Map tiles unavailable. Showing an illustrative Ghana map with approximate report markers.</div>}
    <div className="map-footnote"><CircleAlert size={14} /> Pins show approximate demonstration locations. Reports are not proof of wrongdoing.</div>
  </div>
}
