import React from 'react';
import { FolderIcon, ClipboardIcon, UsersIcon, CreditCardIcon, TrendingUpIcon, CalendarIcon } from 'lucide-react';
const Dashboard: React.FC = () => {
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          New Study
        </button>
      </div>
      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Studies" value="24" icon={<ClipboardIcon className="h-6 w-6" />} change="+3 this week" color="bg-blue-500" />
        <StatCard title="Active Folders" value="8" icon={<FolderIcon className="h-6 w-6" />} change="2 new folders" color="bg-green-500" />
        <StatCard title="Team Members" value="12" icon={<UsersIcon className="h-6 w-6" />} change="+2 pending invites" color="bg-purple-500" />
        <StatCard title="Credits Used" value="1,450" icon={<CreditCardIcon className="h-6 w-6" />} change="550 remaining" color="bg-amber-500" />
      </div>
      {/* Recent activity and upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              Recent Activity
            </h2>
            <button className="text-indigo-600 text-sm hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-4">
            <ActivityItem title="Brand Awareness Survey" description="Survey completed with 150 responses" time="2 hours ago" icon={<TrendingUpIcon className="h-5 w-5 text-green-500" />} />
            <ActivityItem title="Product UX Folder" description="Charlie added 2 new members" time="Yesterday" icon={<UsersIcon className="h-5 w-5 text-blue-500" />} />
            <ActivityItem title="Feature Feedback Roundtable" description="Study scheduled for next week" time="2 days ago" icon={<CalendarIcon className="h-5 w-5 text-purple-500" />} />
            <ActivityItem title="Usability Test" description="Dana updated study parameters" time="3 days ago" icon={<ClipboardIcon className="h-5 w-5 text-amber-500" />} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              Recent Folders
            </h2>
            <button className="text-indigo-600 text-sm hover:underline">
              View all folders
            </button>
          </div>
          <div className="space-y-3">
            <FolderItem name="Brand Insights" studies={4} members={2} color="bg-pink-100" />
            <FolderItem name="Product UX" studies={7} members={3} color="bg-blue-100" />
            <FolderItem name="Marketing Campaigns" studies={3} members={5} color="bg-green-100" />
            <FolderItem name="Customer Feedback" studies={10} members={2} color="bg-purple-100" />
          </div>
        </div>
      </div>
      {/* Credit usage chart - simplified */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-gray-900">
            Credit Usage by Folder
          </h2>
          <select className="border rounded-md p-2 text-sm">
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
        </div>
        <div className="h-64 flex items-end space-x-4 mt-8 px-4">
          <ChartBar label="Brand Insights" value={35} color="bg-pink-500" />
          <ChartBar label="Product UX" value={65} color="bg-blue-500" />
          <ChartBar label="Marketing" value={45} color="bg-green-500" />
          <ChartBar label="Customer Feedback" value={25} color="bg-purple-500" />
          <ChartBar label="User Testing" value={50} color="bg-amber-500" />
        </div>
      </div>
    </div>;
};
interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change: string;
  color: string;
}
const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  color
}) => {
  return <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`${color} p-3 rounded-lg`}>{icon}</div>
        <div className="ml-4">
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{change}</p>
        </div>
      </div>
    </div>;
};
interface ActivityItemProps {
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
}
const ActivityItem: React.FC<ActivityItemProps> = ({
  title,
  description,
  time,
  icon
}) => {
  return <div className="flex items-start">
      <div className="bg-gray-100 p-2 rounded-lg">{icon}</div>
      <div className="ml-4">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
    </div>;
};
interface FolderItemProps {
  name: string;
  studies: number;
  members: number;
  color: string;
}
const FolderItem: React.FC<FolderItemProps> = ({
  name,
  studies,
  members,
  color
}) => {
  return <div className="flex items-center p-3 hover:bg-gray-50 rounded-md cursor-pointer">
      <div className={`${color} p-2 rounded-lg`}>
        <FolderIcon className="h-5 w-5 text-gray-700" />
      </div>
      <div className="ml-3 flex-1">
        <p className="font-medium text-gray-900">{name}</p>
        <p className="text-xs text-gray-500">
          {studies} studies · {members} members
        </p>
      </div>
      <button className="text-gray-400 hover:text-gray-600">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </div>;
};
interface ChartBarProps {
  label: string;
  value: number;
  color: string;
}
const ChartBar: React.FC<ChartBarProps> = ({
  label,
  value,
  color
}) => {
  return <div className="flex flex-col items-center flex-1">
      <div className="w-full relative">
        <div className={`${color} w-full rounded-t-md`} style={{
        height: `${value * 2}px`
      }}></div>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">{label}</p>
      <p className="text-xs font-medium">{value}%</p>
    </div>;
};
export default Dashboard;