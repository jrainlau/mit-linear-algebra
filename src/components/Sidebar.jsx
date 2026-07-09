export default function Sidebar({ chapters, activeChapter, onSelect, open }) {
  return (
    <aside className={`sidebar ${open ? 'visible' : ''}`}>
      <div className="sidebar-header">
        <h2>MIT 线性代数</h2>
        <p>Gilbert Strang · 第六版</p>
      </div>
      <nav>
        <ul className="sidebar-nav">
          {chapters.map((ch) => (
            <li key={ch.id}>
              <button
                className={activeChapter === ch.id ? 'active' : ''}
                onClick={() => onSelect(ch.id)}
              >
                <span className="chapter-icon">{ch.icon}</span>
                {ch.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
