import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FolderIcon, UsersIcon, PlusIcon, MoreHorizontalIcon, ClipboardIcon, SearchIcon, SettingsIcon, ChevronLeftIcon } from 'lucide-react';
const FolderDetail: React.FC = () => {
  const {
    folderId
  } = useParams<{
    folderId: string;
  }>();
  const [activeTab, setActiveTab] = useState('studies');
  // Mock data for the current folder
  const folder = {
    id: folderId,
    name: 'Product UX',
    description: 'User experience research and testing for our product suite',
    color: 'bg-blue-100',
    members: [{
      id: '1',
      name: 'Charlie Davis',
      role: 'Manager',
      avatar: 'C'
    }, {
      id: '2',
      name: 'Dana Smith',
      role: 'Editor',
      avatar: 'D'
    }, {
      id: '3',
      name: 'Eve Johnson',
      role: 'Editor',
      avatar: 'E'
    }],
    studies: [{
      id: '1',
      name: 'Usability Test',
      type: 'Interview',
      participants: 12,
      status: 'Completed',
      lastUpdated: '2 days ago',
      creditUsage: 120
    }, {
      id: '2',
      name: 'Feature Feedback Roundtable',
      type: 'Focus Group',
      participants: 8,
      status: 'Scheduled',
      lastUpdated: '1 day ago',
      creditUsage: 80
    }, {
      id: '3',
      name: 'Dashboard UX Survey',
      type: 'Survey',
      participants: 150,
      status: 'Active',
      lastUpdated: '12 hours ago',
      creditUsage: 150
    }, {
      id: '4',
      name: 'Mobile App Testing',
      type: 'Interview',
      participants: 15,
      status: 'Draft',
      lastUpdated: '3 days ago',
      creditUsage: 0
    }, {
      id: '5',
      name: 'Onboarding Flow Analysis',
      type: 'Survey',
      participants: 75,
      status: 'Completed',
      lastUpdated: '1 week ago',
      creditUsage: 75
    }, {
      id: '6',
      name: 'Competitive Analysis',
      type: 'Research',
      participants: 0,
      status: 'In Progress',
      lastUpdated: '4 days ago',
      creditUsage: 50
    }, {
      id: '7',
      name: 'User Persona Validation',
      type: 'Interview',
      participants: 8,
      status: 'Completed',
      lastUpdated: '2 weeks ago',
      creditUsage: 80
    }],
    totalCreditUsage: 555,
    isPrivate: false
  };
  return <div className="space-y-6">
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <Link to="/folders" className="flex items-center hover:text-gray-700">
          <ChevronLeftIcon className="h-4 w-4 mr-1" />
          Back to folders
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className={`${folder.color} p-6 rounded-t-lg`}>
          <div className="flex justify-between items-start">
            <div className="flex items-center">
              <div className="p-3 bg-white bg-opacity-80 rounded-lg">
                <FolderIcon className="h-6 w-6 text-gray-700" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  {folder.name}
                </h1>
                <p className="text-gray-600">{folder.description}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full">
              <MoreHorizontalIcon className="h-5 w-5 text-gray-700" />
            </button>
          </div>
          <div className="flex mt-6 space-x-2">
            <div className="flex -space-x-2">
              {folder.members.map(member => <div key={member.id} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-sm font-medium">
                  {member.avatar}
                </div>)}
            </div>
            <button className="w-8 h-8 rounded-full bg-white bg-opacity-80 flex items-center justify-center border-2 border-white">
              <PlusIcon className="h-4 w-4 text-gray-600" />
            </button>
            <span className="ml-2 text-sm text-gray-700 self-center">
              {folder.members.length} members
            </span>
          </div>
        </div>
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'studies' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('studies')}>
              Studies
            </button>
            <button className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'members' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('members')}>
              Members
            </button>
            <button className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'settings' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('settings')}>
              Settings
            </button>
          </nav>
        </div>
        <div className="p-6">
          {activeTab === 'studies' && <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="h-4 w-4 text-gray-400" />
                  </span>
                  <input type="text" placeholder="Search studies..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-64" />
                </div>
                <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  New Study
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Participants
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Credits Used
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Updated
                      </th>
                      <th className="px-6 py-3 bg-gray-50"></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {folder.studies.map(study => <tr key={study.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link to={`/studies/${study.id}`} className="text-indigo-600 hover:text-indigo-900 font-medium">
                            {study.name}
                          </Link>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {study.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {study.participants}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${study.status === 'Completed' ? 'bg-green-100 text-green-800' : study.status === 'Active' ? 'bg-blue-100 text-blue-800' : study.status === 'Scheduled' ? 'bg-purple-100 text-purple-800' : study.status === 'Draft' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {study.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {study.creditUsage}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {study.lastUpdated}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-gray-400 hover:text-gray-500">
                            <MoreHorizontalIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Total credits used in this folder
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {folder.totalCreditUsage}
                    </p>
                  </div>
                  <Link to="/credits" className="text-sm text-indigo-600 hover:text-indigo-900">
                    View credit usage details
                  </Link>
                </div>
              </div>
            </div>}
          {activeTab === 'members' && <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">
                  Folder Members
                </h2>
                <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Add Members
                </button>
              </div>
              <div className="bg-white shadow rounded-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {folder.members.map(member => <tr key={member.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-medium text-gray-700">
                              {member.avatar}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {member.name}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                            {member.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900 mr-4">
                            Change role
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            Remove
                          </button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700">
                  About folder roles
                </h3>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-3 rounded-md shadow-sm">
                    <p className="font-medium text-gray-900">Manager</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Can add/remove members and edit all studies inside the
                      folder
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-md shadow-sm">
                    <p className="font-medium text-gray-900">Editor</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Can modify studies and run analyses within the folder
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-md shadow-sm">
                    <p className="font-medium text-gray-900">Viewer</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Read-only access to studies within the folder
                    </p>
                  </div>
                </div>
              </div>
            </div>}
          {activeTab === 'settings' && <div className="space-y-8 max-w-3xl">
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Folder Settings
                </h2>
                <div className="bg-white shadow rounded-md overflow-hidden divide-y divide-gray-200">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Folder Information
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Update the folder's name and description
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                        Edit
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Folder Visibility
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {folder.isPrivate ? 'This folder is private and only visible to its members' : 'This folder is visible to all workspace members'}
                        </p>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-3 text-sm font-medium text-gray-700">
                          {folder.isPrivate ? 'Private' : 'Workspace'}
                        </span>
                        <button className={`${folder.isPrivate ? 'bg-gray-200' : 'bg-indigo-600'} relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}>
                          <span className={`${folder.isPrivate ? 'translate-x-0' : 'translate-x-5'} pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}>
                            <span className={`${folder.isPrivate ? 'opacity-100 ease-in duration-200' : 'opacity-0 ease-out duration-100'} absolute inset-0 h-full w-full flex items-center justify-center transition-opacity`}>
                              <LockIcon className="h-3 w-3 text-gray-400" />
                            </span>
                            <span className={`${folder.isPrivate ? 'opacity-0 ease-out duration-100' : 'opacity-100 ease-in duration-200'} absolute inset-0 h-full w-full flex items-center justify-center transition-opacity`}>
                              <GlobeIcon className="h-3 w-3 text-gray-400" />
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Archive Folder
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Archive this folder and all its contents. Archived
                          folders can be restored later.
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200">
                        Archive
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-red-600">
                          Delete Folder
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Permanently delete this folder and all its contents.
                          This action cannot be undone.
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-white border border-red-600 text-red-600 rounded-md hover:bg-red-50">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>}
        </div>
      </div>
    </div>;
};
// Importing LockIcon and GlobeIcon for the settings toggle
const LockIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>;
const GlobeIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>;
export default FolderDetail;