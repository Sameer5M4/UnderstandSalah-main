import React from 'react';
import ParallaxTemplateShowcase from '@/components/ParallaxTemplateShowcase';
import { theme } from '@/utils/theme';

export default function TemplatesPage() {
    return (

        <div className="min-h-screen " >
            <ParallaxTemplateShowcase speed={-30} />
        </div>
    );
}
