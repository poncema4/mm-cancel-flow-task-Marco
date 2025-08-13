'use client';

import React from 'react';
import Link from 'next/link';

const NoJobPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Modal box - centered on page */}
      <div className="max-w-6xl w-full bg-white p-8 rounded-3xl shadow-md">
        
        {/* Header with back button and close */}
        <div className="flex items-center justify-between mb-8">
          {/* Back button */}
          <Link 
            href="/cancelpage"
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>

          {/* Close button */}
          <Link 
            href="/"
            className="text-gray-500 hover:text-gray-700 p-2"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Link>
        </div>

        {/* Main content */}
        <div className="flex flex-col lg:flex-row items-start space-y-8 lg:space-y-0 lg:space-x-12">
          
          {/* Left section - Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              We're here to help you keep going! 💪
            </h1>
            
            <div className="space-y-6 mb-8">
              <p className="text-lg text-gray-700">
                Don't worry, finding the right job takes time. Let us know how we can support you better.
              </p>
              
              <p className="text-lg text-gray-700">
                Would you like us to:
              </p>
            </div>

            <div className="space-y-4">
              <button className="w-full max-w-md py-4 border-2 border-blue-600 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-lg font-medium">
                Help with visa support
              </button>
              
              <button className="w-full max-w-md py-4 border-2 border-gray-300 bg-white text-gray-700 rounded-lg hover:border-gray-400 transition text-lg font-medium">
                Provide more job opportunities
              </button>
              
              <button className="w-full max-w-md py-4 border-2 border-gray-300 bg-white text-gray-700 rounded-lg hover:border-gray-400 transition text-lg font-medium">
                Give feedback on our service
              </button>
            </div>
          </div>

          {/* Right section - Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <img
              src="/empire-state-compressed.jpg"
              alt="Support illustration"
              className="w-full lg:w-auto h-64 lg:h-80 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoJobPage;
