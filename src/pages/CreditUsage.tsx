import React, { useState } from 'react';
import { CreditCardIcon, DownloadIcon, FilterIcon, FolderIcon, ClipboardIcon, UsersIcon } from 'lucide-react';
const CreditUsage: React.FC = () => {
  const [dateRange, setDateRange] = useState('30');
  const creditData = {
    totalCredits: 2000,
    used: 1450,
    remaining: 550,
    nextRenewal: 'Oct 15, 2023',
    usage: {
      byFolder: [{
        name: 'Brand Insights',
        credits: 380,
        color: 'bg-pink-500'
      }, {
        name: 'Product UX',
        credits: 555,
        color: 'bg-blue-500'
      }, {
        name: 'Marketing Campaigns',
        credits: 210,
        color: 'bg-green-500'
      }, {
        name: 'Customer Feedback',
        credits: 240,
        color: 'bg-purple-500'
      }, {
        name: 'User Testing',
        credits: 65,
        color: 'bg-amber-500'
      }],
      byStudyType: [{
        type: 'Surveys',
        credits: 620,
        color: 'bg-indigo-500'
      }, {
        type: 'Interviews',
        credits: 750,
        color: 'bg-emerald-500'
      }, {
        type: 'Focus Groups',
        credits: 80,
        color: 'bg-orange-500'
      }],
      byMonth: [{
        month: 'May',
        credits: 180
      }, {
        month: 'Jun',
        credits: 240
      }, {
        month: 'Jul',
        credits: 320
      }, {
        month: 'Aug',
        credits: 410
      }, {
        month: 'Sep',
        credits: 300
      }]
    },
    history: [{
      id: '1',
      date: 'Sep 25, 2023',
      study: 'Dashboard UX Survey',
      folder: 'Product UX',
      type: 'Survey',
      credits: 150
    }, {
      id: '2',
      date: 'Sep 22, 2023',
      study: 'Brand Awareness Survey',
      folder: 'Brand Insights',
      type: 'Survey',
      credits: 200
    }, {
      id: '3',
      date: 'Sep 20, 2023',
      study: 'Usability Test',
      folder: 'Product UX',
      type: 'Interview',
      credits: 120
    }, {
      id: '4',
      date: 'Sep 18, 2023',
      study: 'Interview with Gen Z Panel',
      folder: 'Brand Insights',
      type: 'Interview',
      credits: 150
    }, {
      id: '5',
      date: 'Sep 15, 2023',
      study: 'Feature Feedback Roundtable',
      folder: 'Product UX',
      type: 'Focus Group',
      credits: 80
    }, {
      id: '6',
      date: 'Sep 10, 2023',
      study: 'Customer Satisfaction Survey',
      folder: 'Customer Feedback',
      type: 'Survey',
      credits: 120
    }, {
      id: '7',
      date: 'Sep 5, 2023',
      study: 'Competitor Analysis',
      folder: 'User Testing',
      type: 'Research',
      credits: 50
    }, {
      id: '8',
      date: 'Sep 2, 2023',
      study: 'Marketing Campaign Feedback',
      folder: 'Marketing Campaigns',
      type: 'Survey',
      credits: 100
    }]
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Credit Usage</h1>
        <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
          <DownloadIcon className="h-4 w-4 mr-2 text-gray-500" />
          Export Report
        </button>
      </div>
      {/* Credit summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="p-3 rounded-lg bg-indigo-100">
              <CreditCardIcon className="h-8 w-8 text-indigo-600" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-medium text-gray-900">
                Workspace Credits
              </h2>
              <p className="text-gray-500">Current billing cycle</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold text-gray-900">
                {creditData.totalCredits}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">Used</p>
              <p className="text-xl font-bold text-indigo-600">
                {creditData.used}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">Remaining</p>
              <p className="text-xl font-bold text-green-600">
                {creditData.remaining}
              </p>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-gray-500">Next renewal</p>
            <p className="text-md font-medium">{creditData.nextRenewal}</p>
          </div>
        </div>
        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full" style={{
            width: `${creditData.used / creditData.totalCredits * 100}%`
          }}></div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>0</span>
            <span>{creditData.totalCredits}</span>
          </div>
        </div>
      </div>
      {/* Usage filters */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Usage Breakdown</h2>
        </div>
        <div className="flex space-x-3">
          <div>
            <select className="border rounded-md p-2 text-sm" value={dateRange} onChange={e => setDateRange(e.target.value)}>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="180">Last 6 months</option>
              <option value="365">Last year</option>
            </select>
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
            <FilterIcon className="h-4 w-4 mr-2 text-gray-500" />
            <span>Filter</span>
          </button>
        </div>
      </div>
      {/* Usage charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md font-medium text-gray-900 mb-4">
            Credits by Folder
          </h3>
          <div className="h-64 flex flex-col justify-center">
            <div className="space-y-4">
              {creditData.usage.byFolder.map(folder => <div key={folder.name} className="flex items-center">
                  <div className="w-32 text-sm truncate">{folder.name}</div>
                  <div className="flex-1 mx-2">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className={`${folder.color} h-2.5 rounded-full`} style={{
                    width: `${folder.credits / creditData.used * 100}%`
                  }}></div>
                    </div>
                  </div>
                  <div className="w-16 text-right text-sm font-medium">
                    {folder.credits}
                  </div>
                  <div className="w-16 text-right text-xs text-gray-500">
                    {Math.round(folder.credits / creditData.used * 100)}%
                  </div>
                </div>)}
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md font-medium text-gray-900 mb-4">
            Credits by Study Type
          </h3>
          <div className="h-64 flex items-center justify-center">
            <div className="relative w-48 h-48">
              {/* Simplified pie chart */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {creditData.usage.byStudyType.reduce((acc, item, index) => {
                const total = creditData.usage.byStudyType.reduce((sum, i) => sum + i.credits, 0);
                const startAngle = acc.endAngle;
                const angle = item.credits / total * 360;
                const endAngle = startAngle + angle;
                // Convert angles to radians for SVG path
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (endAngle - 90) * Math.PI / 180;
                const x1 = 50 + 50 * Math.cos(startRad);
                const y1 = 50 + 50 * Math.sin(startRad);
                const x2 = 50 + 50 * Math.cos(endRad);
                const y2 = 50 + 50 * Math.sin(endRad);
                // Determine if the arc should be drawn as a large arc
                const largeArcFlag = angle > 180 ? 1 : 0;
                const pathData = [`M 50 50`, `L ${x1} ${y1}`, `A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2}`, `Z`].join(' ');
                acc.paths.push(<path key={index} d={pathData} fill={item.color.replace('bg-', 'fill-')} className={item.color.replace('bg-', 'fill-')} />);
                acc.endAngle = endAngle;
                return acc;
              }, {
                paths: [],
                endAngle: 0
              }).paths}
                <circle cx="50" cy="50" r="25" fill="white" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {creditData.used}
                  </p>
                  <p className="text-xs text-gray-500">Total Credits</p>
                </div>
              </div>
            </div>
            <div className="ml-6">
              {creditData.usage.byStudyType.map(item => <div key={item.type} className="flex items-center mb-2">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-2`}></div>
                  <div className="text-sm">{item.type}</div>
                  <div className="ml-2 text-sm font-medium">{item.credits}</div>
                  <div className="ml-2 text-xs text-gray-500">
                    ({Math.round(item.credits / creditData.used * 100)}%)
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
      {/* Monthly trend */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-md font-medium text-gray-900 mb-4">
          Monthly Credit Usage
        </h3>
        <div className="h-64 flex items-end space-x-8 px-4">
          {creditData.usage.byMonth.map(month => <div key={month.month} className="flex-1 flex flex-col items-center">
              <div className="w-full bg-indigo-500 rounded-t-md" style={{
            height: `${month.credits / 5}px`
          }}></div>
              <p className="mt-2 text-sm text-gray-500">{month.month}</p>
              <p className="font-medium">{month.credits}</p>
            </div>)}
        </div>
      </div>
      {/* Usage history */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-gray-900">
            Credit Usage History
          </h2>
          <div className="relative">
            <input type="text" placeholder="Search history..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64" />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3">
              <SearchIcon className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Study
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Folder
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Credits
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {creditData.history.map(item => <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <ClipboardIcon className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">
                        {item.study}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FolderIcon className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-500">
                        {item.folder}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.type === 'Survey' ? 'bg-blue-100 text-blue-800' : item.type === 'Interview' ? 'bg-green-100 text-green-800' : item.type === 'Focus Group' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                    {item.credits}
                  </td>
                </tr>)}
            </tbody>
          </table>
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Previous
              </button>
              <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to{' '}
                  <span className="font-medium">8</span> of{' '}
                  <span className="font-medium">24</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Previous</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-indigo-50 text-sm font-medium text-indigo-600">
                    1
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    2
                  </button>
                  <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    3
                  </button>
                  <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Next</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
// SearchIcon component for the search input
const SearchIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>;
export default CreditUsage;