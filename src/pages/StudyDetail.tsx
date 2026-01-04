import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ClipboardIcon,
  ChevronLeftIcon,
  FolderIcon,
  UsersIcon,
  BarChartIcon,
  MessageSquareIcon,
  SettingsIcon,
  PlayIcon,
  PauseIcon,
  CreditCardIcon,
  SearchIcon,
  FilterIcon,
} from "lucide-react";
const StudyDetail: React.FC = () => {
  const { studyId } = useParams<{
    studyId: string;
  }>();
  const [activeTab, setActiveTab] = useState("overview");
  // Mock data for the current study
  const study = {
    id: studyId,
    name: "Dashboard UX Survey",
    description: "Survey to collect user feedback on the new dashboard design",
    type: "Survey",
    status: "Active",
    folder: {
      id: "2",
      name: "Product UX",
      color: "bg-blue-100",
    },
    participants: {
      total: 150,
      completed: 87,
      inProgress: 23,
      target: 200,
    },
    creditUsage: {
      used: 150,
      estimated: 200,
    },
    lastUpdated: "12 hours ago",
    createdAt: "2023-09-15",
    createdBy: "Dana Smith",
    questions: [
      "How satisfied are you with the new dashboard layout?",
      "How easy is it to find the information you need?",
      "What features would you like to see added to the dashboard?",
      "How would you rate the visual design of the dashboard?",
      "How likely are you to recommend our product to others?",
    ],
    responses: [
      {
        id: "1",
        participant: "User #1032",
        completedAt: "2023-09-17 14:23",
        highlights: "Found navigation confusing, liked the data visualization",
      },
      {
        id: "2",
        participant: "User #845",
        completedAt: "2023-09-17 10:05",
        highlights:
          "Suggested adding customizable widgets, very satisfied overall",
      },
      {
        id: "3",
        participant: "User #1156",
        completedAt: "2023-09-16 16:42",
        highlights:
          "Rated visual design highly, requested better mobile support",
      },
    ],
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <Link to="/studies" className="flex items-center hover:text-gray-700">
          <ChevronLeftIcon className="h-4 w-4 mr-1" />
          Back to studies
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center mb-2">
                <ClipboardIcon className="h-6 w-6 text-indigo-600 mr-2" />
                <h1 className="text-2xl font-bold text-gray-900">
                  {study.name}
                </h1>
                <span
                  className={`ml-3 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    study.status === "Completed"
                      ? "bg-green-100 text-green-800"
                      : study.status === "Active"
                      ? "bg-blue-100 text-blue-800"
                      : study.status === "Scheduled"
                      ? "bg-purple-100 text-purple-800"
                      : study.status === "Draft"
                      ? "bg-gray-100 text-gray-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {study.status}
                </span>
              </div>
              <p className="text-gray-600">{study.description}</p>
              <div className="flex items-center mt-3 text-sm text-gray-500">
                <div className="flex items-center mr-4">
                  <Link
                    to={`/folders/${study.folder.id}`}
                    className="flex items-center text-gray-500 hover:text-gray-700"
                  >
                    <div className={`${study.folder.color} p-1 rounded-md`}>
                      <FolderIcon className="h-4 w-4 text-gray-700" />
                    </div>
                    <span className="ml-1.5">{study.folder.name}</span>
                  </Link>
                </div>
                <div className="flex items-center mr-4">
                  <span className="mr-1">Created:</span>
                  <time dateTime={study.createdAt}>{study.createdAt}</time>
                </div>
                <div className="flex items-center">
                  <span className="mr-1">By:</span>
                  <span>{study.createdBy}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              {study.status === "Active" ? (
                <button className="flex items-center px-3 py-1.5 border border-gray-300 rounded-md bg-white hover:bg-gray-50 mr-2">
                  <PauseIcon className="h-4 w-4 mr-1.5 text-gray-500" />
                  <span>Pause</span>
                </button>
              ) : study.status === "Draft" || study.status === "Scheduled" ? (
                <button className="flex items-center px-3 py-1.5 border border-gray-300 rounded-md bg-white hover:bg-gray-50 mr-2">
                  <PlayIcon className="h-4 w-4 mr-1.5 text-gray-500" />
                  <span>Start</span>
                </button>
              ) : null}
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <svg
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === "responses"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
              onClick={() => setActiveTab("responses")}
            >
              Responses
            </button>
            <button
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === "analysis"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
              onClick={() => setActiveTab("analysis")}
            >
              Analysis
            </button>
            <button
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === "settings"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
              onClick={() => setActiveTab("settings")}
            >
              Settings
            </button>
          </nav>
        </div>
        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Summary cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="p-2 rounded-md bg-blue-100">
                      <UsersIcon className="h-5 w-5 text-blue-700" />
                    </div>
                    <h3 className="ml-3 text-lg font-medium text-gray-900">
                      Participants
                    </h3>
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Progress</span>
                      <span className="text-sm font-medium text-gray-900">
                        {study.participants.completed}/
                        {study.participants.target}
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full"
                        style={{
                          width: `${
                            (study.participants.completed /
                              study.participants.target) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Completed</p>
                        <p className="text-xl font-bold text-gray-900">
                          {study.participants.completed}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">In Progress</p>
                        <p className="text-xl font-bold text-gray-900">
                          {study.participants.inProgress}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="p-2 rounded-md bg-amber-100">
                      <CreditCardIcon className="h-5 w-5 text-amber-700" />
                    </div>
                    <h3 className="ml-3 text-lg font-medium text-gray-900">
                      Credits
                    </h3>
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Usage</span>
                      <span className="text-sm font-medium text-gray-900">
                        {study.creditUsage.used}/{study.creditUsage.estimated}
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-amber-500 h-2.5 rounded-full"
                        style={{
                          width: `${
                            (study.creditUsage.used /
                              study.creditUsage.estimated) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-gray-500">Estimated total</p>
                      <p className="text-xl font-bold text-gray-900">
                        {study.creditUsage.estimated}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Based on target participation
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="p-2 rounded-md bg-green-100">
                      <BarChartIcon className="h-5 w-5 text-green-700" />
                    </div>
                    <h3 className="ml-3 text-lg font-medium text-gray-900">
                      Key Metrics
                    </h3>
                  </div>
                  <div className="mt-6 space-y-4">
                    <div>
                      <p className="text-sm text-gray-500">Completion Rate</p>
                      <p className="text-xl font-bold text-gray-900">92%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        Avg. Completion Time
                      </p>
                      <p className="text-xl font-bold text-gray-900">4m 32s</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Response Quality</p>
                      <div className="flex items-center">
                        <span className="text-xl font-bold text-gray-900 mr-2">
                          High
                        </span>
                        <div className="flex">
                          {[1, 2, 3, 4].map((star) => (
                            <svg
                              key={star}
                              className="w-4 h-4 text-yellow-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <svg
                            className="w-4 h-4 text-gray-300"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Questions preview */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Study Questions
                </h3>
                <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
                  {study.questions.map((question, index) => (
                    <div key={index} className="p-4 flex items-start">
                      <span className="flex-shrink-0 bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        Q{index + 1}
                      </span>
                      <p className="ml-3 text-gray-700">{question}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Recent responses */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Recent Responses
                  </h3>
                  <button
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                    onClick={() => setActiveTab("responses")}
                  >
                    View all
                  </button>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
                  {study.responses.slice(0, 3).map((response) => (
                    <div key={response.id} className="p-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-medium text-gray-600">
                            {response.participant.charAt(0)}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">
                              {response.participant}
                            </p>
                            <p className="text-xs text-gray-500">
                              {response.completedAt}
                            </p>
                          </div>
                        </div>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800">
                          View details
                        </button>
                      </div>
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Highlights:</span>{" "}
                          {response.highlights}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === "responses" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-medium text-gray-900">
                    Study Responses
                  </h2>
                  <p className="text-sm text-gray-500">
                    {study.participants.completed} responses collected out of{" "}
                    {study.participants.target} target
                  </p>
                </div>
                <div className="flex space-x-3">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <SearchIcon className="h-4 w-4 text-gray-400" />
                    </span>
                    <input
                      type="text"
                      placeholder="Search responses..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64"
                    />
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
                        Participant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Completed At
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Duration
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Highlights
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {/* Expanded response list - more than just the 3 in the overview */}
                    {[
                      ...study.responses,
                      ...study.responses,
                      ...study.responses,
                    ].map((response, index) => (
                      <tr
                        key={`${response.id}-${index}`}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center font-medium text-gray-600">
                              {response.participant.charAt(0)}
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">
                                {response.participant}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {response.completedAt}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {/* Mocked duration */}
                          {Math.floor(Math.random() * 10) + 2}m{" "}
                          {Math.floor(Math.random() * 60)}s
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          {response.highlights}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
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
                        Showing <span className="font-medium">1</span> to{" "}
                        <span className="font-medium">10</span> of{" "}
                        <span className="font-medium">
                          {study.participants.completed}
                        </span>{" "}
                        results
                      </p>
                    </div>
                    <div>
                      <nav
                        className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                        aria-label="Pagination"
                      >
                        <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                          <span className="sr-only">Previous</span>
                          <svg
                            className="h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                          1
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-indigo-50 text-sm font-medium text-indigo-600 hover:bg-gray-50">
                          2
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                          3
                        </button>
                        <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                          ...
                        </span>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                          8
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                          9
                        </button>
                        <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                          <span className="sr-only">Next</span>
                          <svg
                            className="h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "analysis" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-medium text-gray-900">
                    Analysis & Insights
                  </h2>
                  <p className="text-sm text-gray-500">
                    Automated analysis of {study.participants.completed}{" "}
                    responses
                  </p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                  Generate Report
                </button>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <MessageSquareIcon className="h-5 w-5 text-indigo-600 mr-2" />
                  <h3 className="text-lg font-medium">Key Findings</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-indigo-50 rounded-md">
                    <p className="font-medium text-indigo-800">
                      Navigation Usability
                    </p>
                    <p className="text-gray-700 mt-1">
                      72% of users found the navigation intuitive, while 28%
                      reported some confusion with the sidebar menu
                      organization.
                    </p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-md">
                    <p className="font-medium text-indigo-800">
                      Feature Requests
                    </p>
                    <p className="text-gray-700 mt-1">
                      Most commonly requested features include customizable
                      widgets (43%), improved mobile support (38%), and dark
                      mode (27%).
                    </p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-md">
                    <p className="font-medium text-indigo-800">Visual Design</p>
                    <p className="text-gray-700 mt-1">
                      The visual design received high ratings (4.2/5 average),
                      with particular praise for the color scheme and data
                      visualizations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium mb-4">
                    Satisfaction Rating
                  </h3>
                  <div className="h-64 flex items-end space-x-4">
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-green-200"
                        style={{
                          height: "60%",
                        }}
                      ></div>
                      <p className="mt-2 text-sm text-gray-500">
                        Very Satisfied
                      </p>
                      <p className="font-medium">60%</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-green-100"
                        style={{
                          height: "25%",
                        }}
                      ></div>
                      <p className="mt-2 text-sm text-gray-500">Satisfied</p>
                      <p className="font-medium">25%</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gray-200"
                        style={{
                          height: "10%",
                        }}
                      ></div>
                      <p className="mt-2 text-sm text-gray-500">Neutral</p>
                      <p className="font-medium">10%</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-red-100"
                        style={{
                          height: "3%",
                        }}
                      ></div>
                      <p className="mt-2 text-sm text-gray-500">Unsatisfied</p>
                      <p className="font-medium">3%</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-red-200"
                        style={{
                          height: "2%",
                        }}
                      ></div>
                      <p className="mt-2 text-sm text-gray-500">
                        Very Unsatisfied
                      </p>
                      <p className="font-medium">2%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium mb-4">
                    Feature Importance
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">
                          Data Visualizations
                        </span>
                        <span className="text-sm font-medium">92%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{
                            width: "92%",
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">
                          Customizable Layout
                        </span>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{
                            width: "78%",
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">
                          Mobile Support
                        </span>
                        <span className="text-sm font-medium">65%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{
                            width: "65%",
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">
                          Export Functionality
                        </span>
                        <span className="text-sm font-medium">54%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{
                            width: "54%",
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Dark Mode</span>
                        <span className="text-sm font-medium">42%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{
                            width: "42%",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <svg
                      className="h-5 w-5 text-indigo-600 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    <h3 className="text-lg font-medium">Common Themes</h3>
                  </div>
                  <div>
                    <select className="border rounded-md p-2 text-sm">
                      <option>All responses</option>
                      <option>Positive feedback</option>
                      <option>Negative feedback</option>
                      <option>Suggestions</option>
                    </select>
                  </div>
                </div>
                <div className="overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Theme
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mentions
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Sentiment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Example Quote
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Navigation Structure
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          42
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            Mixed
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          "The sidebar categories make sense, but some items
                          feel buried in submenus."
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Data Visualization
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          38
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Positive
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          "The charts are beautiful and make it easy to
                          understand complex data at a glance."
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Mobile Experience
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          35
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                            Negative
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          "The dashboard feels cramped on my phone and some
                          features are hard to access."
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Customization
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          29
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            Suggestion
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          "Would love to be able to drag and drop widgets to
                          create my own layout."
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Loading Speed
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          24
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Positive
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-md truncate">
                          "The dashboard loads quickly even with lots of data -
                          impressive!"
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {activeTab === "settings" && (
            <div className="max-w-3xl space-y-8">
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Study Settings
                </h2>
                <div className="bg-white shadow rounded-md overflow-hidden divide-y divide-gray-200">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Basic Information
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Update the study name, description, and folder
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
                          Questions & Content
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Edit the questions, response options, and study flow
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
                          Participant Settings
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Target: {study.participants.target} participants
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
                          Distribution
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Manage how participants access this study
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                        Manage
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Export Data
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Download study responses and analysis
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                        Export
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-md font-medium text-gray-900">
                          Archive Study
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Archive this study. Archived studies can be restored
                          later.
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
                          Delete Study
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Permanently delete this study and all its data. This
                          action cannot be undone.
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-white border border-red-600 text-red-600 rounded-md hover:bg-red-50">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default StudyDetail;
