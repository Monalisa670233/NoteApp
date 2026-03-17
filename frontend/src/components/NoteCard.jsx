import { FiEdit2, FiTrash2, FiClock } from "react-icons/fi"

function NoteCard({ note, onDelete, onEdit }) {

    const createdAt = note.createdAt ? new Date(note.createdAt).toLocaleDateString() : null

    return (
      <div className="relative group bg-white/70 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-lg transition p-6 rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{note.title}</h2>
            {createdAt ? (
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <FiClock className="h-4 w-4" />
                {createdAt}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
            <button
              onClick={() => onEdit(note)}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 p-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
              aria-label="Edit note"
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(note._id)}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 p-2 text-red-600 shadow-sm transition hover:bg-red-50"
              aria-label="Delete note"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="text-slate-700 mt-4 text-sm line-clamp-4">{note.content}</p>
      </div>
    )
}

export default NoteCard