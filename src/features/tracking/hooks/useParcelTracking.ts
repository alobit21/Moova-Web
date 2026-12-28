import { useCallback, useEffect, useRef, useState } from "react"
import { apiHttpBaseUrl, apiWsBaseUrl } from "@/lib/api-base"
import {
  applyRider,
  applyRiderLocation,
  applyStatus,
  emptyParcel,
  isParcelPayload,
  type Parcel,
} from "../lib/parcel"

/** Without an answer from the lookup or the socket by then, the number is taken to be wrong. */
const SEARCH_TIMEOUT_MS = 8000

const TIMED_OUT = "Search timed out. Please verify your tracking number and try again."
const FAILED = "Failed to fetch live tracking data. Please verify your tracking number or try again."

/**
 * Live tracking of one parcel: a REST lookup for the first view, then the tracking socket for the
 * rider's position and every status change. Tracking another number replaces the first.
 */
export function useParcelTracking() {
  const [parcel, setParcel] = useState<Parcel | null>(null)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const socketRef = useRef<WebSocket | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  /** The number being tracked, so late answers for an earlier number are ignored */
  const numberRef = useRef<string | null>(null)

  const stop = useCallback(() => {
    socketRef.current?.close()
    socketRef.current = null
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = null
  }, [])

  useEffect(() => stop, [stop])

  const track = useCallback(
    (number: string) => {
      stop()
      numberRef.current = number
      setParcel(null)
      setSearching(true)
      setError(null)

      const isCurrent = () => numberRef.current === number
      const found = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        setSearching(false)
        setError(null)
      }
      /** Applies an update to the parcel, starting it if this is the first answer */
      const update = (change: (current: Parcel) => Parcel) =>
        setParcel((current) => change(current ?? emptyParcel(number)))
      /** Updates that only make sense once the parcel is known */
      const updateKnown = (change: (current: Parcel) => Parcel) =>
        setParcel((current) => (current ? change(current) : current))
      /** Fails the search, unless an answer already came */
      const fail = (message: string) => {
        setSearching(false)
        setParcel((current) => {
          if (!current) setError(message)
          return current
        })
      }

      timeoutRef.current = setTimeout(() => isCurrent() && fail(TIMED_OUT), SEARCH_TIMEOUT_MS)

      fetch(`${apiHttpBaseUrl()}/api/v1/orders/track/${encodeURIComponent(number)}/`)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => {
          if (!isCurrent() || !isParcelPayload(data)) return
          found()
          update((current) => applyStatus(current, data))
        })
        .catch(() => {
          // The socket may still answer; the timeout reports a number that never does
        })

      const socket = new WebSocket(`${apiWsBaseUrl()}/ws/track/${encodeURIComponent(number)}/`)
      socketRef.current = socket

      socket.onopen = () => socket.send(JSON.stringify({ type: "get_status" }))

      socket.onmessage = (event) => {
        if (!isCurrent()) return
        let message
        try {
          message = JSON.parse(event.data)
        } catch {
          return
        }
        const data = message.data

        switch (message.type) {
          case "initial_status":
          case "status_update":
            found()
            update((current) => applyStatus(current, data))
            break
          case "order_update":
            found()
            if (data?.update_type === "driver_location") {
              updateKnown((current) => applyRiderLocation(current, data.latitude, data.longitude))
            } else {
              update((current) => applyStatus(current, data))
            }
            break
          case "driver_assignment":
            updateKnown((current) => applyRider(current, data))
            break
          case "location_update":
            updateKnown((current) => applyRiderLocation(current, data?.latitude, data?.longitude))
            break
        }
      }

      // A lookup that answers late still clears this; a socket that closes quietly is left to the timeout
      socket.onerror = () => isCurrent() && fail(FAILED)
    },
    [stop]
  )

  return { parcel, searching, error, track }
}
