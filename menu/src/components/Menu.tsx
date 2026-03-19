import { NavLink } from "react-router-dom"

export default function Menu() {
  const getClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? "menu__item menu__item-active" : "menu__item"

  return (
    <nav className="menu">
      <NavLink to="/" end className={getClassName}>
        Главная
      </NavLink>
      <NavLink to="/drift" className={getClassName}>
        Дрифт-такси
      </NavLink>
      <NavLink to="/timeattack" className={getClassName}>
        Time Attack
      </NavLink>
      <NavLink to="/forza" className={getClassName}>
        Forza Karting
      </NavLink>
    </nav>
  )
}