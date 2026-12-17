var selectedPokemon;
var pokemonChart;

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
    const res = await fetch('/api/team');
    const data = await res.json();
    document.getElementById('teamCount').innerHTML = data.length + '/6 Pokémon';
    const pokemonTeam = document.getElementById('pokemonTeam');
    pokemonTeam.innerHTML = '';

    data.forEach(async (pokemon) => {
        const teamMember = document.createElement('div');

        const name = document.createElement('h3');
        name.textContent = pokemon.pokemon_name;

        const res = await fetch('/api/pokemon/' + pokemon.pokemon_name);
        const data = await res.json();

        const image = document.createElement('img');
        image.src = data.sprites.front_default;
        image.alt = pokemon.pokemon_name;
        
        const button = document.createElement('button');
        button.innerHTML = 'Remove';
        button.onclick = function() {
            removePokemon(pokemon.id);
        };

        teamMember.appendChild(name);
        teamMember.appendChild(image);
        teamMember.appendChild(button);
        pokemonTeam.appendChild(teamMember);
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