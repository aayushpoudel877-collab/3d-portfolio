// src/App.tsx
import { useEffect, useRef, useState } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

export default function App() {
  const titleRef = useRef('Aayush Poudel - 3D Creator | Graphic Designer | Motion Graphic');
  const [displayedTitle, setDisplayedTitle] = useState('');

  useEffect(() => {
    const fullTitle = titleRef.current;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullTitle.length) {
        document.title = fullTitle.slice(0, i) + (i < fullTitle.length ? '|' : '');
        setDisplayedTitle(fullTitle.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        document.title = fullTitle;
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="main-wrapper">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}