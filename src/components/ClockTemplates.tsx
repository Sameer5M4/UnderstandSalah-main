import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { theme } from '../utils/theme';

// Clock template data based on the provided images
const clockTemplates = [
  {
    id: 1,
    name: "Classic Dark Template",
    description: "Rich brown background with golden Islamic borders. Features all five prayer times with current highlighted prayer, digital clock, date display, and contact information.",
    image: "attached_assets/Clock template 6_1756442369472.png",
    theme: "Dark",
    color: theme.primary,
    features: [
      "Golden ornamental Islamic borders",
      "Five prayer times display",
      "Current prayer highlighting",
      "Digital time with AM/PM",
      "Hijri and Gregorian dates",
      "Organization branding area",
      "Contact details section"
    ],
    specs: {
      layout: "Landscape 16:9",
      style: "Traditional Islamic",
      colors: ["#8B4513", "#DAA520", "#F5DEB3"]
    }
  },
  {
    id: 2,
    name: "Elegant Light Template", 
    description: "Clean beige background with decorative Islamic patterns. Modern layout with comprehensive prayer information and institutional branding.",
    image: "attached_assets/Clock template_1756442369472.png",
    theme: "Light",
    color: theme.primary,
    features: [
      "Subtle Islamic pattern background",
      "Clean, modern typography",
      "Prayer time grid layout",
      "Highlighted current prayer",
      "Date in multiple formats",
      "Professional branding space",
      "Support contact information"
    ],
    specs: {
      layout: "Landscape 16:9", 
      style: "Modern Islamic",
      colors: ["#F5F5DC", "#8B4513", "#DAA520"]
    }
  },
  {
    id: 3,
    name: "Portrait Display Template",
    description: "Vertical layout optimized for portrait screens. Perfect for wall-mounted displays with comprehensive prayer information and organizational details.",
    image: "attached_assets/Clock template 7 1 Portraite_1756442369472.png",
    theme: "Dark Portrait",
    color: theme.primary,
    features: [
      "Vertical layout optimization",
      "Large digital clock display",
      "Complete prayer schedule",
      "Current prayer emphasis",
      "Dual calendar system",
      "Organization logo placement",
      "Website and contact info"
    ],
    specs: {
      layout: "Portrait 9:16",
      style: "Traditional Portrait",
      colors: ["#8B4513", "#DAA520", "#F5DEB3"]
    }
  }
];

// Individual template card component
function TemplateCard({ template, index }: { template: typeof clockTemplates[0], index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
    >
      {/* Template Preview Image */}
      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        {!imageError ? (
          <img 
            src={template.image}
            alt={template.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
            <div className="text-center">
              <div className="text-6xl mb-4">🕌</div>
              <h4 className="text-xl font-bold text-gray-600 mb-2">{template.name}</h4>
              <p className="text-gray-500 text-sm">Preview Available in App</p>
            </div>
          </div>
        )}
        
        {/* Theme Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium text-white shadow-lg bg-teal-600">
            {template.theme}
          </span>
        </div>
      </div>

      {/* Template Info */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {template.name}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {template.description}
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-3 text-sm">Key Features:</h4>
          <div className="grid grid-cols-1 gap-2">
            {template.features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center text-xs text-gray-600">
                <div className="w-2 h-2 rounded-full mr-2 flex-shrink-0 bg-teal-600" />
                <span>{feature}</span>
              </div>
            ))}
            {template.features.length > 3 && !isExpanded && (
              <button 
                onClick={() => setIsExpanded(true)}
                className="text-xs font-medium flex items-center mt-2 text-teal-600"
              >
                +{template.features.length - 3} more features ↓
              </button>
            )}
          </div>
          
          {/* Expanded Features */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="mt-3 space-y-2"
            >
              {template.features.slice(3).map((feature, idx) => (
                <div key={idx + 3} className="flex items-center text-xs text-gray-600">
                  <div className="w-2 h-2 rounded-full mr-2 flex-shrink-0 bg-teal-600" />
                  <span>{feature}</span>
                </div>
              ))}
              <button 
                onClick={() => setIsExpanded(false)}
                className="text-xs font-medium flex items-center mt-2 text-teal-600"
              >
                Show less ↑
              </button>
            </motion.div>
          )}
        </div>

        {/* Specifications */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-gray-800 mb-2 text-sm">Specifications:</h4>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Layout:</span>
              <span className="font-medium">{template.specs.layout}</span>
            </div>
            <div className="flex justify-between">
              <span>Style:</span>
              <span className="font-medium">{template.specs.style}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Theme Colors:</span>
              <div className="flex space-x-1">
                {template.specs.colors.map((color, idx) => (
                  <div 
                    key={idx}
                    className="w-3 h-3 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl bg-teal-600 hover:bg-teal-700">
          Request This Template
        </button>
      </div>
    </motion.div>
  );
}

// Main Clock Templates component
export default function ClockTemplates() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span>🕌</span>
            <span>TV Display Templates</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Beautiful <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-700">Clock Templates</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our professionally designed prayer time display templates. 
            Each template is crafted with Islamic aesthetics and optimized for different screen orientations.
          </p>
        </motion.div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {clockTemplates.map((template, index) => (
            <TemplateCard key={template.id} template={template} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
        >
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Need a Custom Template?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We can create personalized templates that match your organization's branding, 
            specific requirements, and aesthetic preferences. Contact us for custom design services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-interactive bg-gradient-to-r from-teal-600 to-teal-700 text-white px-8 py-3 rounded-full hover:from-teal-700 hover:to-teal-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Request Custom Design
            </button>
            <button className="btn-interactive border-2 border-teal-600 text-teal-600 px-8 py-3 rounded-full hover:bg-teal-600 hover:text-white transition-all duration-300">
              View More Samples
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}