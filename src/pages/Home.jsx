import React from 'react'
import { getCategories } from '../api'
import { useState } from 'react'
import { useEffect } from 'react'
import CategoryCard from '../components/CategoryCard'

const Home = () => {
    const [categories, setCategories] = useState(null)

    useEffect(() => {
      getCategories().then(setCategories)
    }, [])
    
    categories && console.log(categories)

  return (
    <div className='grid grid-cols-1 min-[520px]:grid-cols-2 min-[670px]:grid-cols-4 gap-4 p-2'>
      {categories && categories.map(obj => (
        <CategoryCard key={obj.id} data={obj} />
      ))}
    </div>
  )
}

export default Home

