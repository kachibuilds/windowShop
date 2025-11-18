import React from 'react'
import { PiPencilSimple, PiShare, PiShieldCheckLight } from "react-icons/pi";
import { HiOutlinePhoto } from "react-icons/hi2";

const stepsData = [
    {
        icon: <PiPencilSimple className="w-6 h-6 text-black" />,
        title: "Create Your Shop",
        description: "Easily set up your online shop and showcase your products."
    },
    {
        icon: <HiOutlinePhoto className="w-6 h-6 text-black" />,
        title: "Add Your Products",
        description: "Upload your product images, descriptions, and prices."
    },
    {
        icon: <PiShare className="w-6 h-6 text-black" />,
        title: "Share Your Link",
        description: "Share your unique shop link with customers on social media."
    },
    {
        icon: <PiShieldCheckLight className="w-6 h-6 text-black" />,
        title: "Build Trust",
        description: "Earn a public Trust score based on customer feedback and reviews."
    }
];

const HowItWorks = () => {
    return (
        <div className='w-full'>
            <h2 className='text-2xl font-bold mb-8'>How It Works</h2>
            
            <div className="relative pl-8 sm:pl-0"> 
                
                <div className="absolute left-2 sm:left-4 top-0 bottom-9 w-px bg-black/40"></div>

                {stepsData.map((step, index) => (
                    <div key={index} className="flex items-start mb-10 relative">
                        
                        <div className="absolute -left-0.5 sm:left-1 top-0 w-7 h-7 rounded-full bg-white flex items-center justify-center z-10">
                            {step.icon}
                        </div>
                        
                        <div className="ml-6 sm:ml-12">
                            <div className="flex items-center space-x-2 mb-1">
                                <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                            </div>
                            <p className="text-green-500 text-base">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HowItWorks