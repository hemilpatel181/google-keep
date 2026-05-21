import { useSelector, useDispatch } from "react-redux";
import { Undo2 } from "lucide-react";
import { unarchiveNote } from "../features/notes/notesSlice";

const Archive = () => {
    const dispatch = useDispatch();
    const savedNotes = useSelector((state) => state.notes.savedNotes);

    return (
        <div className="px-4">
            <h1 className="text-lg font-semibold mt-4">Archive</h1>
            {savedNotes.length === 0 && (
                <p className="text-gray-500 mt-4">No archived notes</p>
            )}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {savedNotes.map((note) => (
                    <div key={note.uid} className="bg-white p-4 rounded-xl border hover:shadow">
                        {note.heading && <h2 className="font-semibold text-lg">{note.heading}</h2>}
                        {note.body && <p className="text-sm mt-1">{note.body}</p>}
                        <div className="flex justify-end mt-2">
                            <button onClick={() => dispatch(unarchiveNote(note.uid))} className="p-2 rounded-full hover:bg-gray-100" title="Restore">
                                <Undo2 size={18} className="text-gray-600" />
                            </button>
              
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Archive;
