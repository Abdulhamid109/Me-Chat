import React from 'react'
import { useNavigate } from 'react-router-dom'


const GetstartedPage = () => {
    const navigator = useNavigate();

    const handleNavigation = () => {
        navigator("/login");
    }
    return (
        <div className='bg-gradient-to-l gap-20 from-blue-200 to-blue-900 flex flex-col justify-center items-center w-screen h-screen font-bold text-3xl'>This is my wonderfull get started Page..
            <div className='flex justify-center items-center'>
                <button className='bg-blue-600 rounded-md p-2 text-xl font-light shadow-2xl shadow-white border-amber-900 cursor-pointer border hover:scale-105 hover:transition-all hover:transform-3d' onClick={handleNavigation}>Get Started with the flow</button>
            </div>
        </div>
    )
}

export default GetstartedPage