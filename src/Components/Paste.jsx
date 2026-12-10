import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromPastes } from '../redux/pasteSlice'

const Paste = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState('')
  const pastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch()

  const filteredPastes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return pastes
    return pastes.filter(
      (paste) =>
        paste.title.toLowerCase().includes(query) ||
        paste.content.toLowerCase().includes(query),
    )
  }, [pastes, searchTerm])

  const copyPaste = async (paste) => {
    try {
      await navigator.clipboard.writeText(paste.content)
      setMessage(`Copied "${paste.title}" to your clipboard.`)
    } catch (error) {
      console.error('Unable to copy paste content.', error)
      setMessage('Clipboard access failed. Check your browser permissions and try again.')
    }
  }

  const sharePaste = async (paste) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: paste.title,
          text: paste.content,
        })
        setMessage('Paste shared.')
        return
      }

      await navigator.clipboard.writeText(`${paste.title}\n\n${paste.content}`)
      setMessage('Paste content copied. You can now share it anywhere.')
    } catch (error) {
      if (error.name === 'AbortError') return
      console.error('Unable to share paste content.', error)
      setMessage('Sharing failed. Check your browser permissions and try again.')
    }
  }

  return (
    <section>
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Your collection
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            My pastes
          </h1>
          <p className="mt-3 text-slate-400">
            {pastes.length} {pastes.length === 1 ? 'paste' : 'pastes'} saved on this device.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex w-fit items-center rounded-xl bg-indigo-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300"
        >
          + New paste
        </Link>
      </div>

      <label htmlFor="paste-search" className="sr-only">
        Search pastes
      </label>
      <input
        id="paste-search"
        className="mb-6 w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
        type="search"
        placeholder="Search by title or content..."
        value={searchTerm}
        onChange={(event) => {
          setSearchTerm(event.target.value)
          setMessage('')
        }}
      />

      {message && (
        <p role="status" className="mb-5 text-sm text-indigo-200">
          {message}
        </p>
      )}

      {filteredPastes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-white">
            {pastes.length === 0 ? 'Nothing saved yet' : 'No matches found'}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {pastes.length === 0
              ? 'Create your first paste and it will appear here.'
              : 'Try a different title or keyword.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredPastes.map((paste) => (
            <article
              key={paste._id}
              className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-slate-900/75 p-5 transition hover:border-indigo-300/30 hover:bg-slate-900"
            >
              <h2 className="truncate text-lg font-semibold text-white">{paste.title}</h2>
              <p className="mt-1 text-xs text-slate-500">
                {paste.createdAt
                  ? new Date(paste.createdAt).toLocaleDateString()
                  : 'Date unavailable'}
              </p>
              <p className="mt-4 min-h-16 whitespace-pre-wrap break-words text-sm leading-6 text-slate-400">
                {paste.content}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/5 pt-4">
                <Link
                  to={`/pastes/${encodeURIComponent(paste._id)}`}
                  className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                >
                  View
                </Link>
                <Link
                  to={`/?pasteId=${encodeURIComponent(paste._id)}`}
                  className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => copyPaste(paste)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Copy
                </button>
                <button
                  type="button"
                  onClick={() => sharePaste(paste)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Share
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(removeFromPastes(paste._id))}
                  className="rounded-lg bg-rose-400/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-400/20"
                  aria-label={`Delete ${paste.title}`}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Paste
