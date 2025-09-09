'use client';

import { useState } from 'react';
import Image from 'next/image';

const ProfileCard = () => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="relative w-full h-full">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-muted shadow-2xl transform transition-transform duration-300 hover:-translate-y-2">
        {!imageError ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent-alt z-0"></div>
            <Image 
              src="/images/profile.jpg" 
              alt="Your Name - Founder of Buildix Studio" 
              layout="fill" 
              objectFit="cover" 
              className="z-0"
              onError={handleImageError}
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent-alt flex items-center justify-center z-0">
            <div className="text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">YN</span>
              </div>
              <p>Your Name</p>
              <p className="text-white/80 text-sm">Founder</p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        {/* Floating card shadow effect */}
        <div className="absolute -bottom-4 -right-4 w-full h-full bg-accent/30 rounded-2xl blur-xl"></div>
      </div>
    </div>
  );
};

export default ProfileCard;