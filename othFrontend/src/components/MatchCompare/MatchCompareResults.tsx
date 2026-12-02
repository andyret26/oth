/* eslint-disable no-nested-ternary */
import { MapV1 } from "../../helpers/interfaces"
import StandardBtn from "../common/standardBtn/StandardBtn"

interface CompProps {
  onReset: () => void
  maps: MapV1[]
}

export default function MatchCompareResults({ onReset, maps }: CompProps) {
  return (
    <div className="results">
      <StandardBtn onClick={onReset} btnText="New Compare" color="blue" />
      <div className="results__maps">
        {maps.map((map) => (
          <div
            className="results__map"
          >
          <div className="results__map-image"
              style={{
                backgroundImage: `url(${map.imgUrl})`,
              }}
            />
            <h3 className="results__map-title">
              <a
                href={`https://osu.ppy.sh/beatmaps/${map.beatmap_id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {map.title}
              </a>
            </h3>
            <img
              className="results__map-mod"
              src={`/Images/mods/${map.mods}.png`}
              alt=""
            />
            <div className="results__scores">
              <p className="results__score-field results__score1">
                {map.score1.toLocaleString()}
              </p>
              <p
                className={`results__score-field results__diff results__diff--${map.diff < 0 ? "lower" : map.diff > 0 ? "higher" : "equal"}`}
              >
                {map.diff.toLocaleString().replace("-", "")}
              </p>
              <p className="results__score-field results__score2">
                {map.score2.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
