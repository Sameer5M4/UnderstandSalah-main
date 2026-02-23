import { memo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { theme } from "@/utils/theme";
import React from "react";

const ContactForm = memo(({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    masjidName: '',
    contactPersonName: '',
    countryCode: '+91',
    phone: '',
    country: '',
    remarks: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // IMPORTANT: Replace this with your actual Bitrix24 webhook URL
  const BITRIX_WEBHOOK_URL = 'https://uqa.bitrix24.in/rest/1507/glqylx0a8rkpo22z/';

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const fullPhone = `${formData.countryCode}${formData.phone}`;

    // NOTE: These field names (e.g., UF_CRM_1759314909) must match your Bitrix CRM fields.
    const bitrixData = {
      fields: {
        TITLE: `UnderstandSalah Demo - ${formData.masjidName}`,
        NAME: formData.contactPersonName,
        PHONE: [{ VALUE: fullPhone, VALUE_TYPE: 'MOBILE' }],
        UF_CRM_1759323466: formData.country,
        UF_CRM_1759314909: formData.masjidName, // Example custom field for Masjid Name
        COMMENTS: formData.remarks || ''
      },
      params: { REGISTER_SONET_EVENT: 'Y' }
    };

    try {
      const response = await fetch(`${BITRIX_WEBHOOK_URL}crm.lead.add.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bitrixData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error_description || 'An unknown error occurred in Bitrix.');
      }

      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your demo request has been submitted successfully.'
      });

      setTimeout(() => {
        onClose();
        setSubmitStatus(null);
        setFormData({
            masjidName: '',
            contactPersonName: '',
            countryCode: '+91',
            phone: '',
            country: '',
            remarks: ''
        });
      }, 3000);

    } catch (error) {
      console.error('Error submitting to Bitrix24:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to submit your request. Please try again or contact us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onClose]);

  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
        style={{ backdropFilter: "blur(20px)" }}
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50"
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          className="relative max-w-2xl w-full mx-auto rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
          style={{
            background: theme.colors.neutral[0],
            boxShadow: theme.shadows['2xl']
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <motion.button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center text-xl font-bold shadow-lg z-10"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            ×
          </motion.button>

          <div className="text-center mb-6">
            <motion.h2
              className="text-2xl sm:text-3xl font-bold mb-2"
              style={{ color: theme.primary }}
            >
              Get Your Free Demo
            </motion.h2>
          </div>

          {submitStatus ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mb-4 p-4 rounded-xl text-center ${
                submitStatus.type === 'success' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {submitStatus.message}
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="masjidName" className="block text-sm font-semibold mb-2" style={{ color: theme.primary }}>
                    Masjid Name *
                  </label>
                  <input
                    id="masjidName"
                    type="text"
                    name="masjidName"
                    value={formData.masjidName}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 disabled:opacity-50"
                    style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="contactPersonName" className="block text-sm font-semibold mb-2" style={{ color: theme.primary }}>
                    Contact Person Name *
                  </label>
                  <input
                    id="contactPersonName"
                    type="text"
                    name="contactPersonName"
                    value={formData.contactPersonName}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 disabled:opacity-50"
                     style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="country" className="block text-sm font-semibold mb-2" style={{ color: theme.primary }}>
                    Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 disabled:opacity-50"
                     style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                  >
                    <option value="">Select Country</option>
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="India">India</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                    <option value="UAE">United Arab Emirates</option>
                    <option value="Qatar">Qatar</option>
                    <option value="Kuwait">Kuwait</option>
                    <option value="Oman">Oman</option>
                    <option value="Bahrain">Bahrain</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2" style={{ color: theme.primary }}>
                    Mobile Number
                  </label>
                  <div className="flex gap-2 w-full">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="w-20 px-2 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 text-sm disabled:opacity-50"
                       style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                    >
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+91">+91</option>
                      <option value="+92">+92</option>
                      <option value="+93">+93</option>
                      <option value="+966">+966</option>
                      <option value="+971">+971</option>
                      <option value="+20">+20</option>
                      <option value="+90">+90</option>
                      <option value="+60">+60</option>
                      <option value="+62">+62</option>
                      <option value="+880">+880</option>
                    </select>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="flex-1 min-w-0 px-4 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 disabled:opacity-50"
                       style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="remarks" className="block text-sm font-semibold mb-2" style={{ color: theme.primary }}>
                  Remarks
                </label>
                <textarea
                  id="remarks"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleInputChange}
                  rows={3}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all duration-300 resize-none disabled:opacity-50"
                  placeholder="Any specific questions or requirements?"
                   style={{
                      borderColor: theme.colors.neutral[200],
                      background: theme.colors.neutral[50]
                    }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 sm:py-4 rounded-xl text-white font-semibold text-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: isSubmitting ? theme.colors.neutral[200] : theme.gradients.primary,
                  boxShadow: theme.shadows.lg
                }}
                whileHover={!isSubmitting ? { scale: 1.02, boxShadow: theme.shadows.xl } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? 'Submitting...' : 'Get Free Demo'}
              </motion.button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
});

ContactForm.displayName = 'ContactForm';

export default ContactForm;
