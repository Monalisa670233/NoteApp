import { useContext, useEffect, useMemo, useState } from "react"
import { FiLogOut, FiPlus, FiSearch } from "react-icons/fi"
import API from "../api"
import NoteCard from "../components/NoteCard"
import { toast } from "react-toastify"
import { AuthContext } from "../context/AuthContext"

function Dashboard() {

  const { logout } = useContext(AuthContext)
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState("")

  const fetchNotes = async () => {
    const res = await API.get("/notes")
    setNotes(res.data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  const handleSubmit = async () => {

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill out both fields")
      return
    }

    try {

      if (editingId) {

        await API.put(`/notes/${editingId}`, { title, content })
        toast.success("Note updated")

      } else {

        await API.post("/notes", { title, content })
        toast.success("Note created")

      }

      setTitle("")
      setContent("")
      setEditingId(null)

      fetchNotes()

    } catch (err) {
      toast.error("Operation failed")
    }
  }

  const deleteNote = async (id) => {

    await API.delete(`/notes/${id}`)

    toast.success("Note deleted")

    fetchNotes()
  }

  const editNote = (note) => {

    setTitle(note.title)
    setContent(note.content)
    setEditingId(note._id)
  }

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return notes
    return notes.filter((note) => {
      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      )
    })
  }, [notes, search])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
    <header className="sticky top-0 z-20 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">NoteSync</h1>
        <p className="text-sm text-purple-100">Quickly capture ideas and stay organized.</p>
      </div>

      <button
        onClick={logout}
        className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-dark bg-opacity-20 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-opacity-30"
      >
        <FiLogOut className="h-4 w-4" />
        Logout
      </button>
      </div>
    </header>

    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid lg:grid-cols-3 gap-8">


      <aside className="lg:col-span-1">
        {/* Add Note Card */}

        <section className="rounded-3xl bg-white shadow-lg border border-purple-100 p-6">
          <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-purple-900">{editingId ? "Edit note" : "New note"}</h2>
            <p className="text-sm text-purple-600">Add a title and some details to save a note.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-indigo-600">
            <span className="font-semibold">{notes.length}</span>
            notes
          </div>
          </div>

          <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-purple-900">Title</span>
            <input
            value={title}
            placeholder="e.g. Meeting notes"
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm text-purple-900 shadow-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-purple-900">Details</span>
            <textarea
            value={content}
            placeholder="Write your note..."
            onChange={(e) => setContent(e.target.value)}
            className="mt-1 h-32 w-full resize-none rounded-xl border border-purple-200 bg-gradient-to-br from-blue-50 to-indigo-50 px-4 py-3 text-sm text-purple-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <button
            onClick={handleSubmit}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <FiPlus className="h-4 w-4" />
            {editingId ? "Update note" : "Create note"}
          </button>

          {editingId ? (
            <button
            onClick={() => {
              setTitle("")
              setContent("")
              setEditingId(null)
            }}
            className="w-full rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-medium text-purple-900 shadow-sm transition hover:bg-purple-100"
            >
            Cancel editing
            </button>
          ) : null}
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-white shadow-lg border border-purple-100 p-6">
          <h3 className="text-sm font-semibold text-purple-900">Search notes</h3>
          <div className="mt-3 relative">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or content"
            className="w-full rounded-xl border border-purple-200 bg-purple-50 py-3 pl-11 pr-4 text-sm text-purple-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
          />
          </div>
        </section>
        </aside>

        <section className="lg:col-span-2">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-semibold text-purple-900">Your notes</h2>
          <p className="text-sm text-purple-600">Showing {filteredNotes.length} of {notes.length}</p>
        </div>

        {filteredNotes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-purple-200 bg-white p-12 text-center text-purple-600">
          <p className="text-sm font-medium">No notes found.</p>
          <p className="mt-2 text-xs">Create a note or clear your search to see all notes.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <NoteCard key={note._id} note={note} onDelete={deleteNote} onEdit={editNote} />
          ))}
          </div>
        )}
        </section>
      </div>
      </main>
    </div>
  )
}

export default Dashboard