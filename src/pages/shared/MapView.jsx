// src/pages/shared/MapView.jsx
import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { addDoc, collection, serverTimestamp, getDocs, query, orderBy } from "firebase/firestore";
import { db, auth } from "../../firebase";

/* Fix default icon URLs for Vite/Leaflet */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-shadow.png',
});

function ClickToAdd({ onAdd }) {
  useMapEvents({
    click(e) { onAdd(e.latlng); }
  });
  return null;
}

export default function MapView({ center = [20.5937, 78.9629], zoom = 4 }) {
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(false);

  // load markers once (for demo use)
  React.useEffect(() => {
    const load = async () => {
      if (!auth.currentUser) return;
      setLoading(true);
      try {
        const q = query(collection(db, "users", auth.currentUser.uid, "markers"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        setMarkers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const onAdd = async (latlng) => {
    if (!auth.currentUser) {
      alert("Sign in to add markers");
      return;
    }
    const title = prompt("Title for this marker (Cancel to abort):");
    if (!title) return;
    try {
      await addDoc(collection(db, "users", auth.currentUser.uid, "markers"), {
        title,
        lat: latlng.lat,
        lng: latlng.lng,
        createdAt: serverTimestamp()
      });
      // optimistic update
      setMarkers(prev => [{ id: Date.now().toString(), title, lat: latlng.lat, lng: latlng.lng }, ...prev]);
    } catch (e) {
      console.error("failed add marker", e);
    }
  };

  const addMarkerAtCenter = async () => {
  const map = mapRef.current; // if you keep a ref from MapContainer's whenCreated
  if (!map || !auth.currentUser) { alert("Sign in to add markers"); return; }
    const center = map.getCenter();
    // prompt title, then add to Firestore
  };


  return (
    <div className="map-wrapper card">
      {!loading && (
        <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }}>
          <button className="btn" onClick={addMarkerAtCenter} aria-label="Add marker at center">
            Add marker at center
          </button>

          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
          <ClickToAdd onAdd={onAdd} />
          {markers.map(m => (
            <Marker key={m.id} position={[m.lat, m.lng]}>
              <Popup>
                <div tabIndex="0">
                <strong>{m.title}</strong>
                <p className="muted">{m.note}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
      {loading && <div className="muted" style={{ padding: 24 }}>Loading map data…</div>}
    </div>
  );
}
