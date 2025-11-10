// URL validation utility to prevent broken links
export const VALID_ROUTES = {
  // Main pages
  '/': 'Home',
  '/Our-story': 'Our Story',
  '/Patrons': 'Patrons',
  '/Governance': 'Governance',
  '/Partners': 'Partners',
  '/Blogs': 'Blogs',
  '/contact-us': 'Contact Us',
  
  // Initiatives
  '/walk-for-water': 'Walk for Water',
  '/green-india-challenge': 'Green India Challenge',
  '/walk-for-nature': 'Walk for Nature',
  
  // Projects
  '/ISRProjects': 'ISR Projects',
  '/CSRProjects': 'CSR Projects',
  
  // Gallery
  '/Gallery': 'Gallery',
  
  // Dashboard (requires authentication)
  '/Dashboard': 'Dashboard',
  '/Dashboard/ImpactTracker': 'Impact Tracker',
  '/Dashboard/MyForest': 'My Forest',
  '/Dashboard/Pedometer': 'Pedometer',
  '/Dashboard/EcoTracker': 'Eco Tracker',
  '/Dashboard/Orders': 'Orders',
  
  // Forms and actions
  '/Login': 'Login',
  '/Signup': 'Signup',
  '/Volunteer': 'Volunteer',
  '/Corporate': 'Corporate',
  '/Career': 'Career',
  '/Join-walk-for-water': 'Join Walk for Water',
  '/take-the-challenge': 'Take the Challenge',
  '/PlantTree': 'Plant Tree',
  
  // Legal pages
  '/privacy-policy': 'Privacy Policy',
  '/Terms-condition': 'Terms & Conditions',
  '/Registration-policy': 'Registration Policy',
  '/Refund-cancellation': 'Refund & Cancellation',
  '/Disclaimer': 'Disclaimer',
  '/TrademarkPolicy': 'Trademark Policy',
  '/ShippingPolicy': 'Shipping Policy',
  
  // Other pages
  '/treecare': 'Tree Care',
  '/Climateclock': 'Climate Clock',
  '/coming-soon': 'Coming Soon',
  '/thankyou': 'Thank You',
  '/share-content': 'Share Content',
};

// Common URL variations that should redirect
// Note: Some redirects are handled by next.config.js to avoid conflicts
export const URL_REDIRECTS = {
  '/privacypolicy': '/privacy-policy',
  '/PrivacyPolicy': '/privacy-policy',
  '/privacy': '/privacy-policy',
  '/trademarkpolicy': '/TrademarkPolicy',
  '/trademark-policy': '/TrademarkPolicy',
  '/terms-condition': '/Terms-condition',
  '/terms-and-conditions': '/Terms-condition',
  '/terms': '/Terms-condition',
};

// Validate if a route exists
export function isValidRoute(pathname) {
  // Check exact match
  if (VALID_ROUTES[pathname]) {
    return true;
  }
  
  // Check dynamic routes
  if (pathname.startsWith('/Gallery/') || 
      pathname.startsWith('/Blogs/') || 
      pathname.startsWith('/Dashboard/') ||
      pathname.startsWith('/ISRProjects/') ||
      pathname.startsWith('/CSRProjects/') ||
      pathname.startsWith('/PlantTree/') ||
      pathname.startsWith('/Join-walk-for-water/') ||
      pathname.startsWith('/take-the-challenge/')) {
    return true;
  }
  
  return false;
}

// Get suggested routes for 404 pages
export function getSuggestedRoutes(currentPath = '') {
  const suggestions = [];
  
  // Add main navigation routes
  const mainRoutes = ['/', '/Our-story', '/Blogs', '/contact-us'];
  mainRoutes.forEach(route => {
    if (route !== currentPath) {
      suggestions.push({
        href: route,
        label: VALID_ROUTES[route]
      });
    }
  });
  
  // Add initiative routes
  const initiativeRoutes = ['/walk-for-water', '/green-india-challenge', '/walk-for-nature'];
  initiativeRoutes.forEach(route => {
    if (route !== currentPath) {
      suggestions.push({
        href: route,
        label: VALID_ROUTES[route]
      });
    }
  });
  
  return suggestions.slice(0, 4); // Return top 4 suggestions
}

// Check for common URL mistakes
export function checkForCommonMistakes(pathname) {
  const mistakes = [];
  
  // Check for case sensitivity issues
  Object.keys(URL_REDIRECTS).forEach(wrongUrl => {
    if (pathname.toLowerCase() === wrongUrl.toLowerCase()) {
      mistakes.push({
        type: 'case_sensitivity',
        wrong: pathname,
        correct: URL_REDIRECTS[wrongUrl],
        message: `URL case mismatch. Did you mean ${URL_REDIRECTS[wrongUrl]}?`
      });
    }
  });
  
  // Check for common typos
  const commonTypos = {
    '/blog': '/Blogs',
    '/about': '/Our-story',
    '/contact': '/contact-us',
    '/privacy': '/privacy-policy',
    '/terms': '/Terms-condition',
  };
  
  Object.keys(commonTypos).forEach(typo => {
    if (pathname.toLowerCase() === typo.toLowerCase()) {
      mistakes.push({
        type: 'typo',
        wrong: pathname,
        correct: commonTypos[typo],
        message: `Common typo detected. Did you mean ${commonTypos[typo]}?`
      });
    }
  });
  
  return mistakes;
}
