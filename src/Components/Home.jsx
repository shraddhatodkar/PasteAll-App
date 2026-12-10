import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  addToPastes,
  updateToPastes,
} from '../redux/pasteSlice'

const Home = () => {
  const [searchParams] = useSearchParams()
  const pasteId = searchParams.get('pasteId')
  const pastes = useSelector((state) => state.paste.pastes)
  const pasteToEdit = pastes.find((paste) => paste._id === pasteId)
  const [title, setTitle] = useState(() => pasteToEdit?.title ?? '')
  const [content, setContent] = useState(() => pasteToEdit?.content ?? '')
  const [error, setError] = useState(() =>
    pasteId && !pasteToEdit ? 'That paste could not be found.' : '',
  )
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('Add a title and some content before saving.')
      return
    }

    const paste = {
      _id: pasteId || Date.now().toString(36),
      title: title.trim(),
      content: content.trim(),
      createdAt: pasteId
        ? pasteToEdit?.createdAt ?? new Date().toISOString()
        : new Date().toISOString(),
    }

    dispatch(pasteId ? updateToPastes(paste) : addToPastes(paste))
    navigate('/pastes')
  }

  return (
    <section className="mx-auto max-w-4xl">
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
          Your space for snippets
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {pasteId ? 'Edit your paste' : 'Save an idea, keep it close.'}
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-400">
          Keep notes, code snippets, and useful text in one simple place.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 sm:p-8"
      >
        <label htmlFor="paste-title" className="mb-2 block text-sm font-medium text-slate-300">
          Paste title
        </label>
        <input
          id="paste-title"
          className="mb-6 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
          type="text"
          placeholder="e.g. Useful React snippets"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
        />

        <label htmlFor="paste-content" className="mb-2 block text-sm font-medium text-slate-300">
          Content
        </label>
        <textarea
          id="paste-content"
          className="min-h-72 w-full resize-y rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 font-mono text-sm leading-6 text-slate-200 outline-none transition placeholder:font-sans placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
          placeholder="Write or paste your content here..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />

        {error && (
          <p role="alert" className="mt-4 text-sm text-rose-300">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            {pasteId ? 'Save changes' : 'Create paste'}
          </button>
          {pasteId && (
            <button
              type="button"
              onClick={() => navigate('/pastes')}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default Home
