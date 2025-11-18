import React from 'react'

function FeaturesBox({icon, title, description}) {
  return (
   <div className="p-6 border border-gray-300 rounded-xl hover:shadow-lg transition duration-300 ease-in-out flex flex-col items-start bg-white h-full w-full">  
        <div className="text-3xl text-gray-800 mb-4">
            {icon} 
        </div>
        
        <h3 className="text-lg font-bold mb-1.5 text-gray-900">
            {title}
        </h3>
        
        <p className="text-sm text-green-500">
            {description}
        </p>
    </div>
  )
}

export default FeaturesBox