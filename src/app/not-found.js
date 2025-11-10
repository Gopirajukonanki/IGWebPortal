import Link from 'next/link';

export default function NotFound() {
  return (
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
          404
        </div>
        
        <h1 style={{
          fontSize: '2rem',
          marginBottom: '20px',
          color: '#2c5530'
        }}>
          Page Not Found
        </h1>
        
        <p style={{
          fontSize: '1.1rem',
          marginBottom: '30px',
          color: '#666',
          lineHeight: '1.6'
        }}>
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            href="/"
            style={{
              padding: '12px 24px',
              backgroundColor: '#2c5530',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              transition: 'background-color 0.2s'
            }}
          >
            Go Back Home
          </Link>
          
          <Link
            href="/Blogs"
            style={{
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: '#2c5530',
              textDecoration: 'none',
              border: '2px solid #2c5530',
              borderRadius: '4px',
              fontSize: '1rem',
              transition: 'background-color 0.2s'
            }}
          >
            Browse Blogs
          </Link>

          <Link
            href="/Our-story"
            style={{
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: '#2c5530',
              textDecoration: 'none',
              border: '2px solid #2c5530',
              borderRadius: '4px',
              fontSize: '1rem',
              transition: 'background-color 0.2s'
            }}
          >
            About Us
          </Link>

          <Link
            href="/contact-us"
            style={{
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: '#2c5530',
              textDecoration: 'none',
              border: '2px solid #2c5530',
              borderRadius: '4px',
              fontSize: '1rem',
              transition: 'background-color 0.2s'
            }}
          >
            Contact Us
          </Link>
        </div>
        
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          border: '1px solid #dee2e6'
        }}>
          <h4 style={{
            color: '#495057',
            marginBottom: '10px'
          }}>
            What can you do?
          </h4>
          <ul style={{
            textAlign: 'left',
            color: '#6c757d',
            margin: '0',
            paddingLeft: '20px'
          }}>
            <li>Check the URL for typos</li>
            <li>Use the navigation menu to find what you&apos;re looking for</li>
            <li>Visit our homepage to explore our content</li>
            <li>Contact us if you need further assistance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
