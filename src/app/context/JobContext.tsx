'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface JobContextType {
  migrateMateHelped: boolean | null;
  setMigrateMateHelped: (helped: boolean) => void;
  selectedAnswers: {
    foundWithMigrateMate: string;
    rolesApplied: string;
    companiesEmailed: string;
    companiesInterviewed: string;
  };
  setSelectedAnswers: (answers: any) => void;
  feedback: string;
  setFeedback: (feedback: string) => void;
  hasImmigrationLawyer: string;
  setHasImmigrationLawyer: (answer: string) => void;
  visaType: string;
  setVisaType: (visa: string) => void;
  clearJobData: () => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJobContext = () => {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobContext must be used within a JobProvider');
  }
  return context;
};

interface JobProviderProps {
  children: ReactNode;
}

export const JobProvider: React.FC<JobProviderProps> = ({ children }) => {
  const [migrateMateHelped, setMigrateMateHelped] = useState<boolean | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState({
    foundWithMigrateMate: '',
    rolesApplied: '',
    companiesEmailed: '',
    companiesInterviewed: ''
  });
  const [feedback, setFeedback] = useState('');
  const [hasImmigrationLawyer, setHasImmigrationLawyer] = useState('');
  const [visaType, setVisaType] = useState('');

  const clearJobData = () => {
    setMigrateMateHelped(null);
    setSelectedAnswers({
      foundWithMigrateMate: '',
      rolesApplied: '',
      companiesEmailed: '',
      companiesInterviewed: ''
    });
    setFeedback('');
    setHasImmigrationLawyer('');
    setVisaType('');
  };

  return (
    <JobContext.Provider value={{
      migrateMateHelped,
      setMigrateMateHelped,
      selectedAnswers,
      setSelectedAnswers,
      feedback,
      setFeedback,
      hasImmigrationLawyer,
      setHasImmigrationLawyer,
      visaType,
      setVisaType,
      clearJobData
    }}>
      {children}
    </JobContext.Provider>
  );
};
