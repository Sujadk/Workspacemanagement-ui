import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderIcon, FolderPlusIcon, SearchIcon, UsersIcon, ClipboardIcon, LockIcon, GlobeIcon } from 'lucide-react';
const Folders: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const folders = [{
    id: '1',
    name: 'Brand Insights',
    description: 'Brand awareness and perception studies',
    members: ['Alice', 'Bob'],
    studies: 5,
    isPrivate: false,
    color: 'bg-pink-100',
    lastUpdated: '2 days ago'
  }, {
    id: '2',
    name: 'Product UX',
    description: 'User experience research and testing',
    members: ['Charlie', 'Dana', 'Eve'],
    studies: 7,
    isPrivate: false,
    color: 'bg-blue-100',
    lastUpdated: '1 day ago'
  }, {
    id: '3',
    name: 'Marketing Campaigns',
    description: 'Campaign effectiveness and audience research',
    members: ['Alice', 'Frank', 'Grace'],
    studies: 3,
    isPrivate: true,
    color: 'bg-green-100',
    lastUpdated: '5 days ago'
  }, {
    id: '4',
    name: 'Customer Feedback',
    description: 'Ongoing customer satisfaction tracking',
    members: ['Bob', 'Dana'],
    studies: 10,
    isPrivate: false,
    color: 'bg-purple-100',
    lastUpdated: '2 hours ago'
  }, {
    id: '5',
    name: 'Competitor Analysis',
    description: 'Market research on competitor products',
    members: ['Eve', 'Frank'],
    studies: 4,
    isPrivate: true,
    color: 'bg-amber-100',
    lastUpdated: '1 week ago'
  }, {
    id: '6',
    name: 'User Testing',
    description: 'Prototype and feature testing with users',
    members: ['Charlie', 'Grace', 'Helen'],
    studies: 6,
    isPrivate: false,
    color: 'bg-indigo-100',
    lastUpdated: '3 days ago'
  }];
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Folders & Teams</h1>
        <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          <FolderPlusIcon className="h-4 w-4 mr-2" />
          New Folder
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="h-4 w-4 text-gray-400" />
          </span>
          <input type="text" placeholder="Search folders..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-64" />
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button className={`p-2 rounded-md ${view === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'}`} onClick={() => setView('grid')}>
              <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button className={`p-2 rounded-md ${view === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'}`} onClick={() => setView('list')}>
              <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          <select className="border rounded-md p-2 text-sm">
            <option>Sort by: Last updated</option>
            <option>Sort by: Name</option>
            <option>Sort by: Studies</option>
            <option>Sort by: Members</option>
          </select>
        </div>
      </div>
      {view === 'grid' ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {folders.map(folder => <Link to={`/folders/${folder.id}`} key={folder.id} className="block">
              <div className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className={`${folder.color} p-4 rounded-t-lg flex justify-between items-center`}>
                  <div className="flex items-center">
                    <FolderIcon className="h-6 w-6 text-gray-700" />
                    <span className="ml-2 font-medium">{folder.name}</span>
                  </div>
                  {folder.isPrivate ? <LockIcon className="h-4 w-4 text-gray-600" /> : <GlobeIcon className="h-4 w-4 text-gray-600" />}
                </div>
                <div className="p-4">
                  <p className="text-gray-500 text-sm mb-4">
                    {folder.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        {folder.members.slice(0, 3).map((member, i) => <div key={i} className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium">
                            {member[0]}
                          </div>)}
                        {folder.members.length > 3 && <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium">
                            +{folder.members.length - 3}
                          </div>}
                      </div>
                      <span className="ml-2 text-xs text-gray-500">
                        {folder.members.length} members
                      </span>
                    </div>
                    <div className="flex items-center">
                      <ClipboardIcon className="h-4 w-4 text-gray-500" />
                      <span className="ml-1 text-xs text-gray-500">
                        {folder.studies}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">
                    Updated {folder.lastUpdated}
                  </p>
                </div>
              </div>
            </Link>)}
          {/* Add new folder card */}
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center p-6 h-full cursor-pointer hover:bg-gray-50">
            <div className="text-center">
              <FolderPlusIcon className="h-8 w-8 text-gray-400 mx-auto" />
              <p className="mt-2 text-sm font-medium text-gray-900">
                Create new folder
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Organize your studies by team or project
              </p>
            </div>
          </div>
        </div> : <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Members
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Studies
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visibility
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {folders.map(folder => <tr key={folder.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link to={`/folders/${folder.id}`} className="flex items-center">
                      <div className={`${folder.color} p-2 rounded-md`}>
                        <FolderIcon className="h-5 w-5 text-gray-700" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {folder.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {folder.description}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex -space-x-2 mr-2">
                        {folder.members.slice(0, 3).map((member, i) => <div key={i} className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium">
                            {member[0]}
                          </div>)}
                        {folder.members.length > 3 && <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium">
                            +{folder.members.length - 3}
                          </div>}
                      </div>
                      <span className="text-sm text-gray-500">
                        {folder.members.length}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <ClipboardIcon className="h-4 w-4 text-gray-500 mr-1" />
                      <span className="text-sm text-gray-500">
                        {folder.studies}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {folder.lastUpdated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {folder.isPrivate ? <>
                          <LockIcon className="h-4 w-4 text-gray-500 mr-1" />
                          <span className="text-sm text-gray-500">Private</span>
                        </> : <>
                          <GlobeIcon className="h-4 w-4 text-gray-500 mr-1" />
                          <span className="text-sm text-gray-500">
                            Workspace
                          </span>
                        </>}
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>}
    </div>;
};
export default Folders;