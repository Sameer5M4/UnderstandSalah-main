import React from 'react';
import TermsConditions from '../components/TermsConditions';
import PrivacyPolicy from '../components/PrivacyPolicy';
import { theme } from '../utils/theme';
import AboutUs from '../components/AboutUs';

export default function ContactPage() {
  return (
    <section
      className=''
      style={{ background: theme.gradients.light.primary }}

    >
      <AboutUs />
      <TermsConditions />
      <PrivacyPolicy />
    </section>
  );
}
