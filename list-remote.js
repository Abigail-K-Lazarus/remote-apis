// Fetch function
async function fetchCountriesData() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/region/europe");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayCountriesData(data);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

// Display function
function displayCountriesData(countriesArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    countriesArray.forEach(country => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
            <img src="${country.flags.png}" alt="Flag of ${country.name.common}" width="50">
            <p>
                <b>${country.name.common}</b><br>
                Capital: ${country.capital?.[0] || 'N/A'}<br>
                Population: ${country.population.toLocaleString()}<br>            
                Region: ${country.region}
            </p>
        </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// Fetch function - FIXED: removed space in URL
async function fetchUsersData() {
    try {
        const response = await fetch("https://randomuser.me/api/?results=10"); // Removed space
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayUsersData(data.results);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

// Display function - FIXED: added space between first and last name
function displayUsersData(usersArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    usersArray.forEach(user => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
            <img src="${user.picture.thumbnail}" alt="Picture of ${user.name.first} ${user.name.last}" width="50">
            <p>
                <b>${user.name.first} ${user.name.last}</b><br> <!-- Added space -->
                Email: ${user.email}<br>
                Location: ${user.location.city}, ${user.location.country}<br>            
            </p>
        </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// Fetch function - FIXED: renamed to be consistent
async function fetchRMData() {
    try {
        const response = await fetch("https://rickandmortyapi.com/api/character");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayRMData(data.results); // Pass the results array
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

// Display function - COMPLETELY FIXED: variable naming was wrong
function displayRMData(charactersArray) { // Changed parameter name
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    charactersArray.forEach(character => { // Changed from RM to character
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
            <img src="${character.image}" alt="${character.name}" width="50">
            <p>
                <b>${character.name}</b><br>
                Status: ${character.status}<br>
                Species: ${character.species}<br>            
                Origin: ${character.origin.name}
            </p>
        </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// Event listener on the parent container - FIXED: added Rick and Morty button handler
document.getElementById("button-container").addEventListener("click", function(e) {
    if (e.target.id === "btn-countries") {
        fetchCountriesData();
    } else if (e.target.id === "btn-users") {
        fetchUsersData();   
    } else if (e.target.id === "btn-rm") { // Added this condition
        fetchRMData(); // Call the fixed function
    }
});