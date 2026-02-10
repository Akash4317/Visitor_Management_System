/**
 * Visitor Registration Form Component
 * 
 * This component displays the form where visitors register themselves.
 * It's opened when they scan the QR code.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisitorAPI from '../services/api';
import './VisitorRegistration.css';

function VisitorRegistration() {
  // Navigate hook to redirect after registration
  const navigate = useNavigate();

  // State to store form data
  // useState is a React Hook that lets us add state to functional components
  const [formData, setFormData] = useState({
    full_name: '',
    mobile: '',
    purpose: '',
    room_number: '',
    visiting_guest_name: '',
    expected_duration: '',
    id_document: null,
  });

  // State for validation errors
  const [errors, setErrors] = useState({});

  // State for submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  /**
   * Handle input changes
   * This function updates the state when user types in form fields
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Keep existing values
      [name]: value, // Update the changed field
    });

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  /**
   * Handle file upload
   */
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        setErrors({
          ...errors,
          id_document: 'Only JPG, PNG, and PDF files are allowed',
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({
          ...errors,
          id_document: 'File size must be less than 5MB',
        });
        return;
      }

      setFormData({
        ...formData,
        id_document: file,
      });

      setErrors({
        ...errors,
        id_document: '',
      });
    }
  };

  /**
   * Validate form data
   * Returns true if valid, false if errors found
   */
  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    // Mobile validation - exactly 10 digits
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile number must be exactly 10 digits';
    }

    // Purpose validation
    if (!formData.purpose.trim()) {
      newErrors.purpose = 'Purpose of visit is required';
    }

    // Room number validation
    if (!formData.room_number.trim()) {
      newErrors.room_number = 'Room number is required';
    }

    // Guest name validation
    if (!formData.visiting_guest_name.trim()) {
      newErrors.visiting_guest_name = 'Visiting guest name is required';
    }

    // Duration validation
    if (!formData.expected_duration) {
      newErrors.expected_duration = 'Expected duration is required';
    } else if (formData.expected_duration <= 0) {
      newErrors.expected_duration = 'Duration must be greater than 0';
    }

    // File validation
    if (!formData.id_document) {
      newErrors.id_document = 'ID document is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Create FormData object for file upload
      const submitData = new FormData();
      submitData.append('full_name', formData.full_name);
      submitData.append('mobile', formData.mobile);
      submitData.append('purpose', formData.purpose);
      submitData.append('room_number', formData.room_number);
      submitData.append('visiting_guest_name', formData.visiting_guest_name);
      submitData.append('expected_duration', formData.expected_duration);
      submitData.append('id_document', formData.id_document);

      // Call API
      const response = await VisitorAPI.register(submitData);

      if (response.success) {
        setSubmitMessage('Registration successful! Please wait for approval.');
        
        // Clear form
        setFormData({
          full_name: '',
          mobile: '',
          purpose: '',
          room_number: '',
          visiting_guest_name: '',
          expected_duration: '',
          id_document: null,
        });

        // Redirect to success page after 2 seconds
        setTimeout(() => {
          navigate('/registration-success');
        }, 2000);
      }
    } catch (error) {
      setSubmitMessage(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1>Visitor Registration</h1>
        <p className="subtitle">Please fill in all the required information</p>

        <form onSubmit={handleSubmit} className="registration-form">
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="full_name">Full Name *</label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className={errors.full_name ? 'error' : ''}
              placeholder="Enter your full name"
            />
            {errors.full_name && <span className="error-message">{errors.full_name}</span>}
          </div>

          {/* Mobile Number */}
          <div className="form-group">
            <label htmlFor="mobile">Mobile Number *</label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className={errors.mobile ? 'error' : ''}
              placeholder="10 digit mobile number"
              maxLength="10"
            />
            {errors.mobile && <span className="error-message">{errors.mobile}</span>}
          </div>

          {/* Purpose of Visit */}
          <div className="form-group">
            <label htmlFor="purpose">Purpose of Visit *</label>
            <textarea
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              className={errors.purpose ? 'error' : ''}
              placeholder="Brief description of your visit"
              rows="3"
            />
            {errors.purpose && <span className="error-message">{errors.purpose}</span>}
          </div>

          {/* Room Number */}
          <div className="form-group">
            <label htmlFor="room_number">Room Number *</label>
            <input
              type="text"
              id="room_number"
              name="room_number"
              value={formData.room_number}
              onChange={handleChange}
              className={errors.room_number ? 'error' : ''}
              placeholder="e.g., 101, 205"
            />
            {errors.room_number && <span className="error-message">{errors.room_number}</span>}
          </div>

          {/* Visiting Guest Name */}
          <div className="form-group">
            <label htmlFor="visiting_guest_name">Visiting Guest Name *</label>
            <input
              type="text"
              id="visiting_guest_name"
              name="visiting_guest_name"
              value={formData.visiting_guest_name}
              onChange={handleChange}
              className={errors.visiting_guest_name ? 'error' : ''}
              placeholder="Name of the guest you're visiting"
            />
            {errors.visiting_guest_name && (
              <span className="error-message">{errors.visiting_guest_name}</span>
            )}
          </div>

          {/* Expected Duration */}
          <div className="form-group">
            <label htmlFor="expected_duration">Expected Visit Duration (hours) *</label>
            <input
              type="number"
              id="expected_duration"
              name="expected_duration"
              value={formData.expected_duration}
              onChange={handleChange}
              className={errors.expected_duration ? 'error' : ''}
              placeholder="Duration in hours"
              min="1"
            />
            {errors.expected_duration && (
              <span className="error-message">{errors.expected_duration}</span>
            )}
          </div>

          {/* ID Document Upload */}
          <div className="form-group">
            <label htmlFor="id_document">Upload ID (JPG/PNG/PDF) *</label>
            <input
              type="file"
              id="id_document"
              name="id_document"
              onChange={handleFileChange}
              className={errors.id_document ? 'error' : ''}
              accept=".jpg,.jpeg,.png,.pdf"
            />
            {errors.id_document && <span className="error-message">{errors.id_document}</span>}
            {formData.id_document && (
              <span className="file-name">Selected: {formData.id_document.name}</span>
            )}
          </div>

          {/* Submit Message */}
          {submitMessage && (
            <div className={`submit-message ${submitMessage.includes('successful') ? 'success' : 'error'}`}>
              {submitMessage}
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VisitorRegistration;
