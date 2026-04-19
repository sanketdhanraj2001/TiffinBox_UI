import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/auth.service';
import type { UserRole } from '../../types/auth.types';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError, isAuthenticated } = useAuth();
  
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    phoneNumber: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    role: 'Customer' as UserRole,
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  
  // Email Verification States
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isEmailOtpSent, setIsEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  const [showEmailOtpInput, setShowEmailOtpInput] = useState(false);
  const [emailOtpTimer, setEmailOtpTimer] = useState(0);
  const [emailError, setEmailError] = useState('');
  const [emailSuccess, setEmailSuccess] = useState('');
  
  // Phone Verification States
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [isPhoneOtpSent, setIsPhoneOtpSent] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState('');
  const [showPhoneOtpInput, setShowPhoneOtpInput] = useState(false);
  const [phoneOtpTimer, setPhoneOtpTimer] = useState(0);
  const [phoneError, setPhoneError] = useState('');
  const [phoneSuccess, setPhoneSuccess] = useState('');

  // Timer effects
  useEffect(() => {
    //let interval: NodeJS.Timeout;
    let interval: ReturnType<typeof setInterval>;
    if (emailOtpTimer > 0) {
      interval = setInterval(() => {
        setEmailOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [emailOtpTimer]);

  useEffect(() => {
    //let interval: NodeJS.Timeout;
    let interval: ReturnType<typeof setInterval>;
    if (phoneOtpTimer > 0) {
      interval = setInterval(() => {
        setPhoneOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phoneOtpTimer]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Email Validation
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone Validation
  const isValidPhone = (phone: string) => {
    return /^[0-9]{10}$/.test(phone);
  };

  // Send Email OTP
  const handleSendEmailOtp = async () => {
    if (!isValidEmail(formData.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setEmailError('');
    
    setEmailSuccess('');
    setIsEmailOtpSent(true);
    setShowEmailOtpInput(true);
    
    try {
      await authService.sendEmailOtp(formData.email);
      setEmailOtpTimer(60);
      setEmailSuccess('OTP sent to your email. Valid for 10 minutes.');
      setEmailError('');
    } catch (err: any) {
      setEmailError(err.message || 'Failed to send OTP');
      setIsEmailOtpSent(false);
    }
  };

  // Verify Email OTP
  const handleVerifyEmailOtp = async () => {
    if (!emailOtp || emailOtp.length !== 6) {
      setEmailError('Please enter a valid 6-digit OTP');
      return;
    }

    setEmailError('');
    try {
      await authService.verifyEmailOtp({ email: formData.email, otp: emailOtp });
      setIsEmailVerified(true);
      setShowEmailOtpInput(false);
      setEmailSuccess('Email verified successfully!');
      setEmailError('');
    } catch (err: any) {
      setEmailError(err.message || 'Invalid OTP. Please try again.');
    }
  };

  // Resend Email OTP
  const handleResendEmailOtp = async () => {
    if (emailOtpTimer > 0) return;
    
    try {
      await authService.resendEmailOtp(formData.email);
      setEmailOtpTimer(60);
      setEmailSuccess('OTP resent successfully!');
    } catch (err: any) {
      setEmailError(err.message || 'Failed to resend OTP');
    }
  };

  // Send Phone OTP
  const handleSendPhoneOtp = async () => {
    if (!isValidPhone(formData.phoneNumber)) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }

    setPhoneError('');
    setPhoneSuccess('');
    setIsPhoneOtpSent(true);
    setShowPhoneOtpInput(true);
    
    try {
      await authService.sendMobileOtp(formData.phoneNumber);
      setPhoneOtpTimer(60);
      setPhoneSuccess('OTP sent to your mobile number. Valid for 10 minutes.');
      setPhoneError('');
    } catch (err: any) {
      setPhoneError(err.message || 'Failed to send OTP');
      setIsPhoneOtpSent(false);
    }
  };

  // Verify Phone OTP
  const handleVerifyPhoneOtp = async () => {
    if (!phoneOtp || phoneOtp.length !== 6) {
      setPhoneError('Please enter a valid 6-digit OTP');
      return;
    }

    setPhoneError('');
    try {
      await authService.verifyMobileOtp({ phoneNumber: formData.phoneNumber, otp: phoneOtp });
      setIsPhoneVerified(true);
      setShowPhoneOtpInput(false);
      setPhoneSuccess('Mobile number verified successfully!');
      setPhoneError('');
    } catch (err: any) {
      setPhoneError(err.message || 'Invalid OTP. Please try again.');
    }
  };

  // Resend Phone OTP
  const handleResendPhoneOtp = async () => {
    if (phoneOtpTimer > 0) return;
    
    try {
      await authService.resendMobileOtp(formData.phoneNumber);
      setPhoneOtpTimer(60);
      setPhoneSuccess('OTP resent successfully!');
    } catch (err: any) {
      setPhoneError(err.message || 'Failed to resend OTP');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (error) clearError();
    if (passwordError) setPasswordError('');
    
    // Reset verification status when email or phone changes
    if (name === 'email') {
      setIsEmailVerified(false);
      setIsEmailOtpSent(false);
      setShowEmailOtpInput(false);
      setEmailError('');
      setEmailSuccess('');
    }
    if (name === 'phoneNumber') {
      setIsPhoneVerified(false);
      setIsPhoneOtpSent(false);
      setShowPhoneOtpInput(false);
      setPhoneError('');
      setPhoneSuccess('');
    }
  };

  const validateForm = (): boolean => {
    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Passwords do not match');
      return false;
    }
    if (formData.password.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
    if (!isEmailVerified) {
      alert('Please verify your email address first');
      return false;
    }
    if (!isPhoneVerified) {
      alert('Please verify your mobile number first');
      return false;
    }
    if (!acceptTerms) {
      alert('Please accept the Terms and Conditions');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      navigate('/verify-otp', { state: { email: formData.email } });
    } catch (err) {
      // Error handled by Redux
    }
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-7">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h1 className="display-6 fw-bold text-warning mb-2">TiffinBox Pro</h1>
                  <p className="text-secondary">Create your account</p>
                </div>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                    <button type="button" className="btn-close" onClick={clearError} aria-label="Close"></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="firstName" className="form-label fw-semibold">
                        First Name <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <i className="bi bi-person"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          name="firstName"
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="lastName" className="form-label fw-semibold">
                        Last Name <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <i className="bi bi-person"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          id="lastName"
                          name="lastName"
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="userName" className="form-label fw-semibold">
                      Username <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-at"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        id="userName"
                        name="userName"
                        placeholder="Choose a username"
                        value={formData.userName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Email Field with Verification */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        type="email"
                        className={`form-control ${isEmailVerified ? 'border-success' : ''}`}
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={isEmailVerified}
                        required
                      />
                      {!isEmailVerified && formData.email && isValidEmail(formData.email) && (
                        <button
                          type="button"
                          className="btn btn-warning"
                          onClick={handleSendEmailOtp}
                          disabled={isEmailOtpSent}
                        >
                          {isEmailOtpSent ? 'OTP Sent' : 'Verify'}
                        </button>
                      )}
                      {isEmailVerified && (
                        <span className="input-group-text bg-success text-white">
                          <i className="bi bi-check-lg"></i> Verified
                        </span>
                      )}
                    </div>
                    
                    {/* Email OTP Input */}
                    {showEmailOtpInput && !isEmailVerified && (
                      <div className="mt-2 p-3 bg-light rounded">
                        <div className="row g-2 align-items-center">
                          <div className="col">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter 6-digit OTP"
                              value={emailOtp}
                              onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              maxLength={6}
                            />
                          </div>
                          <div className="col-auto">
                            <button
                              type="button"
                              className="btn btn-success btn-sm"
                              onClick={handleVerifyEmailOtp}
                            >
                              Verify
                            </button>
                          </div>
                          <div className="col-auto">
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={handleResendEmailOtp}
                              disabled={emailOtpTimer > 0}
                            >
                              {emailOtpTimer > 0 ? `Resend in ${emailOtpTimer}s` : 'Resend'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {emailError && <small className="text-danger">{emailError}</small>}
                    {emailSuccess && <small className="text-success">{emailSuccess}</small>}
                  </div>

                  {/* Phone Field with Verification */}
                  <div className="mb-3">
                    <label htmlFor="phoneNumber" className="form-label fw-semibold">
                      Phone Number <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-phone"></i>
                      </span>
                      <input
                        type="tel"
                        className={`form-control ${isPhoneVerified ? 'border-success' : ''}`}
                        id="phoneNumber"
                        name="phoneNumber"
                        placeholder="10-digit mobile number"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        disabled={isPhoneVerified}
                        maxLength={10}
                        required
                      />
                      {!isPhoneVerified && formData.phoneNumber && isValidPhone(formData.phoneNumber) && (
                        <button
                          type="button"
                          className="btn btn-warning"
                          onClick={handleSendPhoneOtp}
                          disabled={isPhoneOtpSent}
                        >
                          {isPhoneOtpSent ? 'OTP Sent' : 'Verify'}
                        </button>
                      )}
                      {isPhoneVerified && (
                        <span className="input-group-text bg-success text-white">
                          <i className="bi bi-check-lg"></i> Verified
                        </span>
                      )}
                    </div>
                    
                    {/* Phone OTP Input */}
                    {showPhoneOtpInput && !isPhoneVerified && (
                      <div className="mt-2 p-3 bg-light rounded">
                        <div className="row g-2 align-items-center">
                          <div className="col">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter 6-digit OTP"
                              value={phoneOtp}
                              onChange={(e) => setPhoneOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              maxLength={6}
                            />
                          </div>
                          <div className="col-auto">
                            <button
                              type="button"
                              className="btn btn-success btn-sm"
                              onClick={handleVerifyPhoneOtp}
                            >
                              Verify
                            </button>
                          </div>
                          <div className="col-auto">
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={handleResendPhoneOtp}
                              disabled={phoneOtpTimer > 0}
                            >
                              {phoneOtpTimer > 0 ? `Resend in ${phoneOtpTimer}s` : 'Resend'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {phoneError && <small className="text-danger">{phoneError}</small>}
                    {phoneSuccess && <small className="text-success">{phoneSuccess}</small>}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="role" className="form-label fw-semibold">
                      I want to join as <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                    >
                      <option value="Customer">Customer - Order delicious meals</option>
                      <option value="VendorAdmin">Vendor - Sell your home-cooked meals</option>
                      <option value="DeliveryAgent">Delivery Agent - Deliver meals</option>
                    </select>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="password" className="form-label fw-semibold">
                        Password <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <i className="bi bi-lock"></i>
                        </span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          className="form-control"
                          id="password"
                          name="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="confirmPassword" className="form-label fw-semibold">
                        Confirm Password <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <i className="bi bi-lock"></i>
                        </span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          className="form-control"
                          id="confirmPassword"
                          name="confirmPassword"
                          placeholder="Confirm your password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {passwordError && (
                    <div className="alert alert-warning py-2 mb-3">
                      <small>{passwordError}</small>
                    </div>
                  )}

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="show-password"
                      checked={showPassword}
                      onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    <label className="form-check-label text-secondary" htmlFor="show-password">
                      Show password
                    </label>
                  </div>

                  <div className="mb-4 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="accept-terms"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      required
                    />
                    <label className="form-check-label text-secondary" htmlFor="accept-terms">
                      I accept the <Link to="/terms" className="text-warning">Terms and Conditions</Link> and{' '}
                      <Link to="/privacy" className="text-warning">Privacy Policy</Link>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning w-100 py-2 fw-semibold text-white mb-3"
                    disabled={isLoading || !isEmailVerified || !isPhoneVerified}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>

                  <div className="text-center">
                    <p className="text-secondary mb-0">
                      Already have an account?{' '}
                      <Link to="/login" className="text-warning text-decoration-none fw-semibold">
                        Sign In
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>

            <div className="text-center mt-4">
              <p className="text-secondary small">
                &copy; 2024 TiffinBox Pro. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};