import React from 'react';
import PartnershipOpportunities from '@/components/PartnershipOpportunities';
import WhyPartner from '@/components/WhyPartner';


export default function PartnerPage() {
    return (
        <section className="min-h-screen py-20 px-6">

            <section id="partnership-opportunities" className="mb-12">
                <PartnershipOpportunities />
                {/* Content for partnership opportunities */}
            </section>
            <section id="why-partner" className="mb-12">

                <WhyPartner />
            </section>

        </section>
    );
}
