var selectedPokemon;
var pokemonChart;
var teamStatsChart;

async function searchPokemon() {
    const name = document.getElementById('pokemonSearch').value.toLowerCase();
    const res = await fetch('/api/pokemon/' + name);

    if (res.status != 200) {
        alert('Pokémon not found. Please try again.'); 
        return;
    }

    const data = await res.json();
    selectedPokemon = data;

    document.getElementById('pokemonName').innerHTML = 
    '<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/great-ball.png" width="30" alt="Great Ball"> ' 
    + data.name + 
    ' <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/great-ball.png" width="30" alt="Great Ball">';
    document.getElementById('pokemonImage').src = data.sprites.front_default;

    const types = [];
    data.types.forEach((type) => {
        types.push(' ' + type.type.name);
    });

    const abilities = [];
    data.abilities.forEach((ability) => {
        abilities.push(' ' + ability.ability.name);
    });

    document.getElementById('pokemonType').innerHTML = '<b>Type:</b>' + types;
    document.getElementById('pokemonAbilities').innerHTML = '<b>Abilities:</b>' + abilities;
    document.getElementById('pokemonHeight').innerHTML = '<b>Height:</b> ' + (data.height * 0.328084).toFixed(1) + ' ft';
    document.getElementById('pokemonWeight').innerHTML = '<b>Weight:</b> ' + (data.weight * 0.220462).toFixed(1) + ' lbs';
    document.getElementById('pokemonInfo').style.display = 'block';
    showPokemonChart(data);
}

function showPokemonChart(data) {
    const stats = [];
    const values = [];

    data.stats.forEach((stat) => {
        stats.push(stat.stat.name);
        values.push(stat.base_stat);
    });

    if (pokemonChart) {
        pokemonChart.destroy();
    }

    pokemonChart = new Chart(document.getElementById('pokemonChart'), {
        type: 'radar',
        data: {
            labels: stats,
            datasets: [{
                label: data.name + ' Base Stats',
                data: values,
                borderColor: 'rgb(65, 105, 150)'
            }]
        }
    });
}

async function loadPokemonTeam() {
    try {
        const res = await fetch('/api/team');

        if (!res.ok) {
            throw new Error('Unable to load team.');
        }

        const team = await res.json();

        document.getElementById('teamCount').textContent =
            team.length + '/6 Pokémon';

        document.getElementById('dashboardTeamCount').textContent =
            team.length + '/6';

        const pokemonTeam = document.getElementById('pokemonTeam');
        pokemonTeam.innerHTML = '';

        if (team.length === 0) {
            pokemonTeam.innerHTML = '<p>Your team is currently empty!</p>';

            document.getElementById('averageBST').textContent = '0';
            document.getElementById('uniqueTypes').textContent = '0';
            document.getElementById('teamTypeBreakdown').innerHTML =
                '<p>Add Pokémon to see your team statistics!</p>';

            if (teamStatsChart) {
                teamStatsChart.destroy();
                teamStatsChart = null;
            }

            return;
        }

        const pokemonData = await Promise.all(
            team.map(async (pokemon) => {
                const response = await fetch(
                    '/api/pokemon/' + pokemon.pokemon_name
                );

                if (!response.ok) {
                    throw new Error('Unable to load Pokémon information.');
                }

                return {
                    ...pokemon,
                    details: await response.json()
                };
            })
        );

        pokemonData.forEach((pokemon) => {
            const teamMember = document.createElement('div');

            const name = document.createElement('h3');
            name.textContent = pokemon.pokemon_name;

            const image = document.createElement('img');
            image.src = pokemon.details.sprites.front_default;
            image.alt = pokemon.pokemon_name;

            const button = document.createElement('button');
            button.textContent = 'Remove';

            button.onclick = function() {
                removePokemon(pokemon.id);
            };

            teamMember.appendChild(name);
            teamMember.appendChild(image);
            teamMember.appendChild(button);

            pokemonTeam.appendChild(teamMember);
        });

        calculateTeamStats(pokemonData);

    } catch (error) {
        console.error(error);
        alert('Unable to load your Pokémon team.');
    }
}

function calculateTeamStats(team) {

    const statTotals = {
        hp: 0,
        attack: 0,
        defense: 0,
        'special-attack': 0,
        'special-defense': 0,
        speed: 0
    };

    const typeCounts = {};
    
    let totalBST = 0;

    team.forEach((pokemon) => {
        const data = pokemon.details;

        data.stats.forEach((stat) => {

            statTotals[stat.stat.name] += stat.base_stat;
            totalBST += stat.base_stat;

        });

        data.types.forEach((type) => {

            const typeName = type.type.name;

            if (typeCounts[typeName]) {
                typeCounts[typeName]++;
            } else {
                typeCounts[typeName] = 1;
            }

        });
    });

    const averages = {
        hp: Math.round(statTotals.hp / team.length),
        attack: Math.round(statTotals.attack / team.length),
        defense: Math.round(statTotals.defense / team.length),
        'special-attack': Math.round(statTotals['special-attack'] / team.length),
        'special-defense': Math.round(statTotals['special-defense'] / team.length),
        speed: Math.round(statTotals.speed / team.length)
    };

    document.getElementById('averageBST').textContent =
        Math.round(totalBST / team.length);

    document.getElementById('uniqueTypes').textContent =
        Object.keys(typeCounts).length;

    showTeamStatsChart(averages);

    const typeContainer = document.getElementById('teamTypeBreakdown');
    typeContainer.innerHTML = '';

    Object.keys(typeCounts).forEach((type) => {

        const badge = document.createElement('span');
        badge.className = 'team-type-badge';
        badge.textContent = type.toUpperCase() + ' (' + typeCounts[type] + ')';

        typeContainer.appendChild(badge);

    });
}



function showTeamStatsChart(averages) {

    const ctx = document.getElementById('teamStatsChart');

    if (teamStatsChart) {
        teamStatsChart.destroy();
    }

    teamStatsChart = new Chart(ctx, {
        type: 'bar',

        data: {
            labels: [
                'HP',
                'Attack',
                'Defense',
                'Sp. Attack',
                'Sp. Defense',
                'Speed'
            ],

            datasets: [{
                label: 'Average Team Stats',

                data: [
                    averages.hp,
                    averages.attack,
                    averages.defense,
                    averages['special-attack'],
                    averages['special-defense'],
                    averages.speed
                ],

                backgroundColor: [
                    '#F4A6A6',
                    '#E8B4CB',
                    '#C5B4E8',
                    '#A8C9E8',
                    '#A9D6C0',
                    '#F5D58B'
                ],

                borderColor: '#FFFFFF',
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}



async function addPokemon() {
    const res = await fetch('/api/team', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            pokemonId: selectedPokemon.id,
            pokemonName: selectedPokemon.name
        })
    });

    if (res.status != 200) {
        const data = await res.json();
        alert(data.message);
        return;
    }

    loadPokemonTeam();
}

async function removePokemon(id) {
    const res = await fetch('/api/team/' + id, {
        method: 'DELETE'
    });
    
    if (res.status != 200) {
        alert('Unable to remove Pokémon from team.');
        return;
    }

    loadPokemonTeam();
}

window.onload = function() {
    loadPokemonTeam();
};