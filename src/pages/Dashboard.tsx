import { useNavigate } from "react-router-dom";
import { Users,LogOut, BarChart3,TrendingUp,Plus } from "lucide-react";
import { useState } from "react";
import SurveyCard from "../components/SurveyCard";
export default function Dashboard(){
    const navigate=useNavigate()
    const [showCreateForm,setShowCreateForm]=useState(false)
   const [showTemplates,setShowTemplates]=useState(false)
    // const [showCreateForm, setShowCreateForm] = useState(false);
//   const [showTemplates, setShowTemplates] = useState(false);
  const [editingSurvey, setEditingSurvey] = useState(null);
  const [analyticsSurvey, setAnalyticsSurvey] = useState(null);
    const [surveys, setSurveys] = useState([
    {
      id: '1',
      title: 'Moringa School Feedback',
      description: 'Gather feedback from students about their learning experience',
    //   createdBy: user.id,
      createdAt: '2023-10-15',
      isActive: true,
      responses: [
        { id: '1', surveyId: '1', submittedAt: '2023-10-16', answers: {} },
        { id: '2', surveyId: '1', submittedAt: '2023-10-17', answers: {} },
        { id: '3', surveyId: '1', submittedAt: '2023-10-18', answers: {} }
      ],
      questions: [
        {
          id: '1',
          type: 'multiple',
          question: 'How would you rate your overall experience?',
          options: ['Excellent', 'Good', 'Average', 'Poor'],
          required: true
        },
        {
          id: '2',
          type: 'text',
          question: 'What did you like most about the program?',
          required: true
        }
      ]
    },
    {
      id: '2',
      title: 'Product Satisfaction Survey',
      description: 'Measure customer satisfaction with our new product',
    //   createdBy: user.id,
      createdAt: '2023-10-10',
      isActive: true,
      responses: [
        { id: '1', surveyId: '2', submittedAt: '2023-10-11', answers: {} }
      ],
      questions: [
        {
          id: '1',
          type: 'multiple',
          question: 'How likely are you to recommend our product?',
          options: ['Very likely', 'Likely', 'Neutral', 'Unlikely', 'Very unlikely'],
          required: true
        }
      ]
    }
  ]);
  

  const handleViewSurvey=()=>{

  }
  const handleDeleteSurvey=()=>{

  }
  const handleEditSurvey=()=>{

  }
  const handleExportResponses=()=>{}
  const handleCreateFromTemplate=()=>{}

    return(
        <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">FF</span>
              </div>
              <span className="ml-2 text-xl font-semibold text-gray-900">Feedback Funnel</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{surveys.map((survey)=>survey.responses.length)} total responses</span>
              </div>
              <span className="text-gray-700">Welcome, 
                {/* {user.name} */}
                </span>
              <button 
                onClick={()=>navigate("/")}
                className="flex items-center text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Analytics Summary */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-indigo-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Surveys</p>
                  <p className="text-2xl font-bold text-gray-900">{surveys.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-emerald-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Active Surveys</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {/* {activeSurveys} */}
                    </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-violet-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Responses</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {/* {totalResponses} */}
                    </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Surveys</h1>
              <p className="mt-2 text-gray-600">Create and manage your surveys</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowTemplates(true)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Use Template
              </button>
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Survey
              </button>
            </div>
          </div>

          {/* Surveys Grid */}
          {surveys.length === 0 ? (
            <div className="text-center py-12">
              <div className="mx-auto h-24 w-24 text-gray-400">
                <Plus className="h-24 w-24" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No surveys</h3>
              <p className="mt-2 text-gray-600">Get started by creating your first survey.</p>
              <div className="mt-4 space-x-3">
                <button
                  onClick={() => setShowTemplates(true)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  Use Template
                </button>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Create Survey
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {surveys.map((survey) => (
                <SurveyCard
                  key={survey.id}
                  survey={survey}
                  onView={() => handleViewSurvey(survey.id)}
                  onEdit={() => setEditingSurvey(survey)}
                  onDelete={() => handleDeleteSurvey(survey.id)}
                  onAnalytics={() => setAnalyticsSurvey(survey)}
                  onExport={() => handleExportResponses(survey.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
   '   {/* {showTemplates && (
        <TemplateSelector
          onSelectTemplate={handleCreateFromTemplate}
          onCancel={() => setShowTemplates(false)}
          onCreateBlank={() => {
            setShowTemplates(false);
            setShowCreateForm(true);
          }}
        />
      )}' */}

      {/* {(showCreateForm || editingSurvey) && (
        <SurveyForm
          survey={editingSurvey || undefined}
          onSubmit={editingSurvey ? handleEditSurvey : handleCreateSurvey}
          onCancel={() => {
            setShowCreateForm(false);
            setEditingSurvey(null);
          }}
        />
      )} */}

      {/* {analyticsSurvey && (
        <AnalyticsModal
          survey={analyticsSurvey}
          onClose={() => setAnalyticsSurvey(null)}
        />
      )} */}
    </div>
    )
}