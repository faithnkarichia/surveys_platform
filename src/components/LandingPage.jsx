import { BarChart3,Users,CheckSquare,MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import React from "react";
export default function LandingPage(){
  const navigate=useNavigate()

     const features = [
    {
      icon: <BarChart3 className="h-12 w-12 text-indigo-600" />,
      title: "Easy Survey Creation",
      description: "Create surveys in minutes with our intuitive drag-and-drop interface."
    },
    {
      icon: <Users className="h-12 w-12 text-indigo-600" />,
      title: "Reach Your Audience",
      description: "Share your surveys via link, email, or embed them on your website."
    },
    {
      icon: <CheckSquare className="h-12 w-12 text-indigo-600" />,
      title: "Multiple Question Types",
      description: "Use text inputs, multiple choice, checkboxes, and more."
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-indigo-600" />,
      title: "Real-time Analytics",
      description: "Get instant insights with beautiful charts and graphs."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      content: "Feedback Funnel has revolutionized how we collect customer feedback. Highly recommended!",
      avatar: "SJ"
    },
    {
      name: "Michael Chen",
      role: "HR Director",
      content: "The employee satisfaction surveys we create with this platform have given us valuable insights.",
      avatar: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Specialist",
      content: "Simple, powerful, and exactly what we needed for our market research.",
      avatar: "ER"
    }
  ];
    return(
         <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-red-400" />
              <span className="ml-2 text-xl font-semibold text-gray-900">Feedback Funnel</span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={()=>navigate("/login")}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Login
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="bg-red-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
              Collect Feedback That Matters
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
              Create beautiful surveys, gather responses, and gain valuable insights with Feedback Funnel.
            </p>
            <div className="mt-10">
              <button 
                // onClick={() => onNavigate('signup')}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-indigo-700"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything You Need for Effective Surveys
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Powerful features designed to help you create, distribute, and analyze surveys.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="mt-4 text-lg font-medium text-gray-900 text-center">{feature.title}</h3>
                <p className="mt-2 text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Trusted by Thousands
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Join over 10,000+ users who rely on Feedback Funnel for their survey needs.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
                <div className="mt-4 flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-indigo-600 font-medium">{testimonial.avatar}</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center">
                <BarChart3 className="h-6 w-6 text-indigo-400" />
                <span className="ml-2 text-lg font-semibold">Feedback Funnel</span>
              </div>
              <p className="mt-4 text-gray-400">
                Collect feedback that drives meaningful change.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Product</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Features</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Pricing</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Templates</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-base text-gray-300 hover:text-white">About</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">API Docs</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
            <p className="text-base text-gray-400">&copy; 2023 Feedback Funnel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
    )
}