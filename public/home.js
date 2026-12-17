async function getPokemonImages() {
    const pokemon = ['pikachu', 'charizard', 'bulbasaur', 'squirtle', 'eevee'];
    const pokemonImages = document.getElementById('pokemonImages');

    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: false,

        pagination: {
            el: '.swiper-pagination'
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        }
    });

    pokemon.forEach(async (name) => {
        const res = await fetch('/api/pokemon/' + name);
        const data = await res.json();

        const slide = document.createElement('div');
        slide.setAttribute('class', 'swiper-slide');
        slide.innerHTML = '<img src="' + data.sprites.front_default + '" alt="' + data.name + '">';
        slide.innerHTML += '<h3>' + data.name + '</h3>';

        pokemonImages.appendChild(slide);
        swiper.update();
    });
}

window.onload = function() {
    getPokemonImages();
};