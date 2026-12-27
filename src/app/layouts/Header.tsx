import { Link } from "react-router";

export function Header() {
  return (
    <header className="site-header">
      <div className="header">
        <h1>Product catalog</h1>
        <p>Товари нашого магазину</p>
      </div>
      <nav className="navigation" aria-label="Основна навігація">
        {/* <Link to="/catalog">Каталог</Link> */}
        {/* <Link to="/profile">Профіль</Link> */}
        <Link to="/login">Вхід</Link>
        <Link to="/register">Реєстрація</Link>
      </nav>
    </header>
  );
}