import React from 'react'

function Btn() {
      return (
        <div className="flex justify-center gap-4 mt-6 ">
          <button className="bg-white text-black font-semibold animate-pulse  px-6 py-2 rounded hover:bg-cyan-600 transition duration-500">
            Get yours now
          </button>
    
          <button  className="bg-neutral-700 text-white animate-pulse font-semibold px-6 py-2 rounded hover:bg-cyan-500 hover:text-black transition duration-500">
            See my works
          </button>
        </div>
    
  )
}

export default Btn