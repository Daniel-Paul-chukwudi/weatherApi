require('dotenv').config()
const express = require('express')
const axios = require('axios')

exports.getWeather= async (req,res)=>{
    try {
        const {city} = req.body

        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.api}`)
        // console.log(data);

            const entry = {
                cityName:response.data.name,
                temperture: Math.round(response.data.main.temp - 273.15)+" C",
                condition:response.data.weather[0].main,
                wind_speed:response.data.wind.speed+" m/s"
            }
            res.status(201).json({
            message:`current weather condition in ${entry.cityName}`,
            data: entry 
            })
            
    } catch (error) {
         if (error.response) {
                if (error.response.status === 404) {
                return res.status(404).json({
                    message: "city not found"
                });
                } else if (error.response.status === 401) {
                return res.status(401).json({
                    message:"Invalid api_key"});
                }
            }
        res.status(500).json({
            message:"Internal server error",
            error:error.message
        })
    }
}



