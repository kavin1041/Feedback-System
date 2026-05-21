import React, { useState } from 'react'
import './FeedbackForm.css'
import { useFeedbackContext } from './FeedbackContext'

const FeedbackForm = ({onFeedbackSubmitted}) => {
  const [formData, setFormData] = useState({
    user_name: '',
    message: '',
    rating: 5,
    category : ''
  });
  const [customCategory, setCustomCategory] = useState(''); 
  const [loading, setLoading] = useState(false)
  const {refreshFeedbacks}=useFeedbackContext();

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const finalCategory = formData.category === 'Other' ? customCategory : formData.category;

  const submissionData = {
    ...formData,
    category: finalCategory 
  };
    
    try {
      const response = await fetch('http://localhost:8080/feedbacks/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (response.ok) {
        setFormData({ user_name: '', message: '', rating: 5 })
        onFeedbackSubmitted();
      }
    } catch (error) {
      console.error('Error submitting feedback:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="feedback-form">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="user_name"
            value={formData.user_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Rating:</label>
          <select name="rating" value={formData.rating} onChange={handleChange}>
            <option value={5}>5 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={2}>2 Stars</option>
            <option value={1}>1 Star</option>
          </select>
        </div>

         <div className="form-group">
          <label>Category:</label>
          <select 
            name="category" 
            value={formData.category} 
            onChange={handleChange}
            className="category-select"
          >
            <option value="" disabled hidden>-------</option>
            {/* <option value="Product">Product</option> */}
            <option value="Food">Food</option>
            <option value="Flight">Flight</option>
            <option value="Book">Book</option>
            <option value="Other">Other</option>
          </select>
          {/* 🔥 CONDITIONAL RENDERING HERE */}
  {formData.category === 'Other' && (
    <input
      type="text"
      placeholder="Please specify category..."
      value={customCategory}
      onChange={(e) => setCustomCategory(e.target.value)}
      className="other-input"
      required // Force them to type something if they picked Other
      style={{ marginTop: '10px' }} 
    />
  )}
          
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
    
  )
}

export default FeedbackForm
