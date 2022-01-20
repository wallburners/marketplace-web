import { GoogleMap, InfoWindow, LoadScript, Marker } from "@react-google-maps/api";
import { Constants } from "app/utils";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArtworkBloc } from "../index";

const containerStyle = {
  width: "100%",
  height: "100%",
};

const mapStyle = [
  {
    featureType: "all",
    stylers: [
      {
        saturation: -100,
      },
    ],
  },
  {
    elementType: "labels.icon",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
];

function MarkerWithInfo({ artist, work, visibleId, setVisibleId, activeWork }) {
  function computeMarkerUrl() {
    if (activeWork && activeWork.id === work.id) {
      return "/marker-selected.svg";
    }
    return "/marker.svg";
  }
  work.id;
  return (
    <>
      <Marker
        icon={{ url: computeMarkerUrl() }}
        onClick={() => setVisibleId(work.id)}
        position={{ lat: work.lat, lng: work.long }}
      />
      {visibleId === work.id && (
        <InfoWindow position={{ lat: work.lat, lng: work.long }}>
          <ArtworkBloc work={work} artist={artist} imgWidth={110} />
        </InfoWindow>
      )}
    </>
  );
}

export default function Map({ works, artist, activeWork }) {
  const [visibleId, setVisibleId] = useState();
  const [map, setMap] = useState(null);

  const onLoad = useCallback(map => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => setMap(null), []);

  function renderMarkers() {
    return works?.works?.map(work => {
      return (
        <MarkerWithInfo
          work={work}
          artist={artist}
          visibleId={visibleId}
          setVisibleId={setVisibleId}
          activeWork={activeWork}
        />
      );
    });
  }

  const center = useMemo(() => {
    let center = {
      lat: 46.7,
      lng: 2,
    };
    if (!activeWork) {
      if (works?.works?.length) {
        center.lat = works.works[0].lat;
        center.lng = works.works[0].long;
      }
    }
    return center;
  }, []);

  useEffect(() => {
    if (activeWork && map) {
      map.panTo({
        lat: activeWork.lat,
        lng: activeWork.long,
      });
      setVisibleId();
    }
  }, [activeWork]);

  return (
    <LoadScript googleMapsApiKey={Constants.GOOGLE_MAP_API_KEY}>
      <GoogleMap
        onClick={() => setVisibleId()}
        options={{
          styles: mapStyle,
          fullscreenControl: false,
          streetViewControl: false,
          mapTypeControl: false,
        }}
        mapContainerStyle={containerStyle}
        center={center}
        zoom={6}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        {renderMarkers()}
        {/* Child components, such as markers, info windows, etc. */}
        <></>
      </GoogleMap>
    </LoadScript>
  );
}
