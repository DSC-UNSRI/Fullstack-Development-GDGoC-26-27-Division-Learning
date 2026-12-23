import { siteInfo } from '@/data/site'

function App() {
  return (
    <main className="sticker-container py-16 text-center">
      <p className="text-sm font-medium text-muted">{siteInfo.organization}</p>
      <h1 className="mt-2">{siteInfo.division}</h1>
      <p className="mt-2 font-medium">{siteInfo.university}</p>
      <p className="mt-6 text-muted">ayo kita lesgoooo</p>
    </main>
  )
}

export default App
