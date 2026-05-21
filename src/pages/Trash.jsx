import { useSelector, useDispatch } from "react-redux";
import { Trash2, Undo2 } from "lucide-react";
import { removeNote, restoreNote } from "../features/notes/notesSlice";
import Swal from "sweetalert2";

const Trash = () => {
    const dispatch = useDispatch();
    const removedNotes = useSelector((state) => state.notes.removedNotes);

    const handleDelete = (uid) => {
        Swal.fire({
            title: "Delete permanently?",
            text: "This note will be deleted forever!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#aaa",
            confirmButtonText: "Yes, delete",
        }).then((result) => {
            if (result.isConfirmed) dispatch(removeNote(uid));
        });
    };

    return (
        <div className="px-4">
            <h1 className="text-lg font-semibold mt-4">Trash</h1>
            {removedNotes.length === 0 && (
                <p className="text-gray-500 mt-4">No deleted notes</p>
            )}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {removedNotes.map((note) => (
                    <div key={note.uid} className="bg-white p-4 rounded-xl border hover:shadow">
                        {note.heading && <h2 className="font-semibold text-lg">{note.heading}</h2>}
                        {note.body && <p className="text-sm mt-1">{note.body}</p>}
                        <div className="flex justify-end gap-2 mt-2">
                            <button onClick={() => dispatch(restoreNote(note.uid))} className="p-2 rounded-full hover:bg-gray-100 transition" title="Restore">
                                <Undo2 size={18} className="text-gray-600" />
                            </button>
                            <button onClick={() => handleDelete(note.uid)} className="p-2 rounded-full hover:bg-red-100 transition" title="Delete forever">
                                <Trash2 size={18} className="text-red-500" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Trash;
