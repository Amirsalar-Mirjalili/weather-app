const apiKey = 'a881f321edce9aa1aeff97bb5eb56455'; 
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResults = document.getElementById('weather-results');

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fa`;
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('شهر پیدا نشد یا خطایی رخ داد.');
        }

        const data = await response.json();
        
        displayWeather(data);

    } catch (error) {
        weatherResults.innerHTML = "<p class='error'>" + error.message + "</p>";
        console.error('Fetch error:', error);
    }
}

function displayWeather(data) {
    const cityName = data.name;
    const temp = data.main.temp; 
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    
    weatherResults.innerHTML = `
        <h2>وضعیت آب و هوای ${cityName}</h2>
        <p><strong>دما:</strong> ${temp}°C</p>
        <p><strong>توضیحات:</strong> ${description}</p>
        <p><strong>رطوبت:</strong> ${humidity}%</p>
    `;
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        weatherResults.innerHTML = '<p class="error">لطفاً نام شهر را وارد کنید.</p>';
    }
});

// برای نمایش نتایج اولیه هنگام باز شدن صفحه:
// getWeatherData('تهران');