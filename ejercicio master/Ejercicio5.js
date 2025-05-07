// 5. Filtrar streamers según input de búsqueda
const streamers4 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// Implementación para usar con el input HTML
const filterInput = document.querySelector('[data-function="toFilterStreamers"]');
filterInput.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase();
    const filtered = streamers4.filter(streamer => 
        streamer.name.toLowerCase().includes(searchText)
    );
    console.log("Resultados de búsqueda:", filtered);
});