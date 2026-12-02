import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="error-page">
      <h1 className="error-page__code">404</h1>
      <h3 className="error-page__title">Not Found</h3>
      <Link to="/">Home</Link>
    </div>
  )
}
