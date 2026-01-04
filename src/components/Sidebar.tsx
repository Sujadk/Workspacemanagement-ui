import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, FolderIcon, ClipboardIcon, UsersIcon, CreditCardIcon, SettingsIcon } from 'lucide-react';
const Sidebar: React.FC = () => {
  const location = useLocation();
  const navItems = [{
    name: 'Dashboard',
    icon: HomeIcon,
    path: '/dashboard'
  }, {
    name: 'Folders & Teams',
    icon: FolderIcon,
    path: '/folders'
  }, {
    name: 'Studies',
    icon: ClipboardIcon,
    path: '/studies'
  }, {
    name: 'User Management',
    icon: UsersIcon,
    path: '/users'
  }, {
    name: 'Credit Usage',
    icon: CreditCardIcon,
    path: '/credits'
  }, {
    name: 'Settings',
    icon: SettingsIcon,
    path: '/settings'
  }];
  return <div className="bg-indigo-900 text-white w-64 flex-shrink-0 hidden md:block">
      <div className="h-16 flex items-center px-6 border-b border-indigo-800">
        <h1 className="text-xl font-bold">Workspace</h1>
      </div>
      <nav className="mt-6">
        <ul>
          {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return <li key={item.name} className="px-2 py-1">
                <Link to={item.path} className={`flex items-center px-4 py-3 rounded-md transition-colors ${isActive ? 'bg-indigo-800 text-white' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`}>
                  <Icon className="h-5 w-5 mr-3" />
                  <span>{item.name}</span>
                </Link>
              </li>;
        })}
        </ul>
      </nav>
      <div className="absolute bottom-0 w-64 p-4 border-t border-indigo-800">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-indigo-700 rounded-full flex items-center justify-center">
            <span className="font-medium">SA</span>
          </div>
          <div className="ml-3">
            <p className="font-medium">Sujan Adhikari</p>
            <p className="text-xs text-indigo-300">Owner</p>
          </div>
        </div>
      </div>
    </div>;
};
export default Sidebar;