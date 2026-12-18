'use client'

import { useState } from 'react'

export default function ArticleShare() {
  const [status, setStatus] = useState('')
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus('Link copied')
    } catch {
      setStatus('Copy the address from your browser to share this article.')
    }
  }
  return <div className="article-share"><h2>Share this article</h2><button type="button" onClick={copyLink}>Copy link</button><span role="status">{status}</span></div>
}
