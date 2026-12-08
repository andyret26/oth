import { useEffect, useRef } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import { AUTH_SESSION_EXPIRED_EVENT } from "../services/othApiService"

export default function AuthSessionMonitor() {
  const { isAuthenticated, isLoading, logout } = useAuth0()
  const logoutStarted = useRef(false)

  useEffect(() => {
    if (isLoading || !isAuthenticated) {
      logoutStarted.current = false
      return
    }

    const handleSessionExpired = () => {
      if (logoutStarted.current) return

      logoutStarted.current = true
      void logout({
        logoutParams: { returnTo: window.location.origin },
      }).catch((error: unknown) => {
        console.error("Failed to redirect after an expired session.", error)
        void logout({ openUrl: false }).catch((fallbackError: unknown) => {
          logoutStarted.current = false
          console.error(
            "Failed to clear authentication after an expired session.",
            fallbackError
          )
        })
      })
    }

    window.addEventListener(AUTH_SESSION_EXPIRED_EVENT, handleSessionExpired)
    return () =>
      window.removeEventListener(
        AUTH_SESSION_EXPIRED_EVENT,
        handleSessionExpired
      )
  }, [isAuthenticated, isLoading, logout])

  return null
}
