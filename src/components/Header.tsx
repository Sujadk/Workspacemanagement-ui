import React, { useState } from 'react';
import { BellIcon, UserIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
const Header: React.FC = () => {
  const [workspaceDropdownOpen, setWorkspaceDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  return <header className="bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center">
          <div className="relative">
            <button className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-100" onClick={() => setWorkspaceDropdownOpen(!workspaceDropdownOpen)}>
              <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center text-white font-medium">
                AR
              </div>
              <span className="font-medium text-gray-700">
                Acme Research Org
              </span>
              <ChevronDownIcon className="h-4 w-4 text-gray-500" />
            </button>
            {workspaceDropdownOpen && <div className="absolute mt-2 w-72 bg-white rounded-md shadow-lg z-50 border border-gray-200">
                <div className="p-3 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-700">
                    Current workspace
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center text-white font-medium">
                      AR
                    </div>
                    <span className="font-medium">Acme Research Org</span>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-700">
                    Other workspaces
                  </p>
                  <div className="flex items-center space-x-2 mt-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                    <div className="w-8 h-8 bg-emerald-600 rounded-md flex items-center justify-center text-white font-medium">
                      PT
                    </div>
                    <span className="font-medium">Personal Team</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                    <div className="w-8 h-8 bg-amber-600 rounded-md flex items-center justify-center text-white font-medium">
                      NC
                    </div>
                    <span className="font-medium">NewCo Research</span>
                  </div>
                </div>
              </div>}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <SearchIcon className="h-4 w-4 text-gray-400" />
            </span>
            <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <BellIcon className="h-5 w-5 text-gray-600" />
          </button>
          <div className="relative">
            <button className="flex items-center space-x-2" onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <UserIcon className="h-5 w-5 text-gray-600" />
              </div>
            </button>
            {userDropdownOpen && <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 border border-gray-200">
                <div className="p-3 border-b border-gray-200">
                  <p className="font-medium">John Doe</p>
                  <p className="text-sm text-gray-500">john@example.com</p>
                </div>
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md">
                    Profile
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md">
                    Settings
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md text-red-600">
                    Sign out
                  </button>
                </div>
              </div>}
          </div>
        </div>
      </div>
    </header>;
};
export default Header;