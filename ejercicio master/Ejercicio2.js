//2.1 Copia de array
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log(pointsListCopy);
//2.2 Copia de objeto
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};
console.log(toyCopy);
//2.3 Union de arrays
const pointsList2 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54, 87, 99, 65, 32];
const combinedPoints = [...pointsList2, ...pointsLis2];
console.log(combinedPoints);
//2.4 Fusion de objetos
const toy2 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};
const mergedToy = {...toy2, ...toyUpdate};
console.log(mergedToy);
//2.5 Copia de array eliminando elemento
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const [color1, color2, , ...remainingColors] = colors;
const newColors = [color1, color2, ...remainingColors];
console.log(newColors);A