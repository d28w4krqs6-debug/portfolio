import React from 'react'
import { AccordionData } from '../constants/AccordionData'

function Accordion() {
    [] = useState()
  return (
    <section className='mt-12'>
        <div className='w-5/6 grid grid-cols-2 gap-4'>
        {AccordionData.map((item)=>{
          return( 
          <div key={item.id} className=' border-b border-gray-500 text-white '>
        <div className='flex justify-between'> 
            <h2 className='text-2xl'>
                {item.title}
            </h2>
            <span className='text-2xl'>+</span>
        </div>
        <div>
            {item.description}
        </div>
            </div>
        )})}
        </div>
        </section>
  )
}

export default Accordion