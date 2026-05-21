import { useDispatch } from "react-redux";
import { useState } from "react";
import { saveNote } from "../features/notes/notesSlice";

const NoteInput = () => {
    const dispatch = useDispatch();

    const [heading, setHeading] = useState("");
    const [body, setBody] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleClose = () => {
        if (!heading.trim() || !body.trim()) {
            setErrorMsg("Title and Description are required");
            return;
        }
        dispatch(saveNote({ heading, body }));
        setHeading("");
        setBody("");
        setIsOpen(false);
        setErrorMsg("");
    };

    return (
        <div
            className="bg-white max-w-xl mx-auto mt-4 p-4 rounded-xl border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => { if (!isOpen) setIsOpen(true); }}
        >
            {isOpen && (
                <input
                    type="text"
                    placeholder="Title"
                    className="w-full outline-none mb-2 font-semibold text-xl"
                    value={heading}
                    onChange={(e) => setHeading(e.target.value)}
                />
            )}

            <textarea
                placeholder="Take a note..."
                className="w-full outline-none resize-none"
                value={body}
                onChange={(e) => setBody(e.target.value)}
            />

            {errorMsg && <p className="text-red-500 text-sm mt-1">{errorMsg}</p>}

            {isOpen && (
                <div className="flex justify-end mt-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); handleClose(); }}
                        className="px-4 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-medium"
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};

export default NoteInput;
