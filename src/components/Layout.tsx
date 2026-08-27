import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: '首页' },
  { to: '/explore', label: '发现' },
  { to: '/trips', label: '行程' },
  { to: '/favorites', label: '收藏' },
]

export function Layout() {
  return (
    <div className="shell">
      <header className="nav">
        <NavLink to="/" className="brand">
          <strong>途见</strong>
          <span>看见下一趟路</span>
        </NavLink>
        <nav className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
      <footer className="footer">途见 · 本地行程本，数据保存在这台浏览器里。</footer>
    </div>
  )
}
