const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

// Retrieve all Pokemon from the team
app.get('/api/team', async (req, res) => {
  console.log('Attempting to get all Pokemon');

  const { data, error } = await supabase.from('pokemon_team').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Received Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

// Retrieve Pokemon information from PokeAPI
app.get('/api/pokemon/:name', (req, res) => {
  const name = req.params.name.toLowerCase();

  fetch(`https://pokeapi.co/api/v2/pokemon/${name}/`)
    .then(response => {
      if (response.status != 200) {
        res.statusCode = response.status;
        res.json({
          message: 'Unable to retrieve Pokemon information',
        });
        return;
      }
      return response.json().then(data => {
        res.json(data);
      });
    })
    .catch(error => {
      console.log(`Error: ${error}`);
      res.statusCode = 500;
      res.json({
        message: 'An error occurred when attempting to retrieve Pokemon information',
      });
    });
});

// Add a Pokemon to the team
app.post('/api/team', async (req, res) => {
  console.log('Attempting to add Pokemon');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const pokemonId = req.body.pokemonId;
  const pokemonName = req.body.pokemonName;

  if (!pokemonId) {
    res.statusCode = 400;
    res.json({
      message: 'Pokemon ID is required',
    });
    return;
  }
  if (!pokemonName) {
    res.statusCode = 400;
    res.json({
      message: 'Pokemon Name is required',
    });
    return;
  }
  const team = await supabase.from('pokemon_team').select();
  if (team.error) {
    res.statusCode = 500;
    res.json({
      message: 'Unable to retrieve Pokemon team',
    });
    return;
  }
  if (team.data.length >= 6) {
    res.statusCode = 400;
    res.json({
      message: 'Your team can only have 6 Pokémon',
    });
    return;
  }
  const { data, error } = await supabase
    .from('pokemon_team')
    .insert([
      {
        pokemon_id: pokemonId,
        pokemon_name: pokemonName,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

// Remove a Pokemon from the team
app.delete('/api/team/:id', async (req, res) => {
  console.log('Attempting to remove Pokemon');

  const id = req.params.id;

  const { data, error } = await supabase
    .from('pokemon_team')
    .delete()
    .eq('id', id)
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to remove your data',
    });
  } else {
    console.log(`Deleted Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
