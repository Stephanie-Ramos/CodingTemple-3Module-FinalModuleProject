// Utility function to display images
function displayImage(containerId, url) {
    const container = document.getElementById(containerId); // Example: if containerId is "cat-output", this finds <div id="cat-output"></div>.
    container.innerHTML = ''; // removes previous images or text so that only the new image will show.
    const img = document.createElement('img'); // Creates a new <img> element in memory that will eventually hold the image you want to show.
    img.src = url; // Sets the src attribute of the <img> element to the provided URL.
    container.appendChild(img); // Adds the <img> element inside the container in the DOM.
}

// REUSABLE LOADING MESSAGE
function showLoading(container, message) {
    container.textContent = message;
}

// RANDOM DOG
async function getDogImage() { // The async keyword allows us to use await inside the function, which makes it easier to work with promises like fetch().
    const container = document.getElementById('dog-output');

    try {
        container.textContent = 'Loading...';

        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random'
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        displayImage('dog-output', data.message);

    } catch (error) {
        container.textContent = 'Unable to load dog image.';
        console.error('Dog API Error:', error);
    }
//     {
//   "message": "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg",
//   "status": "success"
// }
}

// RANDOM CAT
async function getCatImage() {
    const container = document.getElementById('cat-output');

    try {
        container.textContent = 'Loading cat image...';

        const response = await fetch(
            'https://api.thecatapi.com/v1/images/search'
        );

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if the API returned a cat image
        if (!data.length || !data[0].url) {
            throw new Error('No cat image found.');
        }

        // Display the cat image
        displayImage('cat-output', data[0].url);

    } catch (error) {
        container.textContent = 'Unable to load cat image. Please try again.';

        console.error('Cat API Error:', error);
    }

// API RESPONSE EXAMPLE:
// [
//   {
//     "id": "abc",
//     "url": "https://cdn2.thecatapi.com/images/abc.jpg",
//     "width": 1200,
//     "height": 800
//   }
// ]
}

// WEATHER
async function getWeather() {
    // Get the output container
    const container = document.getElementById('weather-output');

    try {
        // Show loading message
        container.textContent = 'Loading weather...';

        const response = await fetch(
            'https://api.open-meteo.com/v1/forecast?latitude=34.0522&longitude=-118.2437&hourly=temperature_2m'
        );

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if weather data is available
        if (!data.hourly?.time?.length || !data.hourly?.temperature_2m?.length) {
            throw new Error('Weather data is unavailable.');
        }

        // Clear any previous content in the container
        container.innerHTML = '';

        // Show the current hour temperature
        const currentHourIndex = 0; // first hour in the hourly forecast array
        const currentTime = data.hourly.time[currentHourIndex];
        const currentTemp = data.hourly.temperature_2m[currentHourIndex];

        // Display the temperature
        container.textContent = `${currentTime}: ${currentTemp}°C`;

    } catch (error) {
        container.textContent = 'Unable to load weather. Please try again.';

        console.error('Weather API Error:', error);
    }
}

// CURRENCY (USD -> EUR)
async function getExchangeRates() {
    const container = document.getElementById('currency-output');

    try {
        showLoading(container, 'Loading exchange rate...');

        const response = await fetch(
            'https://v6.exchangerate-api.com/v6/654e4290839e7e5bf46b1a39/latest/USD'
        );

        // Check HTTP response
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert API response into JSON
        const data = await response.json();

        // Check ExchangeRate-API response
        if (data.result !== 'success') {
            throw new Error(
                `ExchangeRate API Error: ${data['error-type']}`
            );
        }

        // Check if EUR rate exists
        const rate = data.conversion_rates?.EUR;

        if (typeof rate !== 'number') {
            throw new Error('EUR exchange rate is unavailable.');
        }

        // Display exchange rate
        container.textContent = `💱 1 USD = ${rate.toFixed(2)} EUR`;

    } catch (error) {
        container.textContent = 'Unable to load exchange rates. Please try again.';

        console.error('Currency API Error:', error);
    }
}

// MOVIES (TMDB - TRENDING)
async function getMovies() {
    // Get the output container
    const container = document.getElementById('movies-output');

    try {
        // Show loading message
        showLoading(container, 'Loading trending movies...');

        const response = await fetch(
            'https://api.themoviedb.org/3/trending/movie/week?api_key=76b21021c2918f36c46e296f79b002c4'
        );

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if TMDB returned an error
        if (data.success === false) {
            throw new Error(data.status_message || 'TMDB API request failed.');
        }

        // Check if movie results are available
        if (!Array.isArray(data.results) || data.results.length === 0) {
            throw new Error('No trending movies found.');
        }

        // Clear previous content
        container.innerHTML = '';

        // Get top 5 movies
        data.results.slice(0, 5).forEach(movie => {
            const div = document.createElement('div');

            div.textContent = `🎬 ${movie.title}`;

            container.appendChild(div);
        });

    } catch (error) {
        container.textContent = 'Unable to load trending movies. Please try again.';

        console.error('Movies API Error:', error);
    }
}

// GITHUB USER
async function getGitHubUser() {
    const username = 'octocat'; // you can change this

    // Get the output container
    const container = document.getElementById('github-output');

    try {
        // Show loading message
        container.textContent = 'Loading GitHub user...';

        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if GitHub user data is available
        if (!data.login) {
            throw new Error('GitHub user not found.');
        }

        // Clear any previous content in the container
        container.innerHTML = '';

        // Display GitHub user information
        container.innerHTML = `
            <p>👤 ${data.login}</p>
            <p>📦 Repos: ${data.public_repos}</p>
            <p>👥 Followers: ${data.followers}</p>
        `;

    } catch (error) {
        container.textContent = 'Unable to load GitHub user. Please try again.';

        console.error('GitHub API Error:', error);
    }
}

// JOKE
async function getJoke() {
    // Get the output container
    const container = document.getElementById('joke-output');

    try {
        // Show loading message
        container.textContent = 'Loading joke...';

        const response = await fetch(
            'https://v2.jokeapi.dev/joke/Any'
        );

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if the API returned an error
        if (data.error) {
            throw new Error('Joke API returned an error.');
        }

        // Clear any previous content in the container
        container.innerHTML = '';

        // Display the joke based on its type
        if (data.type === 'single') {
            container.textContent = data.joke;
        } else if (data.type === 'twopart') {
            container.innerHTML = `
                <p>${data.setup}</p>
                <p><strong>${data.delivery}</strong></p>
            `;
        } else {
            throw new Error('Unexpected joke format.');
        }

    } catch (error) {
        container.textContent = 'Unable to load a joke. Please try again.';

        console.error('Joke API Error:', error);
    }
}


// PUBLIC APIS (MEDIASTACK - NEWS)
async function getPublicApiInfo() {
    // Get the output container
    const container = document.getElementById('publicapi-output');

    try {
        // Show loading message
        showLoading(container, 'Loading latest news...');

        // Build the API URL
        const url = new URL('https://api.apilayer.net/mediastack/v1/news');

        url.search = new URLSearchParams({
            access_key: 'ddb2bff352642e86af8fe85af1c7f5a0',
            keywords: 'tennis',
            countries: 'us,gb,de',
            limit: '5'
        });

        // Fetch news articles
        const response = await fetch(url);

        // Check if the API request was successful
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert the API response into JSON
        const data = await response.json();

        // Check if the API returned an error
        if (data.error) {
            throw new Error(
                data.error.message || 'Mediastack API request failed.'
            );
        }

        // Check if news articles are available
        if (!Array.isArray(data.data) || data.data.length === 0) {
            throw new Error('No news articles found.');
        }

        // Clear previous content
        container.innerHTML = '';

        // Display the top 5 news articles
        data.data.slice(0, 5).forEach(article => {
            const div = document.createElement('div');

            const title = document.createElement('h3');
            title.textContent = article.title || 'Untitled article';

            const description = document.createElement('p');
            description.textContent =
                article.description || 'No description available.';

            const source = document.createElement('p');
            source.textContent = `📰 Source: ${article.source || 'Unknown'}`;

            const link = document.createElement('a');
            link.href = article.url;
            link.textContent = 'Read Full Article';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            div.appendChild(title);
            div.appendChild(description);
            div.appendChild(source);
            div.appendChild(link);

            container.appendChild(div);
        });

    } catch (error) {
        container.textContent =
            'Unable to load news articles. Please try again.';

        console.error('Mediastack API Error:', error);
    }
}


