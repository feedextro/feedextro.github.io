import * as React from "react"
import Seo from "../components/seo"
import "../styles/global.css"

const NotFoundPage = () => (
  <div style={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontFamily: "var(--font-sans)",
    padding: "2rem",
  }}>
    <div>
      <h1 style={{
        fontFamily: "var(--font-serif)",
        fontSize: "4rem",
        color: "var(--color-primary)",
        marginBottom: "1rem",
      }}>
        404
      </h1>
      <p style={{ fontSize: "1.2rem", color: "var(--color-text-light)", marginBottom: "2rem" }}>
        Pagina nu a fost gasita.
      </p>
      <a href="/" style={{
        background: "var(--color-primary)",
        color: "white",
        padding: "0.75rem 2rem",
        borderRadius: "4px",
        fontWeight: 600,
      }}>
        Inapoi la pagina principala
      </a>
    </div>
  </div>
)

export default NotFoundPage

export const Head = () => <Seo title="404 - Pagina nu exista" />
