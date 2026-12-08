import React from 'react'
import * as FaIcons from 'react-icons/fa6'
import { FaQuestion } from "react-icons/fa";


const CategoryCard = ({ data }) => {
    const icon = data.icon;

    const ReactIcon = FaIcons[icon] || FaQuestion

  return (
    <div className='p-5 bg-gray-950 rounded-2xl m-0 '>
      <ReactIcon size={30} className="text-amber-50" />
      <h1 className='text-amber-500 text-xl font-bold'>{data.name}</h1>
      <p className='text-amber-50 font-bold'>{data.description}</p>
    </div>
  )
}

export default CategoryCard