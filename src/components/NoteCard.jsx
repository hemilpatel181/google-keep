import { useDispatch, useSelector } from "react-redux";
import { Trash2, PenSquare, ImagePlus, Plus, ArchiveX, Palette, Tag } from "lucide-react";
import { deleteNote, editNote, archiveNote, toggleLabel } from "../features/notes/notesSlice";
import { useState } from "react";
import Swal from "sweetalert2";

const colorOptions = [
    "#ffffff", "#f28b82", "#fbbc04", "#fff475",
    "#ccff90", "#a7ffeb", "#cbf0f8",
];

const bgOptions = [
    "/images/1.jpg", "/images/2.jpeg",
    "/images/3.jpeg", "/images/4.jpeg",
];

const NoteCard = ({ note }) => {
    const dispatch = useDispatch();
    const labelList = useSelector(state => state.notes.labelList);

    const [editMode, setEditMode] = useState(false);
    const [showColors, setShowColors] = useState(false);
    const [showBg, setShowBg] = useState(false);
    const [showLabels, setShowLabels] = useState(false);
    const [showImgModal, setShowImgModal] = useState(false);
    const [imgUrl, setImgUrl] = useState("");

    const [newHeading, setNewHeading] = useState(note.heading);
    const [newBody, setNewBody] = useState(note.body);

    const photoList = note.photoList || [];

    const handleSave = () => {
        dispatch(editNote({ uid: note.uid, heading: newHeading, body: newBody }));
        setEditMode(false);
    };

    const handleColorPick = (color) => {
        dispatch(editNote({ uid: note.uid, bgColor: color }));
        setShowColors(false);
    };

    const handleBgPick = (img) => {
        dispatch(editNote({ uid: note.uid, bgImage: img }));
        setShowBg(false);
    };

    const handleAddPhoto = () => {
        if (!imgUrl.trim()) return;
        if (photoList.length >= 4) {
            Swal.fire({ icon: "info", title: "Max 4 images allowed", showConfirmButton: false, timer: 1500 });
            return;
        }
        dispatch(editNote({ uid: note.uid, photoList: [...photoList, imgUrl] }));
        setImgUrl("");
        setShowImgModal(false);
    };

    const handleRemovePhoto = (index) => {
        const updated = photoList.filter((_, i) => i !== index);
        dispatch(editNote({ uid: note.uid, photoList: updated }));
    };

    const textColor = note.bgImage ? "text-white" : "text-gray-800";

    return (
        <div className="mb-1">
            <div className="rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">

                {photoList.length > 0 && (
                    <>
                        {photoList.length === 1 && (
                            <div className="relative">
                                <img src={photoList[0]} className="w-full h-48 object-cover" />
                                <button onClick={() => handleRemovePhoto(0)} className="absolute top-2 right-2 bg-black/60 text-white px-2 py-0.5 rounded">✕</button>
                            </div>
                        )}
                        {photoList.length === 2 && (
                            <div className="grid grid-cols-2">
                                {photoList.map((img, i) => (
                                    <div key={i} className="relative">
                                        <img src={img} className="w-full h-32 object-cover" />
                                        <button onClick={() => handleRemovePhoto(i)} className="absolute top-1 right-1 bg-black/60 text-white px-1 rounded">✕</button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {photoList.length === 3 && (
                            <>
                                <div className="relative">
                                    <img src={photoList[0]} className="w-full h-44 object-cover" />
                                    <button onClick={() => handleRemovePhoto(0)} className="absolute top-2 right-2 bg-black/60 text-white px-2 rounded">✕</button>
                                </div>
                                <div className="grid grid-cols-2">
                                    {photoList.slice(1).map((img, i) => (
                                        <div key={i} className="relative">
                                            <img src={img} className="w-full h-28 object-cover" />
                                            <button onClick={() => handleRemovePhoto(i + 1)} className="absolute top-1 right-1 bg-black/60 text-white px-1 rounded">✕</button>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                        {photoList.length === 4 && (
                            <div className="grid grid-cols-2">
                                {photoList.map((img, i) => (
                                    <div key={i} className="relative">
                                        <img src={img} className="w-full h-28 object-cover" />
                                        <button onClick={() => handleRemovePhoto(i)} className="absolute top-1 right-1 bg-black/60 text-white px-1 rounded">✕</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

                <div
                    className="sm:p-5 p-3 relative"
                    style={{
                        backgroundColor: note.bgImage ? undefined : (note.bgColor || "#ffffff"),
                        backgroundImage: note.bgImage ? `url(${note.bgImage})` : "none",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    {note.bgImage && <div className="absolute inset-0 bg-black/40"></div>}
                    <div className="relative z-10">
                        {editMode ? (
                            <>
                                <input
                                    className={`w-full outline-none font-semibold text-lg mb-3 bg-transparent ${textColor}`}
                                    value={newHeading}
                                    onChange={(e) => setNewHeading(e.target.value)}
                                />
                                <textarea
                                    className={`w-full outline-none text-sm bg-transparent ${textColor}`}
                                    value={newBody}
                                    onChange={(e) => setNewBody(e.target.value)}
                                />
                                <div className="flex justify-end mt-3">
                                    <button onClick={handleSave} className="px-4 py-1.5 bg-gray-200 rounded-lg text-sm">Save</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2 className={`font-semibold text-lg ${textColor}`}>{note.heading}</h2>
                                <p className={`text-sm mt-2 ${textColor}`}>{note.body}</p>

                                {note.labelList?.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {note.labelList.map((label, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-gray-200 rounded-full">{label}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="flex flex-wrap justify-end mt-4 relative">
                                    <button onClick={() => setEditMode(true)} className="p-2 hover:bg-gray-200 rounded-full">
                                        <PenSquare size={18} />
                                    </button>
                                    <button onClick={() => setShowColors(!showColors)} className="p-2 hover:bg-gray-200 rounded-full">
                                        <Palette size={18} />
                                    </button>
                                    <button onClick={() => setShowBg(!showBg)} className="p-2 hover:bg-gray-200 rounded-full">
                                        <ImagePlus size={18} />
                                    </button>
                                    <button onClick={() => setShowImgModal(true)} className="p-2 hover:bg-gray-200 rounded-full">
                                        <Plus size={18} />
                                    </button>
                                    <button onClick={() => setShowLabels(!showLabels)} className="p-2 hover:bg-gray-200 rounded-full">
                                        <Tag size={18} />
                                    </button>
                                    <button onClick={() => dispatch(archiveNote(note.uid))} className="p-2 hover:bg-gray-200 rounded-full">
                                        <ArchiveX size={18} />
                                    </button>
                                    <button onClick={() => dispatch(deleteNote(note.uid))} className="p-2 hover:bg-gray-200 rounded-full">
                                        <Trash2 size={18} />
                                    </button>

                                    {showLabels && (
                                        <div className="absolute bottom-10 right-0 bg-white p-3 rounded-lg shadow-lg w-40 z-20">
                                            {labelList.length === 0 ? (
                                                <p className="text-sm text-gray-500 text-center">No labels available</p>
                                            ) : (
                                                labelList.map((label) => (
                                                    <div key={label} className="flex items-center gap-2 mb-1">
                                                        <input
                                                            type="checkbox"
                                                            checked={note.labelList?.includes(label)}
                                                            onChange={() => dispatch(toggleLabel({ uid: note.uid, label }))}
                                                        />
                                                        <span className="text-sm">{label}</span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    )}

                                    {showColors && (
                                        <div className="absolute bottom-10 right-0 flex gap-2 bg-white p-2 rounded-lg shadow-lg z-20">
                                            {colorOptions.map((c) => (
                                                <div key={c} onClick={() => handleColorPick(c)}
                                                    className="w-6 h-6 rounded-full cursor-pointer border border-gray-200"
                                                    style={{ backgroundColor: c }} />
                                            ))}
                                        </div>
                                    )}

                                    {showBg && (
                                        <div className="absolute bottom-10 right-0 flex gap-2 bg-white p-2 rounded-lg shadow-lg z-20">
                                            {bgOptions.map((img, i) => (
                                                <img key={i} src={img} onClick={() => handleBgPick(img)}
                                                    className="w-10 h-10 object-cover rounded cursor-pointer" />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {showImgModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-5 rounded-xl w-96 shadow-lg">
                        <h3 className="font-semibold mb-3">Add Image URL</h3>
                        <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)}
                            className="w-full border p-2 rounded mb-4" placeholder="Enter image URL" />
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setShowImgModal(false)} className="px-3 py-1 rounded hover:bg-gray-100">Cancel</button>
                            <button onClick={handleAddPhoto} className="bg-blue-500 text-white px-4 py-1 rounded">Add</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NoteCard;
