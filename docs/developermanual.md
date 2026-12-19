# Developer Manual

## **Data Source**

As mentioned before, one of the tools utilized is PokeAPI, a free public API that contains all Pokemon Informtion.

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

1. Clone the repository

```bash
git clone https://github.com/mimibedeli/pokemon-team-explorer
```

2. Change to project directory

```bash
cd pokemon-team-explorer
```

3. Install web dependencies

```bash
npm install
```

## Running the Web Page

After installing necessary packages, you can now use the following commands in your terminal to launch the web page.

```bash
npm start
```

then, open your browser and visit:
http://localhost:3000

_If you encounter any issues up to this point, go back to the beginning of developers manual for retesting_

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

The application uses Express.js to create API routes that communicate with PokeAPI and Supabase. These routes are what bring functionality to the web app by retrieving Pokemon information and allowing it to be viewed their, add Pokemon, and remove Pokemon.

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

## Future Development

Some improvements we'd like to make later on for this webpage is:

- Adding a autofill search after typing 3 chracters to make it easy to find Pokemon
- Have users save more than one Pokemon Team
- Adding a multiplayer game where users can connect and play against each others teams

## Sources

- [PokeAPI](https://pokeapi.co/) - Provides Pokemon information, including names, types, abilities, images, and base statistics.
- [PokeAPI](https://pokeapi.co/docs/v2) - Reference for retrieving Pokemon data through API requests.
- [Supabase](https://supabase.com/docs) - Reference for database setup, storage, and queries.
- [Express.js](https://expressjs.com/) - Reference for creating the server and API routes.
- [Chart.js](https://www.chartjs.org/docs/latest/) - Reference for creating charts and displaying Pokemon statistics.
- [Swiper.js](https://swiperjs.com/get-started) - Reference for implementing the featured Pokemon carousel.
- [Bootstrap Icons](https://icons.getbootstrap.com/) - Source for interface icons.
- [Node.js](https://nodejs.org/docs/latest/api/) - Reference for running the server-side JavaScript application.
