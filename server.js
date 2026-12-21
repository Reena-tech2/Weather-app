import express from "express";
import http from "http";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
const PORT = process.env.PORT||8080;
const API_KEY = process.env.API_KEY;

const app = express();
app.use(cors());
app.use(express.static("frontend")); //this allow browser to access your HTML, CSS and JavaScript files.
const server = http.createServer(app);
app.get("/api/weather", async(req, res) => {

  const city_name = req.query.city;
  if (!city_name) {
    return res.status(400).json({
      message: "City name is required",
      data: null,
    });
   }
    
        try{
         
     const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}&units=metric`);
    
      if (!response.ok) {
        
      return res.status(response.status).json({
        message: "Could not get weather for this city",
        data: null,
      });
    }
    
    const data = await response.json();
  

    const weatherInfo ={
      city: data.name,
      main: data.weather[0].main,
      description: data.weather[0].description,
      temp: data.main.temp,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      feelsLike: data.main.feels_like,
    }
     return res.json({
      message: "Weather fetched successfully",
      data: weatherInfo,
    });
        }
    catch(error){
      res.status(400).json({
      message: error.message,
      data: null,
    });
        }
    });




server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
