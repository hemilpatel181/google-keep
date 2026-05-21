import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Trash2, Hash, PenLine } from "lucide-react";
import { useSelector } from "react-redux";
import LabelModal from "./LabelModal";

const Sidebar = ({ open }) => {
    const [showModal, setShowModal] = useState(false);
    const labelList = useSelector(state => state.notes.labelList);

    const getLinkStyle = (isActive) =>
        `flex items-center rounded-r-full px-4 py-3 transition-all duration-200 ease-in-out 
        ${open ? "gap-4" : "justify-center"} 
        ${isActive ? "bg-yellow-100 text-black" : "hover:bg-gray-100 text-gray-700"}`;

    return (
        <div className={`pt-4 fixed top-16 left-0 h-[calc(100vh-4rem)] transition-all duration-300 ${open ? "w-64" : "w-20"}`}>
            <div className="space-y-1">

                <NavLink to="/" className={({ isActive }) => getLinkStyle(isActive)}>
                    <img src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png" alt="notes" className="w-6 h-6 object-contain" />
                    {open && "Notes"}
                </NavLink>

                <NavLink to="/archive" className={({ isActive }) => getLinkStyle(isActive)}>
                    <img src="/archive-icon.png" alt="archive" className="w-6 h-6 object-contain opacity-70" />
                    {open && "Archive"}
                </NavLink>

                <NavLink to="/trash" className={({ isActive }) => getLinkStyle(isActive)}>
                    <Trash2 />
                    {open && "Trash"}
                </NavLink>

                {labelList.map((label, i) => (
                    <NavLink key={i} to={`/label/${label}`} className={({ isActive }) => getLinkStyle(isActive)}>
                        <Hash />
                        {open && label}
                    </NavLink>
                ))}

                <div
                    onClick={() => setShowModal(true)}
                    className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 ${open ? "gap-4" : "justify-center"} hover:bg-gray-100 text-gray-700`}
                >
                    <PenLine />
                    {open && <span>Add Labels</span>}
                </div>

                {showModal && <LabelModal close={() => setShowModal(false)} />}
            </div>
        </div>
    );
};

export default Sidebar;
