let valsear = document.getElementById('ValueSearch')
let city = document.getElementById('city')
let tempe = document.getElementById('tempe')
let desc = document.querySelector('.desc')
let cloud = document.getElementById('clouds')
let rain = document.getElementById('rain')
let pressu = document.getElementById('pressu')

let form = document.querySelector('form')

const API_KEY = 'f5ce5dc8080e4b9a8f5132224252907'
const API_URL = 'http://api.weatherapi.com/v1/current.json'

async function getWeatherData(cityName) {
    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}&q=${cityName}&aqi=no`)
        
        if (!response.ok) {
            throw new Error('City not found')
        }
        
        const data = await response.json()
        return data
    } catch (error) {
        console.error('Error fetching weather data:', error)
        alert('City not found. Please try again.')
        return null
    }
}

function getFlagUrl(countryCode) {
    return `https://flagsapi.com/${countryCode}/shiny/32.png`
}

function updateWeatherDisplay(data) {
    // Update city name and flag
    city.querySelector('figcaption').textContent = data.location.name
    city.querySelector('img').src = getFlagUrl(data.location.country.substring(0, 2).toUpperCase())
    city.querySelector('img').alt = data.location.country
    
    // Update temperature and weather icon
    const tempImg = tempe.querySelector('img')
    const tempSpan = tempe.querySelector('span')
    
    tempImg.src = `https:${data.current.condition.icon}`
    tempImg.alt = data.current.condition.text
    tempSpan.textContent = Math.round(data.current.temp_c)
    
    desc.textContent = data.current.condition.text
    
    cloud.textContent = data.current.cloud
    
    rain.textContent = data.current.precip_mm + 'mm'
    
    pressu.textContent = data.current.wind_kph
}

// Event listener for form submission
form.addEventListener('submit', async function(event) {
    event.preventDefault()
    
    const cityName = valsear.value.trim()
    
    if (!cityName) {
        alert('Please enter a city name')
        return
    }
    
    desc.textContent = 'Loading...'
    
    const weatherData = await getWeatherData(cityName)
    
    if (weatherData) {
        updateWeatherDisplay(weatherData)
        valsear.value = '' 
    }
})