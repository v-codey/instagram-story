import React, { useState, useEffect, useRef } from 'react';
import StoriesList from './StoriesList';
import storiesData from '../data/storiesData';

const UserStoryView = () => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [currentStoryProgress, setCurrentStoryProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const progressInterval = useRef(null);

  const openStory = index => {
    setActiveStoryIndex(index);
    setCurrentStoryProgress(0);
    setIsLoading(true);
  };
  const closeStory = () => {
    setActiveStoryIndex(null);
    setCurrentStoryProgress(0);
    setIsLoading(false);
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
      progressInterval.current = null;
    }
  };
  const goToNextStory = () => {
    if (activeStoryIndex < storiesData.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
      setCurrentStoryProgress(0);
      setIsLoading(true);
    } else {
      closeStory();
    }
  };
  const goToPrevStory = () => {
    if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
      setCurrentStoryProgress(0);
      setIsLoading(true);
    } else {
      closeStory();
    }
  };
  const handleTap = e => {
    if (isLoading) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const tapX = e.clientX - rect.left;
    const third = rect.width / 3;
    if (tapX < third) {
      goToPrevStory();
    } else if (tapX > third * 2) {
      goToNextStory();
    }
  };
  useEffect(() => {
    if (activeStoryIndex === null) return;
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
    progressInterval.current = setInterval(() => {
      setCurrentStoryProgress(prev => {
        const increment = 100 / (5000 / 50);
        const newProgress = prev + increment;
        if (newProgress >= 100) {
          goToNextStory();
          return 0;
        }
        return newProgress;
      });
    }, 50);
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [activeStoryIndex]);

  const StoryViewer = () => {
    if (activeStoryIndex === null) return null;
    const currentStory = storiesData[activeStoryIndex];
    return (
      <div className="fixed inset-0 bg-black z-50">
        <div className="relative w-full h-full">
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 z-10 flex space-x-1">
            {storiesData.map((_, index) => (
              <div
                key={index}
                className="h-1 bg-gray-600 bg-opacity-50 flex-1 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white transition-all duration-50 ease-linear"
                  style={{
                    width:
                      index === activeStoryIndex
                        ? `${currentStoryProgress}%`
                        : index < activeStoryIndex
                        ? '100%'
                        : '0%',
                  }}
                />
              </div>
            ))}
          </div>
          {/* Close Button */}
          <button
            onClick={e => { e.stopPropagation(); closeStory(); }}
            className="absolute top-6 right-4 z-30 w-8 h-8 rounded-full bg-black bg-opacity-50 flex items-center justify-center"
            aria-label="Close story"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {/* Story Content + Loader */}
          <div className="relative h-full flex items-center justify-center">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-gray-200 border-t-white rounded-full animate-spin"></div>
              </div>
            )}
            <img
              src={currentStory.image}
              alt={`Story by ${currentStory.username}`}
              className="w-full h-full object-cover"
              onLoad={() => setIsLoading(false)}
              style={{ opacity: isLoading ? 0 : 1 }}
            />
            {/* User Info */}
            <div className="absolute top-16 left-4 z-20 flex items-center">
              <img
                src={currentStory.avatar}
                alt={`Profile of ${currentStory.username}`}
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <span className="ml-2 text-white font-medium">{currentStory.username}</span>
            </div>
          </div>
          {/* Tap overlays for prev/next */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1/3 cursor-pointer opacity-0 z-20"
            onClick={() => { if (!isLoading) goToPrevStory(); }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-1/3 cursor-pointer opacity-0 z-20"
            onClick={() => { if (!isLoading) goToNextStory(); }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white relative max-w-md mx-auto">
      <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Stories</h1>
        <StoriesList openStory={openStory} />
      </div>
      <StoryViewer />
    </div>
  );
};

export default UserStoryView;
