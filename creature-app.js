// DOM elements
const input = document.getElementById('search-input');
const screenDisplay = document.querySelector('.screen-display');
const creatureName = document.getElementById('creature-name');
const creatureId = document.getElementById('creature-id');
const creatureWeight = document.getElementById('weight');
const creatureHeight = document.getElementById('height');
const creatureTypes = document.getElementById('types');
const specialName = document.getElementById('name');
const specialDesc = document.getElementById('description');
const creatureHp = document.getElementById('hp');
const creatureAtt = document.getElementById('attack');
const creatureDef = document.getElementById('defense');
const specialAtt = document.getElementById('special-attack');
const specialDef = document.getElementById('special-defense');
const creatureSpeed = document.getElementById('speed');
const searchBtn = document.getElementById('search-button');
const indexBtn = document.getElementById('index-btn');
const indexTable = document.getElementById('creature-index-table');

// API URLs
const creatureList = 'https://rpg-creature-api.freecodecamp.rocks/api/creatures';

// fetches data from freeCodeCamp
const fetchData = async () => {
    try {
        const res = await fetch(creatureList);
        const data = await res.json();
        displayCreatures(data);
    } catch (err) {
        console.log(err);
    }
}

fetchData();

// displays creature index for user to know what to search for
const displayCreatures = (data) => {
    data.forEach((item) => {
        const { id, name } = item;

        // adds creature name and id to the index
        indexTable.innerHTML += `
            <tbody>
                 <tr>
                    <td>${id}</td>
                    <td>${name}</td>
                </tr>
            </tbody>`
    });
}

// fetches details for each individual creature from freeCodeCamp
const fetchCreatureDetails = async () => {
    const creatureDetails = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${input.value.toLowerCase()}`;

    try {
        const res = await fetch(creatureDetails);
        const data = await res.json();
        console.log(data);
        displayCreatureDetails(data);
    } catch (err) {
        console.log(err);
        alert('Creature not found');
    }
}

// displays the details on the creature-dex screen
const displayCreatureDetails = (data) => {
    console.log(data)
    screenDisplay.style.display = 'block';
    
    const {
        id,
        name,
        weight,
        height,
        special,
        stats,
        types
    } = data;

    creatureName.textContent = name.toUpperCase();
    creatureId.textContent = `#${id}`;
    creatureWeight.textContent = `Weight:${weight}`;
    creatureHeight.textContent = `Height:${height}`;

    const { name: specialAbilityName, description } = special;

    specialName.textContent = `${specialAbilityName}:`;
    specialDesc.textContent = description;

    creatureHp.textContent = '';
    creatureAtt.textContent = '';
    creatureDef.textContent = '';
    specialAtt.textContent = '';
    specialDef.textContent = '';
    creatureSpeed.textContent = '';
    stats.forEach((stat) => {
        const { base_stat, name: statName } = stat;
        const creatureStat = document.getElementById(statName);

        if (creatureStat) {
            creatureStat.textContent = base_stat;
        }
    });

    creatureTypes.innerHTML = '';
    types.forEach((type) => {
        const { name: typeName } = type;

        creatureTypes.innerHTML += `
            <div class="${typeName} box">
                <p>${typeName.toUpperCase()}</p>
            </div>`
    });
}

// event listeners
searchBtn.addEventListener('click', fetchCreatureDetails);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        fetchCreatureDetails();
    }
});

indexBtn.addEventListener('click', () => {
    document.querySelector('.creature-dex-right-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// cspell:ignore defense