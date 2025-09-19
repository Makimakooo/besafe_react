import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = "pk.eyJ1IjoibWFraW1ha29vbyIsImEiOiJjbWVkNXFnZHcwNml2MmxwZjdzOXR5YnFhIn0.qlVlen_tyYgJshSRbdwdgg";

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    const initializeMap = () => {
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: "mapbox://styles/mapbox/dark-v11",
        center: [30.5234, 50.4501], // Киев
        zoom: 15,
        pitch: 45,   // угол наклона камеры
        bearing: -17 // поворот камеры
      });

      map.current.on("load", () => {
        map.current?.resize();

        // Добавляем 3D здания
        const layers = map.current!.getStyle().layers!;
        const labelLayerId = layers.find(
          (layer) => layer.type === "symbol" && layer.layout?.["text-field"]
        )?.id;

        map.current!.addLayer(
          {
            id: "3d-buildings",
            source: "composite",
            "source-layer": "building",
            filter: ["==", "extrude", "true"],
            type: "fill-extrusion",
            minzoom: 15,
            paint: {
              "fill-extrusion-color": "#aaa",
              "fill-extrusion-height": ["get", "height"],
              "fill-extrusion-base": ["get", "min_height"],
              "fill-extrusion-opacity": 0.6,
            },
          },
          labelLayerId
        );
      });

      // Маркер
      new mapboxgl.Marker()
        .setLngLat([30.5234, 50.4501])
        .setPopup(new mapboxgl.Popup().setText("BESAFE - Київ"))
        .addTo(map.current);
    };

    requestAnimationFrame(() => initializeMap());
  }, []);

  return (
    <div
      ref={mapContainer}
      className="w-full max-w-5xl h-[500px] mx-auto rounded-2xl shadow-lg"
    />
  );
}