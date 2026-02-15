
import React, { useState, useRef, useEffect } from 'react';
import { Project } from '../types';

interface WorkCardProps {
  project: Project;
  index: number;
}

const WorkCard: React.FC<WorkCardProps> = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isHovered && videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video play interrupted", err));
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered]);

  return (
    <div 
      className={`group cursor-pointer ${index % 2 !== 0 ? 'md:translate-y-24' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden bg-zinc-900 mb-8 rounded-sm">
        {/* Project Thumbnail with Subtle Zoom */}
        <img 
          src={project.thumbnail} 
          alt={project.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
            isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-70'
          }`}
        />
        
        {/* Video Preview with Fade-in Effect */}
        <video
          ref={videoRef}
          src={project.videoUrl}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Play Icon Indicator */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-12 h-12 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500">
            <svg className="w-5 h-5 text-white fill-current translate-x-0.5" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Year Label */}
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/5">
          <span className="text-[10px] font-bold tracking-widest text-white/90">{project.year}</span>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div className="transition-transform duration-500 group-hover:translate-x-1">
          <p className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mb-2">{project.category}</p>
          <h4 className="text-2xl font-black tracking-tight group-hover:text-white transition-colors">
            {project.title}
          </h4>
        </div>
        <div className="w-10 h-[1px] bg-gray-600 mt-4 group-hover:w-16 group-hover:bg-white transition-all duration-500"></div>
      </div>
    </div>
  );
};

export default WorkCard;
