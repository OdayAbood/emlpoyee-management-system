import React from 'react'
import SignIn from '../authentication/SignIn'

const Home = () => {
  return (
    <div className="w-full h-full bg-gray-200">
            {/* <h1 className="text-4xl font-bold">Welcome</h1> */}
            <SignIn/>
           
    </div>
  )
}

export default Home