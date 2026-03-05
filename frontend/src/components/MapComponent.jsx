import React, { useState } from 'react';
//import Map, { Marker, Popup } from 'react-map-gl';
import Map, { Marker, Popup } from 'react-map-gl'; // ✅ Do this
//import 'mapbox-gl/dist/mapbox-gl.css'; // ✅ Crucial CSS import
import styles from './MapComponent.module.css';

const MapComponent = ({ coordinates, location }) => {
  const [viewState, setViewState] = useState({
    longitude: coordinates[0],
    latitude: coordinates[1],
    zoom: 9,
  });
  const [showPopup, setShowPopup] = useState(true);

  return (
    <div className={styles.mapContainer}>
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        mapboxAccessToken={import.meta.env.VITE_MAP_TOKEN}
      >
        <Marker longitude={coordinates[0]} latitude={coordinates[1]} color="red" />
        {showPopup && (
          <Popup
            longitude={coordinates[0]}
            latitude={coordinates[1]}
            anchor="bottom"
            onClose={() => setShowPopup(false)}
            closeOnClick={false}
          >
            {location}
          </Popup>
        )}
      </Map>
    </div>
  );
};

export default MapComponent;
