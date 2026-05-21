import React, { useState, useEffect } from 'react'
import './FeedbackList.css'
// import { useFeedbackContext } from './FeedbackContext' // Uncomment if you use it

const FeedbackList = ({ refreshTrigger }) => {
  const [allFeedbacks, setAllFeedbacks] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchName, setSearchName] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 4

  useEffect(() => {
    fetchFeedbacks()
  }, [refreshTrigger])

  const fetchFeedbacks = async () => {
    try {
      const response = await fetch('http://localhost:8080/feedbacks/')
      const data = await response.json()
      setAllFeedbacks(data)
      setFeedbacks(data)
    } catch (error) {
      console.error('Error fetching feedbacks:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (searchName.trim() === '') {
      setFeedbacks(allFeedbacks)
    } else {
      const filtered = allFeedbacks.filter(feedback =>
        feedback.user_name.toLowerCase().includes(searchName.toLowerCase())
      )
      setFeedbacks(filtered)
    }
    setCurrentPage(1) 
  }, [searchName, allFeedbacks])

  const updateStatus = async (id, newStatus) => {
    try {
      await fetch(`http://localhost:8080/feedbacks/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      fetchFeedbacks()
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const totalPages = Math.ceil(feedbacks.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentFeedbacks = feedbacks.slice(startIndex, startIndex + itemsPerPage)

  const goToPage = (page) => setCurrentPage(page)

  if (loading) return <div className="loading">Loading feedbacks...</div>

  return (
    <div className="feedback-list">
      <h2>Feedbacks ({allFeedbacks.length})</h2>
      
      <div className="search-section">
        <input
          type="text"
          placeholder="Enter name to search..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="search-input"
        />
        <button className="search-btn">Search</button>
        <button onClick={() => setSearchName('')} className="clear-btn">Clear</button>
      </div>

      <div className="feedbacks-container">
        {currentFeedbacks.map(feedback => (
          <div key={feedback.id} className={`feedback-item status-${feedback.status.toLowerCase().replace(' ', '-')}`}>
            <div className="feedback-header">
              <h3>{feedback.user_name}</h3>
              <span className={`category-badge ${feedback.category ? feedback.category.toLowerCase() : ''}`}>
                {feedback.category}
              </span>
              <span className="rating">{'★'.repeat(feedback.rating)}</span>
              <span className={`status-badge ${feedback.status.toLowerCase()}`}>
                {feedback.status}
              </span>
            </div>
            <p className="feedback-message">{feedback.message}</p>
            <div className="feedback-actions">
              <button
                onClick={() => updateStatus(feedback.id, 'Approved')}
                disabled={feedback.status === 'Approved'}
              >
                Approve
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="page-btn"
          >
            Previous
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default FeedbackList
