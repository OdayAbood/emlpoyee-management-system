/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage : {
        'custme' : 'linear-gradient(135deg , #4b0082 0% , #3bb2f6 100%)',
        
        
      },
      colors : {
        'main-purble' : '#673ab7b8' ,
        'dark-gray' : '#6b7280',
        'main-red' : '#e91e63d6' ,
        'main-green' : '#4caf50cc' ,
        'main-blue' : '#03a9f4',
        'hover' : '#ffffff1c'
      },
      boxShadow : {
        'custom' : '0 4px 12px rgba( 0 , 0 , 0 , 0.1)'
      },
      height: {
        '600' : '600px',
      },
      width : {
        '10%' : '10%'
      },
      maxHeight : {
        '447' : '447px'
      },
      maxWidth:{
        '575' : '575px',
      },
      backgroundColor : {
        'glass' : 'rgba(100, 482, 360, 0.2)'
      },
    },
  },
  plugins: [],
}