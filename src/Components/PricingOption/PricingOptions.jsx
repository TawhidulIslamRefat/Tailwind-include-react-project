import React, { use } from 'react';
import PricingCard from '../../PricingCard/PricingCard';

const PricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    return (
        <div className='max-w-[1800px] mx-auto'>
            <h1 className='text-4xl text-center mt-8 font-bold'>Get Our MemberShip</h1>
            <div className='grid md:grid-cols-3 gap-8 mt-5'>
                {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;