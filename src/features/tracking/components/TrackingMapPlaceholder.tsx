import { useEffect, useState, useMemo, useRef } from "react"
import { GoogleMap, useLoadScript, Marker, DirectionsRenderer } from "@react-google-maps/api"
import locationPinIcon from "@/assets/tracking/location/location.png"
import motorbikeIcon from "@/assets/tracking/location/motorbike.png"

type LatLng = [number, number]
type Point = { lat: number; lng: number }

/** Moves the driver's marker smoothly from where it is shown to each new GPS position. */
function useGlidingPosition(target: Point | null, durationMs = 1200): Point | null {
  const [shown, setShown] = useState<Point | null>(target)
  const shownRef = useRef<Point | null>(target)

  useEffect(() => {
    if (!target) return
    const from = shownRef.current ?? target
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) {
      shownRef.current = target
      setShown(target)
      return
    }
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      const next = { lat: from.lat + (target.lat - from.lat) * eased, lng: from.lng + (target.lng - from.lng) * eased }
      shownRef.current = next
      setShown(next)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target?.lat, target?.lng])

  return shown
}

const LIBRARIES: ("places" | "geometry")[] = ["places", "geometry"]

export function TrackingMap({
  pickup,
  dropoff,
  pickupLabel,
  dropoffLabel,
  driverLocation,
}: {
  pickup: LatLng
  dropoff: LatLng
  pickupLabel: string
  dropoffLabel: string
  driverLocation?: LatLng
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries: LIBRARIES,
  })

  const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null)

  const pickupObj = useMemo(() => ({ lat: pickup[0], lng: pickup[1] }), [pickup])
  const dropoffObj = useMemo(() => ({ lat: dropoff[0], lng: dropoff[1] }), [dropoff])
  const driverObj = useMemo(() => (driverLocation ? { lat: driverLocation[0], lng: driverLocation[1] } : null), [driverLocation])
  const driverShown = useGlidingPosition(driverObj)

  useEffect(() => {
    if (!isLoaded || !pickupObj || !dropoffObj) return
    const directionsService = new window.google.maps.DirectionsService()
    
    directionsService.route(
      {
        origin: pickupObj,
        destination: dropoffObj,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirectionsResponse(result)
        } else {
          console.error(`Error fetching directions: ${status}`)
        }
      }
    )
  }, [isLoaded, pickupObj, dropoffObj])

  if (loadError) {
    return (
      <div className="h-full w-full bg-slate-100 dark:bg-white/10 flex items-center justify-center p-4 text-center text-slate-500 dark:text-slate-400 font-medium">
        Error loading Google Maps. Please check your API key permissions.
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="h-full w-full bg-slate-100 dark:bg-white/10 flex items-center justify-center font-medium text-slate-500 dark:text-slate-400">
        Loading Google Maps...
      </div>
    )
  }

  return (
    <GoogleMap
      mapContainerClassName="h-full w-full rounded-2xl"
      options={{ disableDefaultUI: true, zoomControl: true }}
      center={driverObj || pickupObj}
      zoom={14}
    >
      {/* Route Line */}
      {directionsResponse && (
        <DirectionsRenderer
          directions={directionsResponse}
          options={{
            suppressMarkers: true,
            polylineOptions: { strokeColor: "#2648A6", strokeWeight: 5, strokeOpacity: 0.85 },
          }}
        />
      )}

      {/* Custom Pickup Location Marker */}
      {pickupObj && (
        <Marker
          position={pickupObj}
          icon={{
            url: locationPinIcon,
            scaledSize: new window.google.maps.Size(42, 42),
            anchor: new window.google.maps.Point(21, 42),
          }}
          title={`Pickup: ${pickupLabel}`}
        />
      )}

      {/* Custom Dropoff Location Marker */}
      {dropoffObj && (
        <Marker
          position={dropoffObj}
          icon={{
            url: locationPinIcon,
            scaledSize: new window.google.maps.Size(42, 42),
            anchor: new window.google.maps.Point(21, 42),
          }}
          title={`Dropoff: ${dropoffLabel}`}
        />
      )}

      {/* Custom Live Motorbike Driver Marker */}
      {driverShown && (
        <Marker
          position={driverShown}
          icon={{
            url: motorbikeIcon,
            scaledSize: new window.google.maps.Size(48, 48),
            anchor: new window.google.maps.Point(24, 24),
          }}
          title="Dereva Yupo Hapa (Driver's Current Location)"
          zIndex={999}
        />
      )}
    </GoogleMap>
  )
}
