const baseurl = 'https://api.themoviedb.org/3';
const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhYjZmZGFlMmJiNTBmNTdiNDQ2ZDI5Zjc3NGRjMDBmMiIsIm5iZiI6MTc1MTE4MzU2My45Njg5OTk5LCJzdWIiOiI2ODYwZjBjYjVmY2E4NDdiMzA5MTU5NjkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.N6qQkC1wd1mxV0ct3rL5haf5feZce2CU70Xx5zkLot4';
const imgurl = 'https://image.tmdb.org/t/p/original/';
const mainElement = document.querySelector("main");
const Background = document.querySelector("header");

async function getMovies(type) {
    const res = await fetch(`${baseurl}/movie/${type}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const json = await res.json();
    // console.log(json);
    return json.results;
}
// getMovies();

function createSection(heading, data) {
    const section = document.createElement("section");
    section.classList.add("popular");
    const h2 = document.createElement("h2");
    h2.innerText = heading;
    const contentdiv = document.createElement("div");
    contentdiv.classList.add("card", "flex", "overflow-scroll", "overflow-y-hidden","hide-scrollbar");//<<<---
    data.forEach(movie => {
        const img = document.createElement("img");
        img.classList.add("movie_images");
        img.setAttribute("src", `${imgurl}${movie.poster_path}`);

        contentdiv.append(img);
    });

    section.append(h2);
    section.append(contentdiv);
    return section;
}

async function bgPic() {
    const arrayOfMovies = await getMovies("popular")
    console.log(arrayOfMovies[0].poster_path);
    const random = Math.floor(Math.random() * 10);
    // console.log(random);
    const div = document.createElement("div");
    const div1 = document.createElement("div");
    div1.classList.add("gradient-overlay");
    const bgUrl = `${imgurl}${arrayOfMovies[random].poster_path}`;
    div.classList.add("background", "mask-b-from-20%", "mask-b-to-60%", "bg-[bgUrl]")
    const img = document.createElement("img");
    img.classList.add("bgimage");
    
    console.log(bgUrl);

    img.src = bgUrl;

    div.append(img);
    div.append(div1);
    Background.append(div);
}
async function main() {
    bgPic();
    const popularmovies = await getMovies("popular");
    const upcomingMovies = await getMovies("upcoming");
    const topRated = await getMovies("top_rated")
    const popularMovieSection = createSection("popular Movies", popularmovies);
    const upcomingMovieSection = createSection("UpComing Movies", upcomingMovies);
    const topRatedMovieSection = createSection("Top Rated", topRated);

    mainElement.append(popularMovieSection);
    mainElement.append(upcomingMovieSection);
    mainElement.append(topRatedMovieSection);
}
main();




