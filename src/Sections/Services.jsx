import React from 'react'
import Button from '../Components/Button'
import { Server, Laptop,Brush,Zap } from 'lucide-react'


const data = [
    {
        id:1,
        title:"Front-end Dev",
        description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, dolorum veritatis. Eum consectetur mollitia praesentium accusantium sunt ullam est accusamus. Voluptate rerum, quia commodi mollitia consectetur quaerat vitae necessitatibus accusamus?",
        icon: <Laptop/>
    },
    {
        id:2,
        title:"Back-end Dev",
        description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, dolorum veritatis. Eum consectetur mollitia praesentium accusantium sunt ullam est accusamus. Voluptate rerum, quia commodi mollitia consectetur quaerat vitae necessitatibus accusamus?",
        icon:<Server/>
    },
    {
        id:3,
        title:"Ui/Ux Designer",
        description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, dolorum veritatis. Eum consectetur mollitia praesentium accusantium sunt ullam est accusamus. Voluptate rerum, quia commodi mollitia consectetur quaerat vitae necessitatibus accusamus?",
        icon:<Brush/>,
    },
    {
        id:4,
        title:"Cloud",
        description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, dolorum veritatis. Eum consectetur mollitia praesentium accusantium sunt ullam est accusamus. Voluptate rerum, quia commodi mollitia consectetur quaerat vitae necessitatibus accusamus?",
        icon:<Zap/>
    }
    
]


function Services() {
    return (
    <section className='flex'>
    <div className='text-white'>
    <div>
        <h2>My Services</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, dolorum veritatis. Eum consectetur mollitia praesentium accusantium sunt ullam est accusamus. Voluptate rerum, quia commodi mollitia consectetur quaerat vitae necessitatibus accusamus?</p>
        <Button name='Learn more' background='bg-white text-black p-2 rounded-sm'/>
    </div>
    </div>
    <div className='text-white'>
        {data.map((Item)=>{
        return(
        <div key={Item.id} className='flex'> 
        <span>{Item.icon}</span>
        <span>
            <h2>{Item.title}</h2>
            <p>{Item.description}</p>
        </span>
        </div>
        )
    })}
    </div>
    </section>
    )
}

export default Services