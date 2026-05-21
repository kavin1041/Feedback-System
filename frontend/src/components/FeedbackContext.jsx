// src/components/FeedbackContext.jsx
import React, { createContext, useContext, useState } from 'react';

const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  const refreshFeedbacks = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <FeedbackContext.Provider value={{ refreshFeedbacks }}>
      {children}
    </FeedbackContext.Provider>
  );
};

export const useFeedbackContext = () => {
  const context = useContext(FeedbackContext);
  if (!context) throw new Error('useFeedbackContext must be inside FeedbackProvider');
  return context;
};
