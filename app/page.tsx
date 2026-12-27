import { preload } from 'react-dom'
import SitePage from '@/components/site-page'
import { mediaUrl } from '@/lib/media'

export default function Home() {
  preload(mediaUrl('/media-previews/hero-section-video.jpg'), {
    as: 'image',
    fetchPriority: 'high',
  })
  return <SitePage />
}
