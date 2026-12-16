const movies = [
{ id: 1, title: "Interstellar", done: true },
{ id: 2, title: "Dune", done: false },
{ id: 3, title: "Spirited Away", done: false },
]
//3.1
const double = (x) => x * 2;

console.log(double(5));

const name = "Vasilis";
const lastName = "Karamichailidis";

const fullName = ({ name, lastName }) => `${name} ${lastName}`;

console.log(fullName({ name, lastName }));

//3.2
const movie = { title: "Inception", year: 2010, director: "Christopher Nolan" };

const {title, year} = movie;

const describe = ({title, year}) => `${title}  (${year})`;

console.log(title, year);
console.log(describe({title, year}));
//3.3

const moviesTitles = movies.map(({ title }) => title);
console.log(moviesTitles);
//3.4
const moviesUndone = movies.filter(({ done }) => !done);
console.log(`Number of undone movies: ${moviesUndone.length}`);

const secondMovie = movies.find(({ id }) => id === 2);
console.log(`2nd movie: ${secondMovie.title}`); 

//3.5
const moviesCopy = [{id: 1, title: "Matrix", done: false}, ...movies];
console.log(moviesCopy.length, movies.length);

//3.6
const toggled = movies.map((m) => m.id === 2 ? { ...m, done: !m.done } : m);
console.log(toggled[1].done, movies[1].done);

//3.7
/*
{1, 2, 3}, false
true
*/
const a = [1, 2]
const b = a
b.push(3)
console.log(a, a === b)
const c = [...a]
console.log(c === a)