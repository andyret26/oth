import { Link } from "react-router-dom"

export default function Unauthorized() {
  return (
    <div className="error-page">
      <h1 className="error-page__code">401</h1>
      <h3 className="error-page__title">Unauthorized</h3>
      <Link to="/">Home</Link>
    </div>
  )
}
