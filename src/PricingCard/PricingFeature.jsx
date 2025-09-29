import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeature = ({feature}) => {
    return (
        <p className='mt-4 flex gap-2'><CircleCheckBig></CircleCheckBig> {feature}</p>
    );
};

export default PricingFeature;