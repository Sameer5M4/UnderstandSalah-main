import { useState, useRef, Suspense } from "react";
import { motion, useInView } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import ContactForm3D from "./3d/ContactForm3D";
import ParticleSystem from "./3d/ParticleSystem";

// Contact form data structure
interface ContactForm {
  name: string;
  email: string;
  phone: string;
  organization: string;
  organizationType: string;
  message: string;
  requestType: string;
}

// Form validation
function validateForm(data: ContactForm): { [key: string]: string } {
  const errors: { [key: string]: string } = {};

  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(data.email)) errors.email = "Email is invalid";
  if (!data.phone.trim()) errors.phone = "Phone number is required";
  if (!data.organization.trim()) errors.organization = "Organization name is required";
  if (!data.organizationType) errors.organizationType = "Please select organization type";
  if (!data.requestType) errors.requestType = "Please select request type";
  if (!data.message.trim()) errors.message = "Message is required";

  return errors;
}

// Contact Info Component
function ContactInfo() {
  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      info: "salah@understandquran.com",
      desc: "Get detailed information and support"
    },
    {
      icon: "🌐",
      title: "Visit Website",
      info: "www.understandsalah.com",
      desc: "Explore our complete solutions"
    },
    {
      icon: "📞",
      title: "Call Us",
      info: "+91 8897 399399",
      desc: "Speak with our experts directly"
    },
    {
      icon: "💬",
      title: "WhatsApp",
      info: "+91 88971 65151",
      desc: "Quick support and inquiries"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Get In Touch
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Ready to transform your Masjid experience? Our team is here to help you 
          get started with UnderstandSalah. Don't let Shaitan delay this blessed opportunity!
        </p>
      </div>

      {contactMethods.map((method, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-gray-200 hover-lift"
        >
          <div className="text-3xl">{method.icon}</div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">{method.title}</h4>
            <p className="text-blue-600 font-medium mb-1">{method.info}</p>
            <p className="text-sm text-gray-600">{method.desc}</p>
          </div>
        </motion.div>
      ))}

      {/* Quick Actions */}
      <div className="mt-8 p-6 rounded-xl islamic-gradient text-white">
        <h4 className="font-bold text-lg mb-4">Quick Actions</h4>
        <div className="space-y-3">
          <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-lg hover:bg-white/30 transition-all duration-300 text-left">
            📋 Download Brochure
          </button>
          <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-lg hover:bg-white/30 transition-all duration-300 text-left">
            🎥 Schedule Live Demo
          </button>
          <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-lg hover:bg-white/30 transition-all duration-300 text-left">
            💰 Get Pricing Info
          </button>
        </div>
      </div>
    </div>
  );
}

// Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    organization: "",
    organizationType: "",
    message: "",
    requestType: ""
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const organizationTypes = [
    "Masjid/Mosque",
    "Islamic School",
    "College/University",
    "Madrasah",
    "Community Center",
    "Hostel",
    "Home/Personal",
    "Other"
  ];

  const requestTypes = [
    "Live Demo Request",
    "Pricing Information",
    "Technical Support",
    "Installation Query",
    "Feature Questions",
    "Partnership Inquiry",
    "General Information"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        organizationType: "",
        message: "",
        requestType: ""
      });
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-8 bg-green-50 rounded-2xl border border-green-200"
      >
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-bold text-green-800 mb-4">
          Thank You for Your Interest!
        </h3>
        <p className="text-green-700 mb-6">
          Your message has been received successfully. Our team will contact you within 24 hours 
          to discuss how UnderstandSalah can transform your organization's spiritual experience.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-all duration-300"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="your.email@example.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="+91 XXXXXXXXXX"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* Organization */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization Name *
          </label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.organization ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="Your masjid/organization name"
          />
          {errors.organization && <p className="text-red-500 text-sm mt-1">{errors.organization}</p>}
        </div>

        {/* Organization Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization Type *
          </label>
          <select
            name="organizationType"
            value={formData.organizationType}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.organizationType ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
          >
            <option value="">Select organization type</option>
            {organizationTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.organizationType && <p className="text-red-500 text-sm mt-1">{errors.organizationType}</p>}
        </div>

        {/* Request Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Request Type *
          </label>
          <select
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
              errors.requestType ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
          >
            <option value="">Select request type</option>
            {requestTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.requestType && <p className="text-red-500 text-sm mt-1">{errors.requestType}</p>}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Message *
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
            errors.message ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none`}
          placeholder="Tell us about your needs, questions, or how we can help transform your organization's spiritual experience..."
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Sending Message...</span>
          </div>
        ) : (
          "Send Message & Request Demo"
        )}
      </motion.button>

      {/* Privacy Note */}
      <p className="text-xs text-gray-500 text-center">
        By submitting this form, you agree to our privacy policy. We'll only use your information 
        to provide you with UnderstandSalah information and support.
      </p>
    </form>
  );
}

export default function Contact() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="geometric-pattern w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Don't Wait.
            <span className="block islamic-text-gradient">
              Don't Let Shaitan Delay This!
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Take the first step to empower your Masjid and bring the light of Qur'an back to Salah. 
            Our team is ready to help you transform your community's spiritual experience.
          </p>
        </motion.div>

        {/* 3D Contact Scene */}
        <div className="mb-16 h-96 relative rounded-2xl overflow-hidden">
          <Canvas
            camera={{ position: [0, 0, 15], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              {/* Dramatic lighting */}
              <ambientLight intensity={0.3} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
              <spotLight 
                position={[0, 20, 0]} 
                angle={Math.PI / 4} 
                penumbra={0.5}
                intensity={0.8}
                color="#3b82f6"
                castShadow
              />
              
              {/* Particle atmosphere */}
              <ParticleSystem 
                count={150}
                colors={["#3b82f6", "#0d9488", "#f59e0b", "#ffffff"]}
                size={0.02}
                speed={0.3}
                spread={25}
                opacity={0.4}
              />
              
              {/* 3D Contact Form */}
              <ContactForm3D position={[0, 0, 0]} />
              
              <OrbitControls 
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 4}
              />
              <Environment preset="sunset" background={false} />
            </Suspense>
          </Canvas>
          
          {/* 3D Scene overlay info */}
          <div className="absolute top-4 left-4 bg-blue-900/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">3D Interactive Demo</span>
            </div>
          </div>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <ContactInfo />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Request Your Live Demo
              </h3>
              <p className="text-gray-600">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </div>
            
            <ContactForm />
          </motion.div>
        </div>

        {/* Emergency/Urgent Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-red-500 to-orange-600 text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Need Immediate Assistance?
          </h3>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            For urgent technical support or time-sensitive inquiries, 
            contact our dedicated support team directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="tel:+918897594440"
              className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-red-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              📞 Call: +91 88975 94440
            </a>
            <a 
              href="https://wa.me/918897165151"
              className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-red-600 transition-all duration-300"
            >
              💬 WhatsApp: +91 88971 65151
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
