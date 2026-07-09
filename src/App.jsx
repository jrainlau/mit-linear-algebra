import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar.jsx'
import MarkdownViewer from './components/MarkdownViewer.jsx'

const chapters = [
  { id: '01-vectors', title: '第一章：向量入门', icon: '→' },
  { id: '02-solving-linear-equations', title: '第二章：解线性方程组', icon: '=' },
  { id: '03-vector-spaces', title: '第三章：向量空间与子空间', icon: '⊞' },
  { id: '04-orthogonality', title: '第四章：正交性', icon: '⊥' },
  { id: '05-determinants', title: '第五章：行列式', icon: '△' },
  { id: '06-eigenvalues', title: '第六章：特征值与特征向量', icon: 'λ' },
  { id: '07-svd', title: '第七章：奇异值分解 SVD', icon: 'Σ' },
  { id: '08-linear-transformations', title: '第八章：线性变换', icon: 'T' },
  { id: '09-complex-matrices', title: '第九章：复数向量与矩阵', icon: 'ℂ' },
  { id: '10-applications', title: '第十章：应用实战', icon: '⚡' },
  { id: '11-numerical-methods', title: '第十一章：数值线性代数', icon: '#' },
  { id: '12-statistics', title: '第十二章：概率统计中的矩阵', icon: 'μ' },
]

export default function App() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const loadChapter = useCallback(async (id) => {
    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}chapters/${id}.md`)
      if (!res.ok) throw new Error('File not found')
      const text = await res.text()
      setContent(text)
    } catch (err) {
      setContent(`# 加载失败\n\n无法找到章节文件 \`${id}.md\`。\n\n请确保已将所有 chapter markdown 文件放在 \`public/chapters/\` 目录下。`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadChapter(activeChapter)
  }, [activeChapter, loadChapter])

  const currentChapter = chapters.find(c => c.id === activeChapter)

  return (
    <div className="app">
      <button
        className={`sidebar-toggle ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        <span className="hamburger" />
      </button>

      <Sidebar
        chapters={chapters}
        activeChapter={activeChapter}
        onSelect={setActiveChapter}
        open={sidebarOpen}
      />

      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="content-header">
          <h1 className="chapter-title">{currentChapter?.icon} {currentChapter?.title}</h1>
          <span className="badge">MIT Strang 教材 · 同济对比批判</span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>加载中...</p>
          </div>
        ) : (
          <MarkdownViewer content={content} />
        )}
      </main>
    </div>
  )
}
