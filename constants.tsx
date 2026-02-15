
import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'URBAN RHYTHM',
    category: 'Commercial',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1280',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-skateboarding-in-the-city-4573/1080p.mp4',
    year: '2024',
    description: 'A high-energy commercial edit for a luxury streetwear brand.'
  },
  {
    id: '2',
    title: 'SILENT PEAKS',
    category: 'Documentary',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1280',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-beautiful-mountains-in-the-morning-5240/1080p.mp4',
    year: '2023',
    description: 'Cinematic documentary storytelling focused on alpinism.'
  },
  {
    id: '3',
    title: 'NEON NIGHTS',
    category: 'Music Video',
    thumbnail: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1280',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-street-lights-at-night-8461/1080p.mp4',
    year: '2024',
    description: 'Visualizing synth-wave aesthetics through glitch-art transitions.'
  },
  {
    id: '4',
    title: 'THE ARCHITECT',
    category: 'Short Film',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1280',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-modern-architecture-5353/1080p.mp4',
    year: '2023',
    description: 'Pacing and tension-driven narrative editing.'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Video Editing',
    description: 'Seamless narratives, precise pacing, and professional assembly for commercials, shorts, and social content.'
  },
  {
    title: 'Color Grading',
    description: 'Enhancing the visual mood and consistency using industry-standard Davinci Resolve workflows.'
  },
  {
    title: 'Sound Design',
    description: 'Immersive auditory experiences with custom foley, mixing, and sound effects integration.'
  },
  {
    title: 'Creative Direction',
    description: 'Conceptualizing visual styles and storyboards to bring abstract ideas to life.'
  }
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: '#' },
  { name: 'Vimeo', url: '#' },
  { name: 'LinkedIn', url: '#' },
  { name: 'Twitter', url: '#' }
];
