import React, { useState, useEffect, useRef } from 'react';
import storiesData from '../data/storiesData.js';


const StoriesList = ({ openStory }) => (
  <div className="flex space-x-4 overflow-x-scroll w-full overflow-x-hidden no-scrollbar">
    {storiesData.map((story, index) => (
      <div key={index} onClick={() => openStory(index)} className="flex flex-col items-center cursor-pointer">
        <img src={story.avatar} alt={`Profile of ${story.username}`} className="w-16 h-16 rounded-full border-2 border-blue-500" />
        <span className="mt-2 text-gray-700 text-xs">{story.username}</span>
      </div>
    ))}
  </div>
);

export default StoriesList;