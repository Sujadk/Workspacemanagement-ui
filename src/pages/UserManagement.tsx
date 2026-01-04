import React, { useState } from 'react';
import { UsersIcon, PlusIcon, SearchIcon, FilterIcon, UserPlusIcon, ShieldIcon, UserIcon, MailIcon } from 'lucide-react';
const UserManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('members');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const users = [{
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Owner',
    avatar: 'JD',
    folders: 'All',
    lastActive: '2 hours ago'
  }, {
    id: '2',
    name: 'Alice Smith',
    email: 'alice@example.com',
    role: 'Admin',
    avatar: 'AS',
    folders: 'All',
    lastActive: '1 day ago'
  }, {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Member',
    avatar: 'BJ',
    folders: '2 folders',
    lastActive: '3 days ago'
  }, {
    id: '4',
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    role: 'Member',
    avatar: 'CD',
    folders: '1 folder',
    lastActive: '5 hours ago'
  }, {
    id: '5',
    name: 'Dana Smith',
    email: 'dana@example.com',
    role: 'Member',
    avatar: 'DS',
    folders: '3 folders',
    lastActive: 'Just now'
  }, {
    id: '6',
    name: 'Eve Johnson',
    email: 'eve@example.com',
    role: 'Member',
    avatar: 'EJ',
    folders: '2 folders',
    lastActive: '2 days ago'
  }, {
    id: '7',
    name: 'Frank White',
    email: 'frank@example.com',
    role: 'Admin',
    avatar: 'FW',
    folders: 'All',
    lastActive: '1 week ago'
  }, {
    id: '8',
    name: 'Grace Lee',
    email: 'grace@example.com',
    role: 'Member',
    avatar: 'GL',
    folders: '1 folder',
    lastActive: '3 hours ago'
  }];
  const pendingInvites = [{
    id: '1',
    email: 'helen@example.com',
    role: 'Member',
    folders: '2 folders',
    sentAt: '2 days ago',
    sentBy: 'John Doe'
  }, {
    id: '2',
    email: 'ivan@example.com',
    role: 'Admin',
    folders: 'All',
    sentAt: '1 week ago',
    sentBy: 'Alice Smith'
  }];
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700" onClick={() => setInviteModalOpen(true)}>
          <UserPlusIcon className="h-4 w-4 mr-2" />
          Invite User
        </button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'members' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('members')}>
              Members ({users.length})
            </button>
            <button className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'invites' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('invites')}>
              Pending Invites ({pendingInvites.length})
            </button>
          </nav>
        </div>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0 mb-6">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="h-4 w-4 text-gray-400" />
              </span>
              <input type="text" placeholder={activeTab === 'members' ? 'Search members...' : 'Search invites...'} className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-64" />
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
                <FilterIcon className="h-4 w-4 mr-2 text-gray-500" />
                <span>Filter</span>
              </button>
              <select className="border rounded-md p-2 text-sm">
                <option>Sort by: Name</option>
                <option>Sort by: Role</option>
                <option>Sort by: Last Active</option>
              </select>
            </div>
          </div>
          {activeTab === 'members' && <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Folder Access
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Active
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map(user => <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-medium text-gray-700">
                            {user.avatar}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {user.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'Owner' ? 'bg-purple-100 text-purple-800' : user.role === 'Admin' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.folders}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.lastActive}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900 mr-4">
                          Edit
                        </button>
                        {user.role !== 'Owner' && <button className="text-red-600 hover:text-red-900">
                            Remove
                          </button>}
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>}
          {activeTab === 'invites' && <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Folder Access
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sent
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      By
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingInvites.map(invite => <tr key={invite.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                            <MailIcon className="h-4 w-4 text-gray-500" />
                          </div>
                          <div className="ml-3 text-sm text-gray-900">
                            {invite.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${invite.role === 'Admin' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                          {invite.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {invite.folders}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {invite.sentAt}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {invite.sentBy}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900 mr-4">
                          Resend
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          Revoke
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          About Workspace Roles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center mb-2">
              <div className="p-2 rounded-full bg-purple-100">
                <ShieldIcon className="h-5 w-5 text-purple-700" />
              </div>
              <h3 className="ml-2 font-medium text-gray-900">Owner</h3>
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-2">
              <li>• Full control over workspace</li>
              <li>• Manage billing and subscription</li>
              <li>• Add/remove users</li>
              <li>• Access all folders and studies</li>
              <li>• Transfer ownership</li>
            </ul>
          </div>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center mb-2">
              <div className="p-2 rounded-full bg-blue-100">
                <UserIcon className="h-5 w-5 text-blue-700" />
              </div>
              <h3 className="ml-2 font-medium text-gray-900">Admin</h3>
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-2">
              <li>• Add/remove users</li>
              <li>• View billing information</li>
              <li>• Access all folders and studies</li>
              <li>• Create new folders</li>
              <li>• Manage folder permissions</li>
            </ul>
          </div>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center mb-2">
              <div className="p-2 rounded-full bg-green-100">
                <UsersIcon className="h-5 w-5 text-green-700" />
              </div>
              <h3 className="ml-2 font-medium text-gray-900">Member</h3>
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-2">
              <li>• Access to assigned folders</li>
              <li>• Create studies in accessible folders</li>
              <li>• View and analyze results</li>
              <li>• Limited to specific folder roles</li>
              <li>• Cannot manage billing or users</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Invite User Modal */}
      {inviteModalOpen && <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10">
                    <UserPlusIcon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      Invite User
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Send an invitation to join your workspace. You can set
                        their role and folder access.
                      </p>
                    </div>
                    <div className="mt-4 space-y-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                          Email Address
                        </label>
                        <input type="email" id="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="user@example.com" />
                      </div>
                      <div>
                        <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                          Role
                        </label>
                        <select id="role" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                          <option>Member</option>
                          <option>Admin</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="folders" className="block text-sm font-medium text-gray-700">
                          Folder Access
                        </label>
                        <select id="folders" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                          <option>All folders (Workspace access)</option>
                          <option>Selected folders only</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                          Personal Message (Optional)
                        </label>
                        <textarea id="message" rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Add a personal message to the invitation email..."></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm">
                  Send Invitation
                </button>
                <button type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm" onClick={() => setInviteModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
};
export default UserManagement;