'use client';

import React from 'react';
import Link from 'next/link';

const CancelPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Modal box - centered on page, wider rather than tall */}
      <div className="max-w-4xl w-full bg-white p-4 sm:p-8 rounded-3xl shadow-md">
        
                 {/* Header with centered title and close button */}
         <div className="relative mb-4 sm:mb-6">
           <h1 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-3 sm:mb-4">
             Subscription Cancellation
           </h1>
           
           {/* Separator line */}
           <div className="w-full h-px bg-gray-200 mb-3 sm:mb-4"></div>
           
           <Link
             href="/"
             className="absolute top-0 right-0 text-gray-500 hover:text-gray-700 p-2"
             aria-label="Close"
           >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
             </svg>
           </Link>
         </div>

                 {/* Combined content section - wider layout */}
         <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 sm:space-y-8 lg:space-y-0 lg:space-x-8 sm:lg:space-x-12">
           
           {/* Text and buttons section */}
           <div className="flex-1 text-center lg:text-left">
             <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
               <p className="text-base sm:text-lg text-gray-700">
                 Hey mate,
               </p>
               <p className="text-base sm:text-lg text-gray-700">
                 quick one before you go.
               </p>
               <p className="text-xl sm:text-2xl font-bold text-gray-900">
                 Have you found a job yet?
               </p>
               <p className="text-base sm:text-lg text-gray-700">
                 Whatever your answer, we just want to help you take the next step — 
                 with visa support or by hearing how we can do better.
               </p>
             </div>

             {/* Separator line between text and buttons */}
             <div className="w-full h-px bg-gray-200 mb-4 sm:mb-6"></div>

             {/* Buttons */}
             <div className="space-y-3">
               <Link
                 href="/job-found"
                 className="w-full max-w-md py-2 sm:py-3 border border-gray-300 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition text-base sm:text-lg font-medium block text-center"
               >
                 Yes, I have found a job
               </Link>
               
               <Link
                 href="/no-job"
                 className="w-full max-w-md py-2 sm:py-3 border border-gray-300 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition text-base sm:text-lg font-medium block text-center"
               >
                 Not yet — I am still looking
               </Link>
             </div>
           </div>

           {/* Image section - Only show on desktop */}
           <div className="hidden lg:flex flex-1 justify-center lg:justify-end h-full">
             <img
               src="/empire-state-compressed.jpg"
               alt="Support illustration"
               className="w-auto h-full object-cover rounded-2xl"
             />
           </div>
         </div>
      </div>
    </div>
  );
};

export default CancelPage;
