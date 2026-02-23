import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../utils/theme';
import ProductOverview from "@/components/ProductOverview";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import UsageLocation from "@/components/UsageLocation";
import BenefitsAtAGlance from "@/components/BenefitsAtAGlance";
import { ArrowDown, Sparkles } from 'lucide-react';

export default function ProductPage() {
    

    return (
        <div
            className="min-h-screen relative overflow-hidden "
            style={{ background: theme.gradients.light.primary }}
        >



            {/* Section 1: Product Overview */}
            <div

                id='product-overview'
                className="relative z-10"
                
            >
                <ProductOverview />


            </div>

            {/* Section 2: Features */}
            <div
                id='features'
                className="relative z-10"
            >


                <Features />


            </div>

            {/* Section 3: How It Works */}
            <div
                id='how-it-works'
                className="relative z-10"
            >


                <HowItWorks />
            </div>

            {/* Section 4: Benefits at a Glance */}
            <div
                id='benefits-at-a-glance'
                className="relative z-10"
            >
                <BenefitsAtAGlance />
            </div>

            {/* Section 5: Where Can It Be Used */}
            <div
                id='where-can-it-be-used'
                className="relative z-10"
            >


                <UsageLocation />
            </div>


        </div>
    );
}
