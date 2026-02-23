import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <section id="privacy" className="py-20 px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Policy</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Last updated: January 2025
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="prose prose-lg max-w-none"
        >
          <div className="space-y-8 text-gray-700">
            <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Privacy</h3>
              <p className="leading-relaxed">
                At UnderstandSalah, we understand the sacred nature of your spiritual journey and are committed to 
                protecting your privacy. This policy explains how we collect, use, and safeguard your personal information 
                in accordance with Islamic principles of trust (Amanah) and privacy (Sitr).
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h4>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Name and contact information</li>
                    <li>Account credentials</li>
                    <li>Prayer preferences and settings</li>
                    <li>Learning progress and achievements</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Usage Information</h4>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>App usage patterns and interactions</li>
                    <li>Device information and technical specifications</li>
                    <li>Location data (only for prayer times, if permitted)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-purple-50 border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h3>
              <p className="leading-relaxed mb-4">
                We use your information solely to enhance your Islamic learning experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide personalized prayer times and educational content</li>
                <li>Track your learning progress and provide recommendations</li>
                <li>Send important updates about Islamic events and features</li>
                <li>Improve our services based on usage patterns</li>
                <li>Ensure the security and integrity of our platform</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-amber-50 border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing</h3>
              <p className="leading-relaxed mb-4">
                We respect your privacy and follow Islamic principles of confidentiality. We never sell your personal data and only share information in these limited circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>With trusted service providers who help operate our platform (under strict confidentiality agreements)</li>
                <li>To protect the rights, property, or safety of UnderstandSalah, our users, or others</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-red-50 border border-red-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h3>
              <p className="leading-relaxed mb-4">
                We implement industry-standard security measures to protect your information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>End-to-end encryption for sensitive data</li>
                <li>Secure servers with regular security audits</li>
                <li>Limited access to personal information by authorized personnel only</li>
                <li>Regular security training for all team members</li>
                <li>Compliance with international data protection standards</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-teal-50 border border-teal-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights and Choices</h3>
              <p className="leading-relaxed mb-4">
                You have complete control over your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Correction:</strong> Update or correct your information</li>
                <li><strong>Deletion:</strong> Request deletion of your account and data</li>
                <li><strong>Portability:</strong> Export your data in a standard format</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">6. Children's Privacy</h3>
              <p className="leading-relaxed">
                We take special care with children's data, recognizing our responsibility as educators. For users under 13, 
                we require parental consent and limit data collection to what's necessary for educational purposes. 
                Parents can review, modify, or delete their child's information at any time.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-pink-50 border border-pink-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies and Tracking</h3>
              <p className="leading-relaxed mb-4">
                We use cookies and similar technologies to enhance your experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Remember your preferences and settings</li>
                <li>Analyze usage patterns to improve our service</li>
                <li>Ensure security and prevent fraud</li>
                <li>You can control cookie settings in your browser</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">8. International Data Transfers</h3>
              <p className="leading-relaxed">
                If you access our services from outside our primary server locations, your data may be transferred 
                internationally. We ensure all transfers comply with applicable data protection laws and maintain 
                the same level of security and privacy protection.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">9. Updates to This Policy</h3>
              <p className="leading-relaxed">
                We may update this privacy policy to reflect changes in our practices or for legal reasons. 
                We'll notify you of any material changes via email or through our app, and will always post 
                the most current version on our website.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-100 border border-emerald-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Us</h3>
              <p className="leading-relaxed mb-4">
                If you have any questions about this privacy policy or how we handle your data, please contact our Privacy Team:
              </p>
              <div className="space-y-2">
                <p><strong>Email:</strong> privacy@understandsalah.com</p>
                <p><strong>Data Protection Officer:</strong> dpo@understandsalah.com</p>
                <p><strong>Mailing Address:</strong> UnderstandSalah Privacy Department</p>
                <p className="text-sm text-gray-600 mt-4">
                  We commit to responding to all privacy inquiries within 30 days and will work with you to resolve any concerns 
                  in accordance with Islamic principles of justice and fairness.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Privacy;