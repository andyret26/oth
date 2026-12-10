import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { PlayerStats } from "../../helpers/interfaces"
import { GetPlayerStatsAsync } from "../../services/othApiService"
import SelectBox from "../../components/common/SelectBox/SelectBox"
import "./Stats.scss"


export default function Stats() {
  const { id } = useParams()
  const [stats, setStats] = useState<PlayerStats>()
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let isCurrent = true
    setIsLoading(true)
    setHasError(false)

    GetPlayerStatsAsync(Number(id || 0))
      .then((playerStats) => {
        if (isCurrent) setStats(playerStats)
      })
      .catch(() => {
        if (isCurrent) setHasError(true)
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false)
      })

    return () => {
      isCurrent = false
    }
  }, [id])

  const firstRate = stats?.firstRate ?? 0
  const top3Rate = stats?.top3Rate ?? 0

  return (
    <main className="stats-page">
      <header className="stats-page__header">
        <h1 className="stats-page__title">Stats</h1>
        <div className="stats-page__range">
          <img src="/Images/stats-icons/calendar.svg" alt="" />
          <SelectBox
            id="stats-time-period"
            ariaLabel="Stats time period"
            options={[{ label: "All time", value: "all-time" }]}
            onChange={() => undefined}
          />
        </div>
      </header>

      {isLoading ? (
        <div className="stats-page__message" role="status">
          Loading stats…
        </div>
      ) : hasError || !stats ? (
        <div className="stats-page__message" role="alert">
          Stats couldn’t be loaded. Please try again later.
        </div>
      ) : (
        <div className="stats-page__content">
          <section className="stats-page__featured" aria-label="Overview">
            <article className="stat-card stat-card--featured">
              <div className="stat-card__copy">
                <h2>Total Tournaments</h2>
                <p className="stat-card__value">{stats.totalTournaments}</p>
              </div>
              <img
                src="/Images/stats-icons/trophy.svg"
                className="stat-card__watermark"
                alt=""
              />
            </article>

            <article className="stat-card stat-card--featured">
              <div className="stat-card__copy stat-card__copy--rate">
                <h2>Win Rate</h2>
                <p className="stat-card__value">{firstRate}%</p>
              </div>
              <img
                src="/Images/stats-icons/1st-place-medal.svg"
                className="stat-card__watermark"
                alt=""
              />
            </article>
          </section>

          <div className="stats-page__divider" />

          <section
            className="stats-page__details"
            aria-label="Tournament details"
          >
            <article className="stat-card stat-card--top-three">
              <div className="stat-card__copy">
                <h2>Top 3 Rate</h2>
                <p className="stat-card__value">{top3Rate}%</p>
              </div>
              <img
                src="/Images/stats-icons/ranking.svg"
                className="stat-card__icon"
                alt=""
              />
            </article>

            <article
              className="stat-card stat-card--podium"
              aria-label="Podium finishes"
            >
              <div className="podium">
                <div className="podium__place podium__place--second">
                  <span className="podium__label">2nd</span>
                  <span className="podium__block">{stats.secondPlaces}</span>
                </div>
                <div className="podium__place podium__place--first">
                  <span className="podium__label">1st</span>
                  <span className="podium__block">{stats.firstPlaces}</span>
                </div>
                <div className="podium__place podium__place--third">
                  <span className="podium__label">3rd</span>
                  <span className="podium__block">{stats.thirdPlaces}</span>
                </div>
              </div>
            </article>

            <article className="stat-card stat-card--average">
              <div className="stat-card__copy">
                <h2>Average Placement</h2>
                <p className="stat-card__value">{stats.avgPlacement}</p>
              </div>
              <img
                src="/Images/stats-icons/bars.svg"
                className="stat-card__icon"
                alt=""
              />
            </article>

            <article className="stat-card stat-card--players">
              <div className="stat-card__copy">
                <h2>Unique Teammates</h2>
                <p className="stat-card__value">{stats.uniqueTeamMatesCount}</p>
              </div>
              <img
                src="/Images/stats-icons/team.svg"
                className="stat-card__icon"
                alt=""
              />
            </article>

            <article className="stat-card stat-card--countries">
              <div className="stat-card__copy">
                <h2>Unique Countries</h2>
                <p className="stat-card__value">{stats.uniqueFlagCount}</p>
              </div>
              <img
                src="/Images/stats-icons/globe.svg"
                className="stat-card__icon"
                alt=""
              />
            </article>
          </section>
        </div>
      )}
    </main>
  )
}
