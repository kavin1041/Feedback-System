import React, { useState } from 'react'
import FeedbackForm from './components/FeedbackForm.jsx'
import FeedbackList from './components/FeedbackList.jsx'
import './App.css'
import { FeedbackProvider } from './components/FeedbackContext.jsx';

function App() {
  const [refreshKey,setRefreshKey]=useState(0);
  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1) // Increment trigger
  }
  return (
    <FeedbackProvider>
    <div className="app">
      <header className="header">
        <h1>Feedback System</h1>
      </header>
      <main className="main">
        <FeedbackForm onFeedbackSubmitted={handleRefresh} />
        <FeedbackList refreshTrigger={refreshKey} />
      </main>
    </div>
    </FeedbackProvider>
  );
}

export default App
