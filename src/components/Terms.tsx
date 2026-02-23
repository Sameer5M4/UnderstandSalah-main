import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <section id="terms" className="py-20 px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-gray-600">Conditions</span>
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h3>
              <p className="leading-relaxed">
                By accessing and using UnderstandSalah services, you accept and agree to be bound by the terms and 
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h3>
              <p className="leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of UnderstandSalah materials for personal, 
                non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>modify or copy the materials</li>
                <li>use the materials for any commercial purpose or for any public display</li>
                <li>attempt to reverse engineer any software contained in UnderstandSalah</li>
                <li>remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-purple-50 border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Islamic Content Disclaimer</h3>
              <p className="leading-relaxed">
                All Islamic content provided through UnderstandSalah has been reviewed by qualified Islamic scholars. 
                However, users are encouraged to consult with their local Islamic authorities for matters of religious 
                interpretation and practice. We strive for accuracy but recommend verification of religious content 
                through multiple authentic sources.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-amber-50 border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">4. User Accounts and Responsibilities</h3>
              <p className="leading-relaxed mb-4">
                When creating an account with us, you must provide information that is accurate, complete, and current 
                at all times. You are responsible for safeguarding the password and for all activities that occur under your account.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Use the service in accordance with Islamic principles</li>
                <li>Respect the religious nature of the content and community</li>
                <li>Not share inappropriate or offensive content</li>
                <li>Maintain confidentiality of your account credentials</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-red-50 border border-red-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">5. Prohibited Uses</h3>
              <p className="leading-relaxed mb-4">
                You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts. 
                Specifically prohibited are:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Harassment, abuse, or harm to another person</li>
                <li>Use of false or misleading information</li>
                <li>Distribution of viruses or malicious code</li>
                <li>Violation of any applicable laws or regulations</li>
                <li>Content that contradicts Islamic teachings</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-teal-50 border border-teal-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">6. Service Availability</h3>
              <p className="leading-relaxed">
                We strive to maintain continuous service availability but cannot guarantee uninterrupted access. 
                Services may be temporarily unavailable for maintenance, updates, or due to circumstances beyond our control. 
                We will provide advance notice of planned maintenance when possible.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property Rights</h3>
              <p className="leading-relaxed">
                The service and its original content, features, and functionality are and will remain the exclusive 
                property of UnderstandSalah and its licensors. The service is protected by copyright, trademark, 
                and other laws. Our trademarks and trade dress may not be used without our prior written consent.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-pink-50 border border-pink-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">8. Termination</h3>
              <p className="leading-relaxed">
                We may terminate or suspend your account and bar access to the service immediately, without prior 
                notice or liability, under our sole discretion, for any reason whatsoever including but not limited 
                to a breach of the Terms.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Terms</h3>
              <p className="leading-relaxed">
                We reserve the right to modify or replace these Terms at any time. If a revision is material, 
                we will provide at least 30 days notice prior to any new terms taking effect.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h3>
              <p className="leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="mt-4 space-y-2">
                <p><strong>Email:</strong> legal@understandsalah.com</p>
                <p><strong>Address:</strong> UnderstandSalah Legal Department</p>
                <p className="text-sm text-gray-600 mt-4">
                  These terms are governed by and construed in accordance with applicable laws, 
                  with respect to Islamic principles and local regulations.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Terms;