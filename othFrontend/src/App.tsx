import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import "./index.css"
import { PrivateRoute } from "./components/PrivateRoute.tsx"

const History = lazy(() => import("./pages/History/History.tsx"))
const Landing = lazy(() => import("./pages/Landing.tsx"))
const CreateTournament = lazy(() => import("./pages/CreateTournament/CreateTournament.tsx"))
const EditTournament = lazy(() => import("./pages/EditTournament/EditTournament.tsx"))
const Unauthorized = lazy(() => import("./pages/Unauthorized.tsx"))
const NotFound = lazy(() => import("./pages/NotFound.tsx"))
const AddPlayer = lazy(() => import("./pages/AddPlayer/AddPlayer.tsx"))
const Stats = lazy(() => import("./pages/Stats/Stats.tsx"))
const MatchCompare = lazy(() => import("./pages/MatchCompare/MatchCompare.tsx"))
const QualStats = lazy(() => import("./pages/QualStats.tsx"))

function App() {
  return (
    <div>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/history/:id" element={<History />} />
          <Route path="/match-compare" element={<MatchCompare />} />
          <Route path="/qual-stats" element={<QualStats />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
          <Route
            path="/tournament/create"
            element={
              <PrivateRoute>
                <CreateTournament />
              </PrivateRoute>
            }
          />
          <Route
            path="/tournament/edit/:id"
            element={
              <PrivateRoute>
                <EditTournament />
              </PrivateRoute>
            }
          />
          <Route
            path="/player/add"
            element={
              <PrivateRoute>
                <AddPlayer />
              </PrivateRoute>
            }
          />
          <Route
            path="/player/:id/stats"
            element={
              <PrivateRoute>
                <Stats />
              </PrivateRoute>
            }
          />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
