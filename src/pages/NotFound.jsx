import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="glass-panel max-w-md w-full p-8 text-center space-y-5">
        <p className="section-kicker justify-center">Error 404</p>
        <h1 className="text-4xl font-bold tracking-tight">
          Page <span className="text-gradient">Not Found</span>
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The route you requested does not exist or has been moved.
        </p>
        <Link to="/" className="cosmic-button inline-flex items-center gap-2 text-sm">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
