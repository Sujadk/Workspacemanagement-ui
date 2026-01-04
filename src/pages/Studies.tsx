import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardIcon, PlusIcon, SearchIcon, FilterIcon, FolderIcon } from 'lucide-react';
const Studies: React.FC = () => {
  const [view, setView] = useState<'all' | 'active' | 'completed' | 'draft'>('all');
  const studies = [{
    id: '1',
    name: 'Usability Test',
    folder: {
      id: '2',
      name: 'Product UX',
      color: 'bg-blue-100'
    },
    type: 'Interview',
    participants: 12,
    status: 'Completed',
    lastUpdated: '2 days ago',
    creditUsage: 120
  }, {
    id: '2',
    name: 'Feature Feedback Roundtable',
    folder: {
      id: '2',
      name: 'Product UX',
      color: 'bg-blue-100'
    },
    type: 'Focus Group',
    participants: 8,
    status: 'Scheduled',
    lastUpdated: '1 day ago',
    creditUsage: 80
  }, {
    id: '3',
    name: 'Dashboard UX Survey',
    folder: {
      id: '2',
      name: 'Product UX',
      color: 'bg-blue-100'
    },
    type: 'Survey',
    participants: 150,
    status: 'Active',
    lastUpdated: '12 hours ago',
    creditUsage: 150
  }, {
    id: '4',
    name: 'Brand Awareness Survey',
    folder: {
      id: '1',
      name: 'Brand Insights',
      color: 'bg-pink-100'
    },
    type: 'Survey',
    participants: 200,
    status: 'Completed',
    lastUpdated: '3 days ago',
    creditUsage: 200
  }, {
    id: '5',
    name: 'Interview with Gen Z Panel',
    folder: {
      id: '1',
      name: 'Brand Insights',
      color: 'bg-pink-100'
    },
    type: 'Interview',
    participants: 15,
    status: 'Active',
    lastUpdated: '1 day ago',
    creditUsage: 150
  }, {
    id: '6',
    name: 'Mobile App Testing',
    folder: {
      id: '2',
      name: 'Product UX',
      color: 'bg-blue-100'
    },
    type: 'Interview',
    participants: 0,
    status: 'Draft',
    lastUpdated: '3 days ago',
    creditUsage: 0
  }, {
    id: '7',
    name: 'Competitive Analysis',
    folder: {
      id: '5',
      name: 'Competitor Analysis',
      color: 'bg-amber-100'
    },
    type: 'Research',
    participants: 0,
    status: 'Draft',
    lastUpdated: '4 days ago',
    creditUsage: 0
  }, {
    id: '8',
    name: 'User Persona Validation',
    folder: {
      id: '6',
      name: 'User Testing',
      color: 'bg-indigo-100'
    },
    type: 'Interview',
    participants: 8,
    status: 'Completed',
    lastUpdated: '2 weeks ago',
    creditUsage: 80
  }];
  const filteredStudies = view === 'all' ? studies : studies.filter(study => {
    if (view === 'active') return ['Active', 'Scheduled', 'In Progress'].includes(study.status);
    if (view === 'completed') return study.status === 'Completed';
    if (view === 'draft') return study.status === 'Draft';
    return true;
  });
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Studies</h1>
        <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          New Study
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
        <div className="flex">
          <button className={`px-4 py-2 text-sm font-medium rounded-l-md ${view === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b border-l'}`} onClick={() => setView('all')}>
            All
          </button>
          <button className={`px-4 py-2 text-sm font-medium ${view === 'active' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b'}`} onClick={() => setView('active')}>
            Active
          </button>
          <button className={`px-4 py-2 text-sm font-medium ${view === 'completed' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b'}`} onClick={() => setView('completed')}>
            Completed
          </button>
          <button className={`px-4 py-2 text-sm font-medium rounded-r-md ${view === 'draft' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border-t border-b border-r'}`} onClick={() => setView('draft')}>
            Draft
          </button>
        </div>
        <div className="flex space-x-3">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <SearchIcon className="h-4 w-4 text-gray-400" />
            </span>
            <input type="text" placeholder="Search studies..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-64" />
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
            <FilterIcon className="h-4 w-4 mr-2 text-gray-500" />
            <span>Filter</span>
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Folder
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Participants
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Credits Used
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Updated
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredStudies.map(study => <tr key={study.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link to={`/studies/${study.id}`} className="text-indigo-600 hover:text-indigo-900 font-medium">
                    {study.name}
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link to={`/folders/${study.folder.id}`} className="flex items-center">
                    <div className={`${study.folder.color} p-1 rounded-md`}>
                      <FolderIcon className="h-4 w-4 text-gray-700" />
                    </div>
                    <span className="ml-2 text-sm text-gray-500">
                      {study.folder.name}
                    </span>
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
              </tr>)}
          </tbody>
        </table>
      </div>
      {filteredStudies.length === 0 && <div className="text-center py-12">
          <ClipboardIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No studies found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {view === 'all' ? 'Get started by creating a new study.' : `You don't have any ${view} studies.`}
          </p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
              <PlusIcon className="h-5 w-5 mr-2" />
              New Study
            </button>
          </div>
        </div>}
    </div>;
};
export default Studies;