import { Menu, Search, RotateCcw, LayoutGrid, Bell, UserCircle2 } from "lucide-react";

const Header = ({ toggleSidebar }) => {
    return (
        <div className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-4 bg-white border-b z-50">
            <div className="flex items-center gap-3">
                <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-gray-100 transition">
                    <Menu />
                </button>

                <div className="flex items-center gap-2">
                    <img src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png" alt="logo" className="w-8 h-8 object-contain" />
                    <span className="text-xl font-medium text-gray-700">Notes</span>
                </div>

                <div className="hidden lg:flex items-center bg-gray-100 px-4 py-2 rounded-lg ml-6 w-[500px] focus-within:bg-white focus-within:shadow-md transition-all">
                    <Search size={18} className="text-gray-500" />
                    <input type="text" placeholder="Search" className="bg-transparent outline-none px-3 w-full text-sm" />
                </div>
            </div>

        </div>
    );
};

export default Header;
