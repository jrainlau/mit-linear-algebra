import { useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeRaw from 'rehype-raw'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

function escapePipeEscapes(text) {
  return text.replace(/\\\|/g, '||ESCAPED_PIPE||')
}

function restorePipeEscapes(text) {
  return text.replace(/\|\|ESCAPED_PIPE\|\|/g, '\\|')
}

function processMarkdown(text) {
  let result = escapePipeEscapes(text)
  result = restorePipeEscapes(result)
  return result
}

export default function MarkdownViewer({ content }) {
  const processed = useMemo(() => processMarkdown(content), [content])

  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          table: ({ children }) => (
            <div style={{ overflowX: 'auto' }}>
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {processed}
      </ReactMarkdown>
    </div>
  )
}
