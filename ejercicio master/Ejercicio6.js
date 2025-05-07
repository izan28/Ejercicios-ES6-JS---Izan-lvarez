// 6.1 Suma total de notas
const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

// 6.1 Suma de todas las notas
const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0);
console.log("Suma total de notas:", totalScore);

// 6.2 Suma de notas aprobadas (>=5)
const approvedScore = exams.reduce((acc, exam) => 
    exam.score >= 5 ? acc + exam.score : acc, 0
);
console.log("Suma de notas aprobadas:", approvedScore);

// 6.3 Media de todas las notas
const averageScore = exams.reduce((acc, exam, index, array) => {
    acc += exam.score;
    if (index === array.length - 1) {
        return acc / array.length;
    }
    return acc;
}, 0);
console.log("Media de notas:", averageScore);

// 7.1 Filtrar videojuegos RPG y calcular media de score
const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10}
];

const rpgGames = videogames.filter(game => game.genders.includes('RPG'));
const rpgAverage = rpgGames.reduce((acc, game, index, array) => {
    acc += game.score;
    if (index === array.length - 1) {
        return acc / array.length;
    }
    return acc;
}, 0);
console.log("Media de scores de juegos RPG:", rpgAverage);