import React, { useState } from 'react';
import { FiMaximize2, FiX, FiMonitor, FiGrid, FiSmartphone, FiArrowRight, FiStar, FiEye } from 'react-icons/fi';
import { theme } from '@/utils/theme'; // You'll correct this path

const landscapeTemplates = [
  {
    name: 'Elegant Template',
    src: '/images/template/elegant.png',
    description: 'Sophisticated design for modern displays',
    premium: true,
  },
  {
    name: 'Heritage Template',
    src: '/images/template/heritage.png',
    description: 'Traditional Islamic calligraphy style',
    premium: true,
  },
  {
    name: 'Classic Template',
    src: '/images/template/classic1.png',
    description: 'Timeless design with prayer times',
  },
  {
    name: 'T 101',
    src: '/images/template/t101.png',
    description: 'Timeless design with prayer times',
  },

  {
    name: 'T 102',
    src: '/images/template/t102.png',
    description: 'Timeless design with prayer times',
  },

  {
    name: 'T 103',
    src: '/images/template/classic2.png',
    description: 'Clean layout with Islamic motifs',
  },
  {
    name: 'T 104',
    src: '/images/template/classic3.png',
    description: 'Contemporary styling for prayer displays',
  },
  {
    name: 'T 105',
    src: '/images/template/classic4.png',
    description: 'Business-friendly mosque display',
  },
  {
    name: 'T 106',
    src: '/images/template/classic5.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 107',
    src: '/images/template/classic6.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 108',
    src: '/images/template/classic7.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 109',
    src: '/images/template/classic8.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 110',
    src: '/images/template/classic9.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 111',
    src: '/images/template/classic10.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 112',
    src: '/images/template/classic11.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 113',
    src: '/images/template/classic12.png',
    description: 'Sleek modern prayer time layout',
  },
  {
    name: 'T 114',
    src: '/images/template/classic13.png',
    description: 'Sleek modern prayer time layout',
  },
];

const portraitTemplates = [
  {
    name: 'Classic',
    src: '/images/template/classic1_p.png',
    description: 'Rich brown theme with golden accents',
  },
   {
    name: 'T 101',
    src: '/images/template/t101_p.png',
    description: 'Rich brown theme with golden accents',
  },
   {
    name: 'T 102',
    src: '/images/template/t102_p.png',
    description: 'Rich brown theme with golden accents',
  },
  {
    name: 'T 103',
    src: '/images/template/classic2_p.png',
    description: 'Elegant beige with ornate borders',
  },
  {
    name: 'T 104',
    src: '/images/template/classic3_p.png',
    description: 'Clean white with decorative patterns',
  },
  {
    name: 'T 105',
    src: '/images/template/classic4_p.png',
    description: 'Traditional Islamic patterns',
  },
  {
    name: 'T 106',
    src: '/images/template/classic5_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 107',
    src: '/images/template/classic6_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 108',
    src: '/images/template/classic7_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 109',
    src: '/images/template/classic8_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 110',
    src: '/images/template/classic9_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 111',
    src: '/images/template/classic10_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 112',
    src: '/images/template/classic11_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 113',
    src: '/images/template/classic12_p.png',
    description: 'Modern minimalist design',
  },
  {
    name: 'T 114',
    src: '/images/template/classic13_p.png',
    description: 'Modern minimalist design',
  },
];
export const TemplatePreview = ({ onNavigate }) => {
  const [hoveredTemplate, setHoveredTemplate] = useState(null);

  // Featured templates for preview (you can import from data file)
  const featuredTemplates = [
    {
      id: 'elegant',
      name: 'Classic 8 Template',
      src: '/images/template/classic8.png',
      description: 'Traditional Islamic calligraphy style',
      category: 'landscape',
      featured: true
    },
    {
      id: 'heritage',
      name: 'Classic 7 Template',
      src: '/images/template/classic7.png',
      description: 'Traditional Islamic calligraphy style',
      category: 'landscape',
      featured: true
    },
    {
      id: 'Classic',
      name: 'T 10',
      src: '/images/template/classic1_p.png',
      description: 'Rich theme with golden accents',
      category: 'portrait',
      featured: true
    },
    {
      id: 'T101',
      name: 'Modern Portrait',
      src: '/images/template/classic2_p.png',
      description: 'Clean minimalist design',
      category: 'portrait',
      featured: true
    }
  ];

  const landscape = featuredTemplates.filter(t => t.category === 'landscape');
  const portrait = featuredTemplates.filter(t => t.category === 'portrait');

  let reorderedTemplates = [...featuredTemplates];
  if (landscape.length >= 2 && portrait.length >= 2) {
    reorderedTemplates = [landscape[0], portrait[0], portrait[1], landscape[1]];
  }

  const PreviewCard = ({ template, index}) => (
    <div
      className="group relative cursor-pointer "
      onMouseEnter={() => setHoveredTemplate(template.id)}
      onMouseLeave={() => setHoveredTemplate(null)}
      onClick={() => onNavigate()}
      id="templates"
    >
      {/* Card Container */}
      <div
        className="relative rounded-2xl sm:rounded-3xl p-2 sm:p-3 transition-all duration-500 transform group-hover:scale-105"
        style={{
          background: theme.gradients.primary,
          boxShadow: hoveredTemplate === template.id
            ? `${theme.shadows.xl}, ${theme.shadows.glow}`
            : theme.shadows.lg
        }}
      >
        {/* Template Display */}
        <div
          className={`relative rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-3 transition-all duration-500 ${template.category === 'portrait' ? 'aspect-[9/16]' : 'aspect-[16/9]'
            }`}
          style={{
            background: theme.colors.neutral[950],
            borderColor: hoveredTemplate === template.id
              ? theme.primaryLight
              : theme.colors.neutral[800]
          }}
        >
          <img
            src={template.src}
            alt={template.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
            loading="lazy"
            onError={(e) => {
              const target = e.target;
              target.style.display = 'none';
              if (target.parentElement) {
                target.parentElement.innerHTML = `
                  <div class='flex flex-col items-center justify-center h-full' style='color: ${theme.colors.neutral[400]}'>
                    <svg class='w-8 h-8 sm:w-12 sm:h-12 mb-2 sm:mb-3' fill='currentColor' viewBox='0 0 20 20'>
                      <path fill-rule='evenodd' d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' clip-rule='evenodd' />
                    </svg>
                    <span class='text-xs sm:text-sm font-semibold text-center px-2'>${template.name}</span>
                  </div>
                `;
              }
            }}
          />

          {/* Screen Effects */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 60%, transparent 80%)',
              opacity: hoveredTemplate === template.id ? 0.6 : 0.3
            }}
          />

          {/* Featured Badge */}
          {/* {template.featured && (
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
              <div
                className="flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
                style={{
                  background: `${theme.accent}90`,
                  color: 'white'
                }}
              >
                <FiStar className="w-3 h-3" />
                <span>Featured</span>
              </div>
            </div>
          )} */}

          {/* Category Badge */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
            <div
              className="flex items-center space-x-1 px-2 py-1 rounded-full text-xs backdrop-blur-md"
              style={{
                background: theme.colors.glass.dark,
                color: theme.colors.neutral[200]
              }}
            >
              {template.category === 'portrait' ? (
                <FiSmartphone className="w-3 h-3" />
              ) : (
                <FiGrid className="w-3 h-3" />
              )}
            </div>
          </div>

          {/* Hover Overlay */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredTemplate === template.id
              ? 'bg-black/30 backdrop-blur-sm opacity-100'
              : 'bg-transparent opacity-0'
              }`}
          >
            <div
              className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 transform scale-75 group-hover:scale-100"
              style={{
                background: theme.colors.glass.light,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${theme.colors.glass.light.replace('rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.2)')}`
              }}
            >
              <FiEye className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">Preview</span>
            </div>
          </div>
        </div>

        {/* Template Info */}
        <div className="mt-2 sm:mt-3 text-center">
          <h4
            className="text-sm sm:text-base font-bold transition-colors duration-300"
            style={{ color: 'white' }}
          >
            {template.name}
          </h4>
        </div>
      </div>

      {/* Floating Description */}
      <div
        className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${hoveredTemplate === template.id
          ? 'opacity-100 translate-y-full'
          : 'opacity-0 translate-y-0 pointer-events-none'
          }`}
      >
        <div
          className="px-3 py-2 rounded-lg text-xs sm:text-sm text-center backdrop-blur-md border shadow-lg whitespace-nowrap"
          style={{
            background: theme.colors.glass.light,
            // borderColor: theme.colors.glass.light.replace('1px solid ', ''),
            color: theme.colors.neutral[700]
          }}
        >
          {template.description}
        </div>
      </div>
    </div>
  );

  return (
    <section
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: theme.gradients.light.accent }}
    >
      {/* Background Elements */}
      <div
        className="absolute top-20 left-10 w-64 sm:w-80 h-64 sm:h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ background: theme.gradients.light.primaryAccent }}
      />
      <div
        className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"
        style={{ background: theme.gradients.light.accent }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
            <div
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300"
              style={{
                background: theme.gradients.primary,
                boxShadow: theme.shadows.glow
              }}
            >
              <FiMonitor className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold" style={{ color: theme.colors.neutral[900] }}>

              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: theme.gradients.primary }}
              >
                Templates
              </span>
            </h2>
          </div>

          <p
            className="text-sm sm:text-lg lg:text-xl max-w-2xl lg:max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8"
            style={{ color: theme.colors.neutral[600] }}
          >
            Choose from our collection of stunning Islamic prayer time display templates.
            Elegant designs perfect for mosques, Islamic centers, and community spaces.
          </p>


        </div>

        {/* Template Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {reorderedTemplates.map((template, index) => {
            const isLandscape = template.category === 'landscape';
            return (
              <div key={template.id} className={isLandscape ? 'md:col-span-2' : ''}>
                <PreviewCard template={template} index={index} />
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button
            onClick={() => onNavigate}
            className="group inline-flex items-center space-x-3 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-2xl font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            style={{
              background: theme.gradients.primary,
              color: 'white',
              boxShadow: theme.shadows.lg
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = `${theme.shadows.xl}, ${theme.shadows.glow}`;
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = theme.shadows.lg;
            }}
          >
            <span>Explore All Templates</span>
            <FiArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

        </div>

      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [fullscreenTemplate, setFullscreenTemplate] = useState(null);
  const [activeTab, setActiveTab] = useState('landscape');

  const openFullscreen = (template) => {
    setFullscreenTemplate(template);
  };

  const closeFullscreen = () => {
    setFullscreenTemplate(null);
  };

  const TVFrame = ({ children, isPortrait = false }) => (
    <div className="relative group " >
      {/* TV Bezel with enhanced shadow */}
      <div
        className={`rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-2xl transform transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-3xl ${isPortrait ? 'aspect-[9/16]' : 'aspect-[16/9]'
          }`}
        style={{
          background: theme.gradients.primary,
          boxShadow: `${theme.shadows.xl}, ${theme.shadows.glow}`
        }}
      >
        {/* TV Screen with better proportions */}
        <div
          className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 shadow-inner relative"
          style={{
            background: theme.colors.neutral[950],
            borderColor: theme.colors.neutral[800],
            boxShadow: `inset ${theme.shadows.lg}`
          }}
        >
          {/* Enhanced screen reflection */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 60%, transparent 80%)'
            }}
          />
          {/* Screen glow effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: `radial-gradient(circle at center, ${theme.primaryLight}20 0%, transparent 70%)`
            }}
          />
          {children}
        </div>

        {/* TV Brand with better positioning */}
        {/* <div className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-1 sm:space-x-2 text-white text-xs sm:text-sm font-medium">
            <FiMonitor className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>UnderstandSalah</span>
          </div>
        </div> */}
      </div>

      {/* Enhanced TV Stand */}
      <div className="flex justify-center ">
        <div
          className="w-16 sm:w-24 h-3 sm:h-6 rounded-b-lg shadow-lg"
          style={{
            background: `linear-gradient(180deg, ${theme.colors.neutral[600]}, ${theme.colors.neutral[900]})`,
            boxShadow: theme.shadows.md
          }}
        />
      </div>
    </div>
  );

  const TemplateCard = ({ template, isPortrait = false }) => (
    <div className="group relative pt-4">
      {template.premium && (
        <div className="absolute top-0 right-0 z-20 transform translate-x-1/4 -translate-y-1/4">
          <div
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm font-bold shadow-lg"
            style={{
              background: `linear-gradient(45deg, #FFD700, #FFA500)`,
              color: 'black',
              textShadow: '0px 1px 1px rgba(255,255,255,0.5)',
              boxShadow: '0 4px 15px rgba(255, 215, 0, 0.5)'
            }}
          >
            <FiStar className="w-4 h-4" />
            <span>Premium</span>
          </div>
        </div>
      )}
      <TVFrame isPortrait={isPortrait}>
        <div className="relative w-full h-full">
          <img
            src={template.src}
            alt={template.name}
            className="w-full h-full object-cover cursor-pointer transition-all duration-300 group-hover:brightness-110"
            onClick={() => openFullscreen(template)}
            loading="lazy"
            onError={(e) => {
              const target = e.target;
              target.style.display = 'none';
              if (target.parentElement) {
                target.parentElement.innerHTML = `
                  <div class='flex flex-col items-center justify-center h-full' style='color: ${theme.colors.neutral[400]}'>
                    <svg class='w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 mb-2 sm:mb-4' fill='currentColor' viewBox='0 0 20 20'>
                      <path fill-rule='evenodd' d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' clip-rule='evenodd' />
                    </svg>
                    <span class='text-xs sm:text-sm md:text-lg font-semibold text-center px-2'>${template.name}</span>
                  </div>
                `;
              }
            }}
          />

          {/* Hover overlay with expand button */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
            <button
              onClick={() => openFullscreen(template)}
              className="opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 p-2 sm:p-3 rounded-full backdrop-blur-md"
              style={{
                background: `${theme.colors.glass.dark}80`,
                border: `1px solid ${theme.colors.glass.light}`
              }}
            >
              <FiMaximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          </div>
        </div>
      </TVFrame>

      {/* Enhanced template info */}
      <div className="text-center mt-3 sm:mt-4 space-y-1 sm:space-y-2">
        <h4
          className="text-sm sm:text-lg md:text-xl font-bold transition-colors duration-300 group-hover:opacity-80"
          style={{ color: theme.primary }}
        >
          {template.name}
        </h4>
        <p
          className="text-xs sm:text-sm leading-relaxed"
          style={{ color: theme.colors.neutral[600] }}
        >
          {template.description}
        </p>
      </div>
    </div>
  );

  return (
    <section
      className="min-h-screen py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      id='templates'
      style={{ background: theme.gradients.light.primary }}
    >
      {/* Enhanced background elements */}
      <div
        className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full mix-blend-multiply filter blur-2xl opacity-20 sm:opacity-30 animate-pulse"
        style={{ background: theme.gradients.light.primary }}
      />
      <div
        className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 rounded-full mix-blend-multiply filter blur-2xl opacity-20 sm:opacity-30 animate-pulse"
        style={{ background: theme.gradients.light.accent }}
      />
      <div
        className="absolute top-1/2 left-1/3 w-32 sm:w-64 h-32 sm:h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"
        style={{ background: theme.gradients.light.primaryAccent }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
            <div
              className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300"
              style={{
                background: theme.gradients.primary,
                boxShadow: theme.shadows.glow
              }}
            >
              <FiMonitor className="w-4 h-4 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold" style={{ color: theme.colors.neutral[900] }}>
              Template{' '}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundColor: theme.primary,
                  WebkitBackgroundClip: 'text'
                }}
              >
                Gallery
              </span>
            </h1>
          </div>

          <p
            className="text-sm sm:text-lg lg:text-xl max-w-2xl lg:max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8"
            style={{ color: theme.colors.neutral[600] }}
          >
            Beautiful Islamic prayer time templates featuring elegant Arabic calligraphy, decorative borders, and customizable themes.
            Perfect for mosques, Islamic centers, and community prayer displays.
          </p>

          {/* Enhanced Filter Buttons */}
          <div className="flex justify-center">
            <div
              className="flex space-x-1 sm:space-x-2 p-1 sm:p-2 rounded-full backdrop-blur-md border shadow-lg"
              style={{
                background: theme.glass.light.background,
                backdropFilter: theme.glass.light.backdropFilter,
                borderColor: theme.glass.light.border.replace('1px solid ', ''),
                boxShadow: theme.shadows.lg
              }}
            >
              <button
                onClick={() => setActiveTab('landscape')}
                className={`flex items-center space-x-1 sm:space-x-2 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-lg transition-all duration-300 relative ${activeTab === 'landscape' ? 'text-white transform scale-105' : 'hover:bg-white/30'
                  }`}
                style={activeTab === 'landscape'
                  ? {
                    background: theme.gradients.primary,
                    color: 'white',
                    boxShadow: theme.shadows.glow
                  }
                  : { color: theme.colors.neutral[600] }
                }
              >
                <FiGrid className="w-4 h-4" />
                <span className="relative z-10">Landscape</span>
              </button>
              <button
                onClick={() => setActiveTab('portrait')}
                className={`flex items-center space-x-1 sm:space-x-2 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-lg transition-all duration-300 relative ${activeTab === 'portrait' ? 'text-white transform scale-105' : 'hover:bg-white/30'
                  }`}
                style={activeTab === 'portrait'
                  ? {
                    background: theme.gradients.accent,
                    color: 'white',
                    boxShadow: theme.shadows.glow
                  }
                  : { color: theme.colors.neutral[600] }
                }
              >
                <FiSmartphone className="w-4 h-4" />
                <span className="relative z-10">Portrait</span>
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Landscape Templates */}
        {activeTab === 'landscape' && (
          <div className="mb-12 sm:mb-20">
            <div className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8">
              <div
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg transform hover:scale-110 transition-transform duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})`,
                  boxShadow: theme.shadows.glow
                }}
              />
              <h2
                className="text-xl sm:text-2xl lg:text-3xl font-bold"
                style={{ color: theme.primary }}
              >
                Landscape Templates
              </h2>
              <div
                className="flex-1 h-px"
                style={{ background: `linear-gradient(90deg, ${theme.primaryLight}60, transparent)` }}
              />
            </div>

            <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
              {landscapeTemplates.map((template, idx) => (
                <TemplateCard key={`landscape-${idx}`} template={template} />
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Portrait Templates */}
        {activeTab === 'portrait' && (
          <div>
            <div className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8">
              <div
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg transform hover:scale-110 transition-transform duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary})`,
                  boxShadow: theme.shadows.glow
                }}
              />
              <h2
                className="text-xl sm:text-2xl lg:text-3xl font-bold"
                style={{ color: theme.primary }}
              >
                Portrait Templates
              </h2>
              <div
                className="flex-1 h-px"
                style={{ background: `linear-gradient(90deg, ${theme.primary}60, transparent)` }}
              />
            </div>

            <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
              {portraitTemplates.map((template, idx) => (
                <TemplateCard key={`portrait-${idx}`} template={template} isPortrait={true} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Fullscreen Modal */}
      {fullscreenTemplate && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="relative max-w-full max-h-full w-full flex items-center justify-center">
            {/* Enhanced Close button */}
            <button
              onClick={closeFullscreen}
              className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 p-2 sm:p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group"
              style={{
                background: `${theme.colors.neutral[0]}f0`,
                backdropFilter: 'blur(10px)'
              }}
            >
              <FiX className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300" style={{ color: theme.colors.neutral[800] }} />
            </button>

            {/* Enhanced Fullscreen Display */}
            <div
              className="w-full max-w-6xl rounded-2xl sm:rounded-3xl p-2 sm:p-4 shadow-2xl mx-4"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.neutral[700]}, ${theme.colors.neutral[800]}, ${theme.colors.neutral[900]})`,
                boxShadow: `${theme.shadows['2xl']}, ${theme.shadows.glowLarge}`
              }}
            >
              <div
                className="rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 shadow-inner relative"
                style={{
                  background: theme.colors.neutral[950],
                  borderColor: theme.colors.neutral[700]
                }}
              >
                {fullscreenTemplate && (
                  <img
                    src={fullscreenTemplate.src}
                    alt={fullscreenTemplate.name}
                    className="w-full h-auto max-h-[60vh] sm:max-h-[70vh] object-contain"
                    onError={(e) => {
                      const target = e.target;
                      target.style.display = 'none';
                      if (target.parentElement) {
                        target.parentElement.innerHTML = `
                          <div class='flex flex-col items-center justify-center h-96 text-gray-400'>
                            <svg class='w-16 sm:w-24 h-16 sm:h-24 mb-4 sm:mb-6' fill='currentColor' viewBox='0 0 20 20'>
                              <path fill-rule='evenodd' d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' clip-rule='evenodd' />
                            </svg>
                            <span class='text-lg sm:text-2xl font-semibold'>${fullscreenTemplate.name}</span>
                          </div>
                        `;
                      }
                    }}
                  />
                )}

                {/* Enhanced screen effects */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none opacity-30"
                  style={{
                    background: `radial-gradient(circle at center, ${theme.primaryLight}10 0%, transparent 70%)`
                  }}
                />
              </div>

              {/* Enhanced Modal Footer */}
              <div className="mt-3 sm:mt-6 text-center space-y-1 sm:space-y-2">
                <h3 className="text-lg sm:text-2xl font-bold text-white">
                  {fullscreenTemplate?.name}
                </h3>
                <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm sm:text-base">
                  <FiMonitor className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>UnderstandSalah Display System</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};





export default TemplateShowcase;