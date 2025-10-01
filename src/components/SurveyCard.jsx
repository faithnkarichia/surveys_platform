import { Smartphone,BarChart3,MoreVertical,Eye,Download,Edit,Trash2 } from "lucide-react"
import { useState } from "react"


export default function SurveyCard({survey, onView, onEdit, onDelete, onAnalytics, onExport}){
    console.log(survey

    )
    const [showMenu,setShowMenu]=useState(false)
    return(
        <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-indigo-600" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">{survey.title}</h3>
              <p className="text-sm text-gray-500">Created on {survey.createdAt}</p>
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full"
            >
              <MoreVertical className="h-5 w-5" />
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                <div className="py-1">
                  <button onClick={handleMobilePreview} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <Smartphone className="h-4 w-4 mr-2" />
                    Mobile Preview
                  </button>
                  <button onClick={onView} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <Eye className="h-4 w-4 mr-2" />
                    View Survey
                  </button>
                  <button onClick={onAnalytics} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </button>
                  <button onClick={onExport} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <Download className="h-4 w-4 mr-2" />
                    Export Responses
                  </button>
                  <button onClick={onEdit} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Survey
                  </button>
                  <button onClick={onDelete} className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Survey
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <p className="mt-4 text-gray-600">{survey.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            {survey.questions.length} questions
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {survey.responses.length} responses
          </span>
          {survey.template && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Template
            </span>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button onClick={onView} className="inline-flex justify-center items-center px-3 py-2 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </button>
          <button onClick={onAnalytics} className="inline-flex justify-center items-center px-3 py-2 border border-transparent text-xs font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
            <BarChart3 className="h-4 w-4 mr-1" />
            Analytics
          </button>
        </div>
      </div>
    </div>
    )
}