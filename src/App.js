import React,{useEffect, useState} from 'react';
import Axios from "axios";
import './App.css';

function App() {


  const[weatherdata, setweatherdata] = useState({
      
      main: {},
      weather: [ {}]

  });

  
  const [city, setcity] = useState("Thalassery");
  const [searchCity, setSearchCity] = useState("");

  //useEffect(()=> {
    async function getdata(selectedCity) {
      const Api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d36e83c086f6b2b9605b9db089582718&units=metric`;
      
      try
      {
        let response = await Axios.get(Api)
        
        setweatherdata(response.data)

        console.log(response.data.main.temp)
        console.log(response.data)

      }
      catch(err)
      {
        console.log("Error:",err)
        alert("City not found, try again!")
      }
    }
    //getdata()
  //}, [])

  useEffect(()=> {
    getdata(city);
  }, [city]);

  const handleSearch = () => {
    if (searchCity.trim() !== "")
    {
      setcity(searchCity);
    }
  }




  return(
    <div className='home-container'>
    <div className='main-container'>


    <div className="searchbar">
      <input
        type='text'
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
        placeholder='Enter City name'
      />
      <button onClick={handleSearch}> Search </button>
    </div>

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
