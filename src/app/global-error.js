'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global Application Error:', error);
  }, [error]);

  return (
    <html>
      <body>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8f9fa',
          fontFamily: 'Arial, sans-serif'
        }}>
          <div style={{
            maxWidth: '600px',
            padding: '40px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '20px',
              color: '#dc3545'
            }}>
              🚨 
            </div>
            
            <h1 style={{
              fontSize: '2rem',
              marginBottom: '20px',
              color: '#dc3545'
            }}>
              Critical Error
            </h1>
            
            <p style={{
              fontSize: '1.1rem',
              marginBottom: '30px',
              color: '#666',
              lineHeight: '1.6'
            }}>
              A critical error has occurred that prevented the application from loading properly. 
              Our technical team has been notified.
            </p>
            
            <div style={{
              marginBottom: '30px',
              padding: '20px',
              backgroundColor: '#f8f9fa',
              borderRadius: '4px',
              border: '1px solid #dee2e6'
            }}>
              <h2 style={{
                fontSize: '1.2rem',
                marginBottom: '15px',
                color: '#495057'
              }}>
                Error Details
              </h2>
              <code style={{
                display: 'block',
                padding: '10px',
                backgroundColor: '#fff',
                borderRadius: '4px',
                fontSize: '0.9rem',
                color: '#dc3545',
                wordBreak: 'break-word'
              }}>
                {error?.message || 'Unknown critical error'}
              </code>
            </div>
            
            <div style={{
              display: 'flex',
              gap: '15px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={reset}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
              >
                Try Again
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#2c5530',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#1e3a21'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#2c5530'}
              >
                Go to Homepage
              </button>
            </div>
            
            <div style={{
              marginTop: '30px',
              padding: '20px',
              backgroundColor: '#fff3cd',
              borderRadius: '4px',
              border: '1px solid #ffeaa7'
            }}>
              <h2 style={{
                color: '#856404',
                marginBottom: '10px'
              }}>
                What to do next?
              </h2>
              <ul style={{
                textAlign: 'left',
                color: '#856404',
                margin: '0',
                paddingLeft: '20px'
              }}>
                <li>Try refreshing the page</li>
                <li>Clear your browser cache</li>
                <li>Check your internet connection</li>
                <li>Contact support if the problem persists</li>
              </ul>
            </div>
            
            <div style={{
              marginTop: '20px',
              fontSize: '0.9rem',
              color: '#6c757d'
            }}>
              <p>If this error continues, please contact our support team with the error details above.</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}


