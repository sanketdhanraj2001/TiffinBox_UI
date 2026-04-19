import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-warning text-white" style={{ background: 'linear-gradient(135deg, #fd7e14, #dc7a0c)' }}>
        <div className="container py-5 py-md-8">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-1 fw-bold mb-4">TiffinBox Pro</h1>
              <p className="lead mb-4">
                Fresh, homemade meals delivered to your doorstep. 
                Subscribe to daily, weekly, or monthly plans from your favorite local vendors.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn btn-light btn-lg px-4 py-2 fw-semibold">
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="btn btn-light btn-lg px-4 py-2 fw-semibold">
                      Get Started
                    </Link>
                    <Link to="/login" className="btn btn-dark btn-lg px-4 py-2">
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark">Why Choose TiffinBox Pro?</h2>
            <p className="lead text-secondary">The smart way to enjoy home-cooked meals</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3 p-3">
                    <svg className="text-warning" width="30" height="30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4-3-9s1.34-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">Fresh Home-Cooked Meals</h3>
                  <p className="text-secondary">Authentic homemade food prepared with love and hygiene</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3 p-3">
                    <svg className="text-warning" width="30" height="30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">Daily Delivery</h3>
                  <p className="text-secondary">Hot meals delivered fresh to your doorstep every day</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3 p-3">
                    <svg className="text-warning" width="30" height="30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">Flexible Plans</h3>
                  <p className="text-secondary">Choose from daily, weekly, or monthly subscription plans</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark">How It Works</h2>
            <p className="lead text-secondary">Get started in 3 simple steps</p>
          </div>
          
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px', fontSize: '28px', fontWeight: 'bold' }}>
                1
              </div>
              <h3 className="h5 fw-bold text-dark mb-2">Browse Vendors</h3>
              <p className="text-secondary">Explore local tiffin vendors near you</p>
            </div>
            
            <div className="col-md-4 mb-4">
              <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px', fontSize: '28px', fontWeight: 'bold' }}>
                2
              </div>
              <h3 className="h5 fw-bold text-dark mb-2">Choose Your Plan</h3>
              <p className="text-secondary">Select daily, weekly, or monthly subscription</p>
            </div>
            
            <div className="col-md-4 mb-4">
              <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px', fontSize: '28px', fontWeight: 'bold' }}>
                3
              </div>
              <h3 className="h5 fw-bold text-dark mb-2">Enjoy Fresh Meals</h3>
              <p className="text-secondary">Get delicious home-cooked food delivered daily</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-warning text-white py-5">
        <div className="container text-center">
          <h2 className="display-6 fw-bold mb-3">Ready to Start?</h2>
          <p className="lead mb-4">Join thousands of happy customers enjoying fresh home-cooked meals</p>
          {!isAuthenticated && (
            <Link to="/register" className="btn btn-light btn-lg px-4 py-2 fw-semibold">
              Sign Up Now
            </Link>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container text-center">
          <p className="mb-0">&copy; 2024 TiffinBox Pro. All rights reserved.</p>
          <p className="text-secondary small mt-2">Fresh home-cooked meals delivered with love</p>
        </div>
      </footer>
    </div>
  );
};