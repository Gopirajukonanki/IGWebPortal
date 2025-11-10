"use client";

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

export default function AuthSuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get('token');
    const userStr = searchParams.get('user');
    const error = searchParams.get('error');

    if (error) {
      toast.error(`Authentication failed: ${error}`);
      router.push('/Login');
      return;
    }

    if (token && userStr) {
      try {
        const userData = JSON.parse(decodeURIComponent(userStr));
        
        // Store authentication data
        localStorage.setItem('webloginData', JSON.stringify(userData));
        localStorage.setItem('profileImage', userData.userImage);
        localStorage.setItem('authToken', token);
        
        toast.success(`Welcome ${userData.name}! Login successful.`);
        
        // Check if profile is complete
        if (userData.profileComplete === false) {
          // New OAuth user - redirect to profile setup
          router.push('/profile-setup');
        } else {
          // Existing user or profile already complete - redirect to dashboard
          router.push('/Dashboard');
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        toast.error('Authentication data error. Please try again.');
        router.push('/Login');
      }
    } else {
      toast.error('Authentication failed. Please try again.');
      router.push('/Login');
    }
  }, [router, searchParams]);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      fontFamily: 'Montserrat, sans-serif'
    }}>
      <div style={{
        width: '50px',
        height: '50px',
        border: '3px solid #3E7C17',
        borderTop: '3px solid transparent',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '20px'
      }}></div>
      <h2 style={{ color: '#125C13', marginBottom: '10px' }}>Processing Authentication...</h2>
      <p style={{ color: '#6B7280' }}>Please wait while we complete your login.</p>
      
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}