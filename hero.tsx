import { Plane as Plant, Sun, Users } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { LoginModal } from './auth/LoginModal';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const { currentUser } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleGetStartedClick = () => {
    if (currentUser) {
      // If user is logged in, navigate to market
      navigate('/market');
    } else {
      // If not logged in, open login modal
      setIsLoginModalOpen(true);
    }
  };

  const handleLearnMoreClick = () => {
    // Scroll to the features section
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
          alt="Farmer in field background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40 relative z-10">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-primary-600/10 px-3 py-1 text-sm font-semibold leading-6 text-primary-600 ring-1 ring-inset ring-primary-600/10">
                What's new
              </span>
              <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-600">
                <span>Just launched weather alerts</span>
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Empowering farmers with digital solutions
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Join our community of farmers and agricultural experts. Get access to market insights, weather updates, and expert advice to grow your farming business.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Button size="lg" onClick={handleGetStartedClick}>Start Selling</Button>
            <Button variant="outline" size="lg" onClick={handleLearnMoreClick}>
              Learn more
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
              alt="Farmer in field"
              className="w-[76rem] rounded-md bg-gray-900/5 object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
      <div id="features" className="mt-32 sm:mt-40 xl:mx-auto xl:max-w-7xl xl:px-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything you need to succeed</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Access powerful tools and resources designed specifically for farmers.
            </p>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <Plant className="absolute left-1 top-1 h-5 w-5 text-primary-600" />
                Smart Farming
              </dt>
              <dd className="inline">Access AI-powered insights and recommendations for better crop management.</dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <Sun className="absolute left-1 top-1 h-5 w-5 text-primary-600" />
                Weather Updates
              </dt>
              <dd className="inline">Get real-time weather forecasts and alerts tailored to your location.</dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <Users className="absolute left-1 top-1 h-5 w-5 text-primary-600" />
                Community
              </dt>
              <dd className="inline">Connect with other farmers and experts to share knowledge and experiences.</dd>
            </div>
          </dl>
        </div>
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}