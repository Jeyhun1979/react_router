import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <article className="article">
      <h1 className="article__title">404 — Страница не найдена</h1>
      <p className="article__paragraph">
        К сожалению, такой страницы не существует. Вернуться{" "}
        <Link to="/" className="menu__item">
          на главную
        </Link>
        .
      </p>
    </article>
  )
}