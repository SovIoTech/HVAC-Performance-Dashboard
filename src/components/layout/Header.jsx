import React from "react";
import { Moon, User, Menu } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          {}
          <div className="flex items-center justify-between w-full sm:w-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-none">
                  Soviotech
                </h1>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                  Enterprise
                </span>
              </div>
            </div>
            {}
            <button className="p-2 sm:hidden text-gray-500 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
          </div>

          {}
          <nav className="hidden sm:flex items-center gap-8">
            <a
              href="#"
              className="text-gray-900 font-medium border-b-2 border-blue-600 pb-1"
            >
              Dashboard
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
            >
              Analytics
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
            >
              Settings
            </a>
          </nav>

          {}
          <div className="hidden sm:flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
              <Moon size={20} />
            </button>
            <div className="h-6 w-px bg-gray-200 mx-1"></div>
            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-700">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <User size={16} />
              </div>
              <span className="text-sm font-medium">Admin</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
