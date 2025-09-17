import React,{useEffect, useState} from 'react';
import Axios from "axios";
import './App.css';

function App() {


  const[weatherdata, setweatherdata] = useState({
      
      main: {},
      weather: [ {}]

  });

  


  useEffect(()=> {
    async function getdata() {
      const Api = "https://api.openweathermap.org/data/2.5/weather?&appid=d36e83c086f6b2b9605b9db089582718&q=Thalassery,India&units=metric"
      
      try
      {
        let response = await Axios.get(Api)
        
        setweatherdata(response.data)

        console.log(response.data.main.temp)
        console.log(response.data)

      }
      catch(err)
      {
        console.log(err)
      }
    }
    getdata()
  }, [])




  return(
    <div className='home-container'>
    <div className='main-container'>
      <div className='card'> 
        <h1> {weatherdata?.name} </h1>
        <h1> {weatherdata?.main?.temp} °C </h1>
        <h1> {weatherdata?.weather[0]?.main} </h1>
        <h6> {weatherdata?.weather?.[0]?.description} </h6>
      </div>
    </div>
  </div>
  
  )
}

export default App;
