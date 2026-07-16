import React from 'react';
import { Loader } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-8">
    <Loader className="animate-spin text-sky-500" size={32} />
  </div>
);

export default LoadingSpinner;
