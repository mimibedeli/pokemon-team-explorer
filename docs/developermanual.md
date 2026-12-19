# Developer Manual

### Developers: Michelle Melendez, Jennifer Iraheta

## **Data Source**

As mentioned before, one of the tools utilized is PokeAPI, a free public API that contains all Pokemon Information.

- _More information on API can be found here:_ https://pokeapi.co/about

## **Tools that were used for this project**

| Technology      | Purpose                                                      |
| --------------- | ------------------------------------------------------------ |
| HTML            | Used for webpage structure                                   |
| CSS             | Styling for webpage                                          |
| JavaScript      | Interactive functionality                                    |
| Node.js         | Used for Backend                                             |
| Express.js      | Used for server and API Routes                               |
| PokeAPI         | Pokemon API that contains Pokemon information and statistics |
| Supabase        | Database Storage                                             |
| Chart.js        | Used for data visualization for charts and base statistics   |
| Swiper.js       | Used for featured Pokemon Carousel on Home Page              |
| Bootstrap Icons | Decorative Interface                                         |

## Installation and Setup

Before starting, make sure Node.js (version 22 or newer) and npm are installed.

### 1. Clone the repository

```bash
git clone https://github.com/mimibedeli/pokemon-team-explorer
```

### 2. Change to project directory

```bash
cd pokemon-team-explorer
```

### 3. Install web dependencies

```bash
npm install
```

### 4. Configure the environment variables

Create a file called .env in the main project directory. Add the following environment variables using your Supabase project URL and backend API key:

`SUPABASE_URL=insert_supabase_url`

`SUPABASE_KEY=insert_supabase_key`

**_The .env file contains sensitive information and is not meant to be uploaded to GitHub._**

### 5. Set up the Supabase database

Create a table called **pokemon_team** in Supabase with the following columns:

| Column       | Data Type                                    |
| ------------ | -------------------------------------------- |
| id           | bigint, primary key, automatically generated |
| created_at   | timestamptz, defaults to now()                |
| pokemon_id   | bigint                                       |
| pokemon_name | text                                         |

The backend connects to this table to retrieve, add, and remove Pokemon.

## Running the Web Page

After installing necessary packages, you can now use the following commands in your terminal to launch the web page.

```bash
npm start
```

then, open your browser and visit:
http://localhost:3000

_If you encounter any issues up to this point, go back to the beginning of the Developer Manual for retesting_

## **How to Use Page**

1. **Open** Home Page
2. **Go** to Navigation Bar and go to Team Explorer page.
3. **Enter** desired Pokemon's name in search bar.
4. **Click Search** to view information and statistics on the Pokemon.
5. **Click Add** to save Pokemon to your team.
   - adding up to 6 pokemon to your team
6. **Remove** any pokemon you want to switch out with the remove button.
7. **View** Team Statistics Dashboard to analyze your team's statistics.

## API Documentation

The application uses Express.js to create API routes that communicate with PokeAPI and Supabase. These routes are what bring functionality to the web app by retrieving Pokemon information and allowing it to be viewed there, add Pokemon, and remove Pokemon.

### 1. GET `/`

- **Purpose:** Loads the Home page of Pokemon Team Explorer.
- **Response:** Sends the `home.html` file to the user's browser.

### 2. GET `/api/team`

- **Purpose:** Retrieves all Pokemon currently saved in the user's team.
- **Database:** Reads information from the `pokemon_team` table in Supabase.
- **Response:** Returns a JSON array containing the saved Pokemon.
- **Error Response:** Returns status code `500` if the data cannot be retrieved.

### 3. GET `/api/pokemon/:name`

- **Purpose:** Retrieves information about a specific Pokemon using its name.
- **Parameter:**
  - `name` - is the name of the Pokemon it takes to search
- **Data Source:** PokeAPI.
- **Response:** Returns Pokemon information in JSON format, including its types, abilities, height, weight, and base statistics.
- **Error Response:** Returns an error message if the Pokemon cannot be found or the request fails.

**Example:**
I want to choose Pikachu for my pokemon

```text
GET /api/pokemon/pikachu
```

### 4. POST `/api/team`

- **Purpose:** Adds a Pokemon to the team.
- **Database:** Inserts Pokemon information into the pokemon_team table in Supabase.
- Request Body:
  - pokemonId - The ID of the Pokemon.
  - pokemonName - The name of the Pokemon.

- **Response:** Returns the newly added Pokemon record in JSON format.
- **Error Response:** Returns status code 400 if required information is missing or the team already contains six Pokemon. Returns status code 500 if the database operation fails.

### 5. `DELETE /api/team/:id`

- **Purpose:** Removes a Pokemon from the team.
- **Parameter:**
  - id - The ID of the saved record in the Supabase table, not the Pokemon's PokeAPI ID.
- **Database:** Deletes the selected record from the pokemon_team table.
- **Response:** Returns the deleted record in JSON format.
- **Error Response:** Returns status code 500 if the database operation fails.

## Testing

The application was manually tested on Safari and Google Chrome to verify functionality and consistent styling across both browsers.

## Known Bugs and Limitations

- The application currently uses a shared Pokemon team stored in Supabase rather than separate teams for individual users.

- Users can only save one team containing up to six Pokemon.

- The application does not currently have user accounts or authentication.

- The application requires an internet connection to retrieve Pokemon information from PokeAPI and access the Supabase database.

## Future Development

Some improvements we'd like to make later on for this webpage is:

- Adding an autofill search after typing 3 characters to make it easy to find Pokemon
- Have users save more than one Pokemon Team
- Adding a multiplayer game where users can connect and play against each other's teams
- Adding user accounts so users can create and manage their own individual Pokemon teams.

## Sources

- [PokeAPI](https://pokeapi.co/) - Provides Pokemon information, including names, types, abilities, images, and base statistics.
- [PokeAPI](https://pokeapi.co/docs/v2) - Reference for retrieving Pokemon data through API requests.
- [Supabase](https://supabase.com/docs) - Reference for database setup, storage, and queries.
- [Express.js](https://expressjs.com/) - Reference for creating the server and API routes.
- [Chart.js](https://www.chartjs.org/docs/latest/) - Reference for creating charts and displaying Pokemon statistics.
- [Swiper.js](https://swiperjs.com/get-started) - Reference for implementing the featured Pokemon carousel.
- [Bootstrap Icons](https://icons.getbootstrap.com/) - Source for interface icons.
- [Node.js](https://nodejs.org/docs/latest/api/) - Reference for running the server-side JavaScript application.
