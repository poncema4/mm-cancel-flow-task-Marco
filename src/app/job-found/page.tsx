'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useJobContext } from '../context/JobContext';

const JobFoundPage = () => {
  const { 
    setMigrateMateHelped, 
    selectedAnswers, 
    setSelectedAnswers 
  } = useJobContext();

  const handleAnswerSelect = (question: string, answer: string) => {
    setSelectedAnswers((prev: any) => ({
      ...prev,
      [question]: answer
    }));
    
    // Store MigrateMate answer in context for Step 3
    if (question === 'foundWithMigrateMate') {
      setMigrateMateHelped(answer === 'Yes');
    }
  };

  const isFormComplete = Object.values(selectedAnswers).every(answer => answer !== '');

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
               href="/cancelpage"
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
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                     1
                   </div>
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                     2
                   </div>
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                     3
                   </div>
                 </div>
                 <span className="text-xs text-gray-600 font-medium">Step 1 of 3</span>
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

                 {/* Main content */}
         <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
           
           {/* Left section - Questions */}
           <div className="flex-1 space-y-4 sm:space-y-6">
             {/* Congrats heading */}
             <div className="text-center lg:text-left">
               <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                 🎉 Congrats on the new role!
               </h1>
               <p className="text-sm sm:text-base text-gray-600">
                 Let's get some quick feedback to help others like you
               </p>
             </div>

                         {/* Question 1 */}
             <div className="space-y-2 sm:space-y-3">
               <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                 Did you find this job with MigrateMate?*
               </h3>
               <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                 <button
                   onClick={() => handleAnswerSelect('foundWithMigrateMate', 'Yes')}
                   className={`px-3 sm:px-4 py-2 border-2 rounded-lg font-medium transition-all text-sm ${
                     selectedAnswers.foundWithMigrateMate === 'Yes'
                       ? 'border-blue-600 bg-blue-50 text-blue-700'
                       : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                   }`}
                 >
                   Yes
                 </button>
                 <button
                   onClick={() => handleAnswerSelect('foundWithMigrateMate', 'No')}
                   className={`px-3 sm:px-4 py-2 border-2 rounded-lg font-medium transition-all text-sm ${
                     selectedAnswers.foundWithMigrateMate === 'No'
                       ? 'border-blue-600 bg-blue-50 text-blue-700'
                       : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                   }`}
                 >
                   No
                 </button>
               </div>
             </div>

                         {/* Question 2 */}
             <div className="space-y-2 sm:space-y-3">
               <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                 How many roles did you apply for through Migrate Mate?*
               </h3>
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                 {['0', '1-5', '6-20', '20+'].map((option) => (
                   <button
                     key={option}
                     onClick={() => handleAnswerSelect('rolesApplied', option)}
                     className={`px-2 py-2 border-2 rounded-lg font-medium transition-all text-xs ${
                       selectedAnswers.rolesApplied === option
                         ? 'border-blue-600 bg-blue-50 text-blue-700'
                         : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                     }`}
                   >
                     {option}
                   </button>
                 ))}
               </div>
             </div>

                         {/* Question 3 */}
             <div className="space-y-2 sm:space-y-3">
               <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                 How many companies did you email directly?*
               </h3>
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                 {['0', '1-5', '6-20', '20+'].map((option) => (
                   <button
                     key={option}
                     onClick={() => handleAnswerSelect('companiesEmailed', option)}
                     className={`px-2 py-2 border-2 rounded-lg font-medium transition-all text-xs ${
                       selectedAnswers.companiesEmailed === option
                         ? 'border-blue-600 bg-blue-50 text-blue-700'
                         : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                     }`}
                   >
                     {option}
                   </button>
                 ))}
               </div>
             </div>

             {/* Question 4 */}
             <div className="space-y-2 sm:space-y-3">
               <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                 How many different companies did you interview with?*
               </h3>
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                 {['0', '1-2', '3-5', '5+'].map((option) => (
                   <button
                     key={option}
                     onClick={() => handleAnswerSelect('companiesInterviewed', option)}
                     className={`px-2 py-2 border-2 rounded-lg font-medium transition-all text-xs ${
                       selectedAnswers.companiesInterviewed === option
                         ? 'border-blue-600 bg-blue-50 text-blue-700'
                         : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                     }`}
                   >
                     {option}
                   </button>
                 ))}
               </div>
             </div>

                                     {/* Continue button */}
             <div className="pt-3 sm:pt-4">
               <Link
                 href="/job-found/step2"
                 className={`w-full max-w-md py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all block text-center ${
                   isFormComplete
                     ? 'bg-blue-600 text-white hover:bg-blue-700'
                     : 'bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none'
                 }`}
               >
                 Continue
               </Link>
             </div>
           </div>

           {/* Right section - Image - Only show on desktop */}
           <div className="hidden lg:flex flex-1 justify-center lg:justify-end h-full">
             <img
               src="/empire-state-compressed.jpg"
               alt="New York City skyline"
               className="w-auto h-[625px] object-cover rounded-2xl"
             />
           </div>
        </div>
      </div>
    </div>
  );
};

export default JobFoundPage;
