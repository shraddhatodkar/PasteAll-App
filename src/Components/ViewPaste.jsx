import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ViewPaste = () => {
  const { pasteId } = useParams()
  const paste = useSelector((state) =>
    state.paste.pastes.find((item) => item._id === pasteId),
  )

  if (!paste) {
    return (
      <section className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center">
        <h1 className="text-2xl font-bold text-white">Paste not found</h1>
        <p className="mt-3 text-slate-400">
          It may have been deleted, or this link may be incorrect.
        </p>
        <Link
          to="/pastes"
          className="mt-6 inline-flex rounded-xl bg-indigo-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300"
        >
          Back to my pastes
        </Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-4xl">
      <Link to="/pastes" className="text-sm font-medium text-indigo-300 hover:text-indigo-200">
        ← Back to my pastes
      </Link>
      <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 sm:p-8">
        <p className="text-sm text-slate-500">
          {paste.createdAt
            ? new Date(paste.createdAt).toLocaleString()
            : 'Date unavailable'}
        </p>
        <h1 className="mt-2 break-words text-3xl font-bold text-white">{paste.title}</h1>
        <pre className="mt-8 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl border border-white/5 bg-slate-950/70 p-5 font-mono text-sm leading-7 text-slate-300">
          {paste.content}
        </pre>
        <Link
          to={`/?pasteId=${encodeURIComponent(paste._id)}`}
          className="mt-6 inline-flex rounded-xl bg-indigo-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300"
        >
          Edit paste
        </Link>
      </div>
    </article>
  )
}

export default ViewPaste
