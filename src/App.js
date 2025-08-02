import React, { useState } from 'react';

// Main App component
const App = () => {
  // State to manage the current active view (home, writer, actor, creative, contact)
  const [currentView, setCurrentView] = useState('home');

  // Function to change the current view
  const changeView = (viewId) => {
    setCurrentView(viewId);
    // Optionally scroll to top of the content area when view changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper function to render the content based on the current view
  const renderContentView = () => {
    switch (currentView) {
      case 'home':
        return (
          // Home Section - full screen, black background, white text, pink buttons
          <section id="home" className="flex flex-col items-center justify-center min-h-screen text-center py-16 bg-black text-white">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-8 leading-tight">
              Bryton Snyder is a...
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => changeView('writer-section')}
                // Added custom animation class for pulsating effect
                className="bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 animate-pulse-slow"
              >
                Writer
              </button>
              <button
                onClick={() => changeView('actor-section')}
                // Added custom animation class for pulsating effect
                className="bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 animate-pulse-slow"
              >
                Actor
              </button>
              <button
                onClick={() => changeView('creative-section')}
                // Added custom animation class for pulsating effect
                className="bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 animate-pulse-slow"
              >
                Creative
              </button>
            </div>
          </section>
        );
      case 'writer-section':
        return (
          // Writer Portfolio Section - now with black background and white text
          <section id="writer-section" className="min-h-screen py-16 bg-black text-white p-8 text-center">
            <h2 className="text-4xl font-bold mb-10">Writer Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Here you'll find examples of my writing work, including articles, scripts, and creative pieces. My focus is on [mention your writing niche, e.g., compelling storytelling, clear technical documentation, engaging marketing copy].
            </p>
            {/* Add specific writer content here, e.g., links to articles, portfolio items */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <ProjectCard
                title="Article: The Future of AI"
                description="An in-depth article exploring the ethical implications and potential advancements in artificial intelligence."
                imageUrl="https://placehold.co/400x250/E0E7FF/4F46E5?text=Writing+Sample+1"
                projectUrl="#"
              />
              <ProjectCard
                title="Short Story: The Whispering Woods"
                description="A fantastical short story about a magical forest and its ancient secrets."
                imageUrl="https://placehold.co/400x250/E0E7FF/4F46E5?text=Writing+Sample+2"
                projectUrl="#"
              />
            </div>
            <button
              onClick={() => changeView('home')}
              className="mt-12 bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
            >
              Back to Home
            </button>
          </section>
        );
      case 'actor-section':
        return (
          // Actor Portfolio Section - now with black background and white text
          <section id="actor-section" className="min-h-screen py-16 bg-black text-white p-8 text-center">
            <h2 className="text-4xl font-bold mb-10">Actor Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Explore my acting reels, headshots, and a list of my past performances in film, television, and theatre. I specialize in [mention your acting niche, e.g., dramatic roles, comedic timing, character work].
            </p>
            {/* Add specific actor content here, e.g., video embeds, gallery */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <ProjectCard
                title="Acting Reel (Drama)"
                description="A compilation of my dramatic performances from various productions."
                imageUrl="https://placehold.co/400x250/F0F9FF/1E40AF?text=Acting+Reel"
                projectUrl="#"
              />
              <ProjectCard
                title="Headshots Gallery"
                description="A collection of professional headshots for different character types."
                imageUrl="https://placehold.co/400x250/F0F9FF/1E40AF?text=Headshots"
                projectUrl="#"
              />
            </div>
            <button
              onClick={() => changeView('home')}
              className="mt-12 bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
            >
              Back to Home
            </button>
          </section>
        );
      case 'creative-section':
        return (
          // Creative Portfolio Section - now with black background and white text
          <section id="creative-section" className="min-h-screen py-16 bg-black text-white p-8 text-center">
            <h2 className="text-4xl font-bold mb-10">Creative Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              This section showcases my diverse creative projects, from graphic design and photography to digital art and conceptual work. I love to [mention your creative focus, e.g., push boundaries, tell visual stories, experiment with new mediums].
            </p>
            {/* Add specific creative content here, e.g., design projects, art pieces */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <ProjectCard
                title="Brand Identity Design"
                description="A case study of a complete brand identity project, including logo, typography, and color palette."
                imageUrl="https://placehold.co/400x250/E0E7FF/4F46E5?text=Design+Project"
                projectUrl="#"
              />
              <ProjectCard
                title="Photography Series: Urban Landscapes"
                description="A photographic exploration of cityscapes and their hidden beauty."
                imageUrl="https://placehold.co/400x250/E0E7FF/4F46E5?text=Photography"
                projectUrl="#"
              />
            </div>
            <button
              onClick={() => changeView('home')}
              className="mt-12 bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
            >
              Back to Home
            </button>
          </section>
        );
      case 'contact':
        return (
          // Contact Section - now with black background and white text
          <section id="contact" className="min-h-screen py-16 bg-black text-white p-8 text-center">
            <h2 className="text-4xl font-bold mb-10">Get In Touch</h2>
            <div className="max-w-xl mx-auto text-lg">
              <p className="mb-6">
                I'm always open to new opportunities and collaborations. Feel free to reach out to me via email or connect on social media!
              </p>
              <div className="flex flex-col items-center space-y-4">
                <a
                  href="mailto:your.email@example.com"
                  className="flex items-center space-x-2 text-pink-200 hover:text-pink-300 transition duration-300"
                >
                  {/* Email Icon (Lucide React equivalent - using SVG for self-contained example) */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>your.email@example.com</span>
                </a>
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-pink-200 hover:text-pink-300 transition duration-300"
                >
                  {/* LinkedIn Icon (Lucide React equivalent - using SVG for self-contained example) */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  <span>LinkedIn Profile</span>
                </a>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-pink-200 hover:text-pink-300 transition duration-300"
                >
                  {/* GitHub Icon (Lucide React equivalent - using SVG for self-contained example) */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.44-.78-3.5.25-1.15.2-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.25 2.35 0 3.5-.53 1.06-.92 2.24-.78 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>
            <button
              onClick={() => changeView('home')}
              className="mt-12 bg-pink-200 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
            >
              Back to Home
            </button>
          </section>
        );
      default:
        return null; // Should not happen
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans text-gray-800 antialiased">
      {/* Custom CSS for the pulsating animation */}
      <style>
        {`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.03); /* Slightly larger */
            opacity: 0.9; /* Slightly transparent */
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite ease-in-out; /* 3 seconds, infinite, ease in-out */
        }
        `}
      </style>

      {/* Main Content Area - Renders based on currentView state */}
      <main className="w-full">
        {renderContentView()}
      </main>
    </div>
  );
};

// Reusable Project Card component (used within portfolio sections)
const ProjectCard = ({ title, description, imageUrl, projectUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/F0F9FF/1E40AF?text=Project"; }}
      />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-700 text-base mb-4">{description}</p>
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition duration-300"
        >
          View Project
          {/* External Link Icon (Lucide React equivalent - using SVG for self-contained example) */}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link ml-1"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
        </a>
      </div>
    </div>
  );
};

export default App;