import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './marketing-page/components/Layout';
import MarketingPage from './marketing-page/MarketingPage';
import SignIn from './sign-in/SignIn';
import SignUp from './sign-up/SignUp';
import SignInSide from './sign-in-side/SignInSide';
import FeaturesPage from './marketing-page/components/FeaturesPage';
import TestimonialsPage from './marketing-page/components/TestimonialsPage';
import HighlightsPage from './marketing-page/components/HighlightsPage';
import PricingPage from './marketing-page/components/PricingPage';
import FAQPage from './marketing-page/components/FAQPage';
import BlogPage from './marketing-page/components/BlogPage';
import Analysis from './outputs/outputs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><MarketingPage /></Layout>} />
        <Route path="/features" element={<Layout><FeaturesPage /></Layout>} />
        <Route path="/signin" element={<Layout><SignIn /></Layout>} />
        <Route path="/signup" element={<Layout><SignUp /></Layout>} />
        <Route path="/signin-side" element={<Layout><SignInSide /></Layout>} />
        <Route path="/testimonials" element={<Layout><TestimonialsPage /></Layout>} />
        <Route path="/highlights" element={<Layout><HighlightsPage /></Layout>} />
        <Route path="/pricing" element={<Layout><PricingPage /></Layout>} />
        <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
        <Route path="/blog" element={<Layout><BlogPage /></Layout>} />
        <Route path="/outputs" element={<Analysis />} />  {/* ✅ route updated */}
      </Routes>
    </Router>
  );
}

export default App;
