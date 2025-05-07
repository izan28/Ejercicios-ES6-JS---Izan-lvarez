// 4.1 Filtrar mayores de 18
const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adults = ages1.filter(age => age > 18);
console.log("Mayores de 18:", adults);

// 4.2 Filtrar números pares
const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const evenAges = ages2.filter(age => age % 2 === 0);
console.log("Números pares:", evenAges);

// 4.3 Filtrar streamers que juegan League of Legends
const streamers1 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const lolStreamers = streamers1.filter(streamer => streamer.gameMorePlayed === 'League of Legends');
console.log("Streamers de LoL:", lolStreamers);

// 4.4 Filtrar streamers con 'u' en el nombre
const streamers2 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const uStreamers = streamers2.filter(streamer => streamer.name.includes('u'));
console.log("Streamers con 'u' en el nombre:", uStreamers);

// 4.5 Filtrar streamers con 'Legends' y modificar mayúsculas
const streamers3 = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const legendsStreamers = streamers3
    .filter(streamer => streamer.gameMorePlayed.includes('Legends'))
    .map(streamer => {
        if (streamer.age > 35) {
            return {
                ...streamer,
                gameMorePlayed: streamer.gameMorePlayed.toUpperCase()
            };
        }
        return streamer;
    });
console.log("Streamers con 'Legends' (mayúsculas si >35):", legendsStreamers);