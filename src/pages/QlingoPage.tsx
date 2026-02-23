import React from 'react';
import QlingoFeatures from '@/components/QlingoFeatures';
import { theme } from '@/utils/theme';

export default function QlingoPage() {
    return (
        < div className={`bg-[${theme.gradients.hero}]`}>

            <QlingoFeatures />


        </div>
    );
}
