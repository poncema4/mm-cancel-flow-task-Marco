'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useJobContext } from '../../context/JobContext';

const JobFoundStep3 = () => {
  const { 
    migrateMateHelped, 
    hasImmigrationLawyer, 
    setHasImmigrationLawyer,
    visaType,
    setVisaType
  } = useJobContext();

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
               href="/job-found/step2"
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
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs font-bold">
                     2
                   </div>
                   <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                     3
                   </div>
                 </div>
                 <span className="text-xs text-gray-600 font-medium">Step 3 of 3</span>
               </div>
             </div>

             {/* Close button - top right */}
             <Link 
               href="/"
               className="text-gray-500 hover:text-gray-700 p-2 order-3"
               aria-label="Close"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L6 6l12 12" />
               </svg>
             </Link>
           </div>

          {/* Separator line */}
          <div className="w-full h-px bg-gray-200"></div>
        </div>

        {/* Main content - Full width on mobile, no image */}
        <div className="w-full">
          
          {/* Dynamic heading based on MigrateMate help */}
          <div className="text-center lg:text-left space-y-3 mb-6">
            {migrateMateHelped === true ? (
              <>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  We helped you land the job, now let's help you secure your visa.
                </h1>
              </>
            ) : (
              <>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  You landed the job!
                </h1>
                <p className="text-sm sm:text-base text-gray-600">
                  That's what we live for.
                </p>
                <p className="text-sm sm:text-base text-gray-600">
                  Even if it wasn't through Migrate Mate, let us help you get your visa sorted.
                </p>
              </>
            )}
          </div>

          {/* Visa lawyer question */}
          <div className="space-y-3 mb-6">
            <h3 className="text-sm sm:text-base font-semibold text-gray-900">
              Is your company providing an immigration lawyer to help with your visa?
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setHasImmigrationLawyer('Yes')}
                className={`px-4 py-2 border-2 rounded-lg font-medium transition-all text-sm ${
                  hasImmigrationLawyer === 'Yes'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setHasImmigrationLawyer('No')}
                className={`px-4 py-2 border-2 rounded-lg font-medium transition-all text-sm ${
                  hasImmigrationLawyer === 'No'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Dynamic content based on immigration lawyer answer */}
          {hasImmigrationLawyer === 'Yes' && (
            <div className="space-y-3 mb-6">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                What visa will you be applying for?
              </h3>
              <input
                type="text"
                value={visaType}
                onChange={(e) => setVisaType(e.target.value)}
                placeholder="Enter visa type..."
                className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors text-black"
              />
            </div>
          )}

          {hasImmigrationLawyer === 'No' && (
            <div className="space-y-3 mb-6">
              <p className="text-sm sm:text-base text-gray-600">
                We can connect you with one of our trusted partners.
              </p>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                Which visa would you like to apply for?
              </h3>
              <input
                type="text"
                value={visaType}
                onChange={(e) => setVisaType(e.target.value)}
                placeholder="Enter visa type..."
                className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors text-black"
              />
            </div>
          )}

          {/* Separator line */}
          <div className="w-full h-px bg-gray-200 mb-6"></div>

          {/* Complete cancellation button */}
          <div className="pt-3 sm:pt-4">
            <button
              disabled={!hasImmigrationLawyer || (hasImmigrationLawyer === 'Yes' && !visaType.trim())}
              className={`w-full max-w-md py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all ${
                hasImmigrationLawyer && (hasImmigrationLawyer === 'No' || visaType.trim())
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Complete Cancellation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobFoundStep3;
