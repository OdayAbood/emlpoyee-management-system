import React from 'react'

const HomeDash = () => {
  return (
         <div className="w-full h-full bg-gray-200 ">
             <div className="flex gap-10 justify-around w-full h-72 translate-y-5 ">
                <div className="bg-main-red flex-1 rounded-xl ml-10 shadow-2xl">
                    <h1 className="text-4xl font-bold text-white text-center ">24</h1>
                    <h3  className="text-xl font-bold text-white text-center" >Tasks Complete</h3>
                </div>
                <div className="bg-main-green flex-1 rounded-xl  shadow-2xl ">
                    <h1 className="text-4xl font-bold text-white text-center">24</h1>
                    <h3  className="text-xl font-bold text-white text-center" >Tasks Complete</h3>
                </div>
                <div className="bg-main-purble flex-1 rounded-xl mr-10  shadow-2xl">
                    <h1 className="text-4xl font-bold text-white text-center">24</h1>
                    <h3  className="text-xl font-bold text-white text-center" >Tasks Complete</h3>
                </div>
            </div>
            <div className="flex gap-10 justify-around w-full h-80 mt-10 ">
                  <div className="bg-white flex-1 rounded-xl ml-10 shadow-2xl box-border p-6 font-bold text-main-blue">
                     This HTML file is a template.
      If you open it directly in the browser, you will see an empty page.

      You can add webfonts, meta tags, or analytics to this file.
      The build step will place the bundled scripts into the tag.

      To begin the development, run `npm start` or `yarn start`.
      To create a production bundle, use `npm run build` or `yarn build`.
                  </div>
                <div className="bg-white flex-1 rounded-xl mr-10  shadow-2xl "></div>
            </div>
         </div>
  )
}

export default HomeDash