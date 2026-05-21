import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import NoteCard from "../components/NoteCard";

const LabelPage = () => {
    const { name } = useParams();
    const noteList = useSelector(state => state.notes.noteList);
    const filtered = noteList.filter(note => note.labelList?.includes(name));

    return (
        <div className="p-5">
            <h2 className="text-xl font-semibold mb-4">{name}</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.length === 0 ? (
                    <p className="text-gray-500">No notes with this label.</p>
                ) : (
                    filtered.map(note => <NoteCard key={note.uid} note={note} />)
                )}
            </div>
        </div>
    );
};

export default LabelPage;
