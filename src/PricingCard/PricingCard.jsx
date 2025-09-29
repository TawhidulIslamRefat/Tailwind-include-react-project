import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
    const {title,price,info,features} = pricing;
    return (
        <div className='bg-teal-400 shadow-2xl rounded-[4px] p-10 flex flex-col'>
           {/* card header */}
           <div className='text-center space-y-3'>
            <h1 className='text-5xl font-semibold'>{title}</h1>
            <h3 className='text-2xl font-semibold'>{price}</h3>
            </div> 
            {/* card-body */}
            <div className='text-[18px] font-normal bg-teal-800 text-white p-2 m-3 rounded-xl flex-1 mt-10'>
              <p>{info}</p>
              {
                features.map((feature,index) =><PricingFeature key={index} feature={feature} ></PricingFeature> )
              }
            </div>
             <button className="btn w-[95%] mx-auto bg-black text-white">Subscribe</button>
        </div>
    );
};

export default PricingCard;