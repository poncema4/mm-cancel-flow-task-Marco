'use client';

import React from 'react';
import Link from 'next/link';
import { useJobContext } from '../../context/JobContext';

const JobFoundStep2 = () => {
  const { feedback, setFeedback } = useJobContext();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Modal box - centered on page, smaller size */}
      <div className="max-w-3xl w-full bg-white p-4 sm:p-6 rounded-3xl shadow-md">
        
                 {/* Header with navigation, title, and progress indicator */}
         <div className="mb-4 sm:mb-6">
           {/* Mobile: Stacked layout, Desktop: Side by side */}
           <div className="flex flex-col sm:flex-row items-center justify-between mb-4 space-y-3 sm:space-y-0">
             {/* Back button - top left */}
             <Link 
               href="/job-found"
               className="flex items-center text-gray-600 hover:text-gray-800 transition-colors order-1 sm:order-1"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
               </svg>
               <span className="text-sm sm:text-base">Back</span>
             </Link>

             {/* Centered title and step indicator */}
             <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 order-2">
               <h1 className="text-base sm:text-lg font-bold text-gray-900 text-center">
                 Subscription Cancellation
               </h1>
               <div className="flex items-center space-x-2">
                 <div className="flex items-center space-x-1">
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                     1
                   </div>
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                     2
                   </div>
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                     3
                   </div>
                 </div>
                 <span className="text-xs text-gray-600 font-medium">Step 2 of 3</span>
               </div>
             </div>

             {/* Close button - top right */}
             <Link 
               href="/"
               className="text-gray-500 hover:text-gray-700 p-2 order-3"
               aria-label="Close"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               </svg>
             </Link>
           </div>

          {/* Separator line */}
          <div className="w-full h-px bg-gray-200"></div>
        </div>

                 {/* Main content - Full width on mobile, no image */}
         <div className="w-full">
           
           {/* Feedback Question */}
           <div className="space-y-4 sm:space-y-6">
             {/* Question heading */}
             <div className="text-center lg:text-left">
               <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                 What's one thing you wish we could've helped you with?
               </h1>
               <p className="text-sm sm:text-base text-gray-600">
                 We're always looking to improve, your thoughts can help us make Migrate Mate more useful for others
               </p>
             </div>

             {/* Feedback text area */}
             <div className="space-y-3">
               <textarea
                 value={feedback}
                 onChange={(e) => setFeedback(e.target.value)}
                 placeholder="Share your thoughts here..."
                 className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg resize-none focus:border-blue-600 focus:outline-none transition-colors text-black"
                 rows={6}
               />
             </div>

             {/* Continue button */}
             <div className="pt-3 sm:pt-4">
               <Link
                 href="/job-found/step3"
                 className={`w-full max-w-md py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all block text-center ${
                   feedback.trim() !== ''
                     ? 'bg-blue-600 text-white hover:bg-blue-700'
                     : 'bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none'
                 }`}
               >
                 Continue
               </Link>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default JobFoundStep2;
