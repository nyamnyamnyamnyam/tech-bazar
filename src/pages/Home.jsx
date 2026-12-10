import React, { useContext } from 'react'
import CategoryCard from '../components/CategoryCard'
import { CategContext } from '../components/CategContext'

const Home = () => {
  const { categories } = useContext(CategContext)

  return (
    <div className='grid grid-cols-1 min-[520px]:grid-cols-2 min-[670px]:grid-cols-4 gap-4 p-2'>
      {categories && categories.map(obj => (
        <CategoryCard key={obj.id} data={obj} />
      ))}
    </div>
  )
}

export default Home
