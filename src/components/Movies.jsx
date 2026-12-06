import { Movie } from "./Movie";
function Movies({ posts: movies = [] }) {
    return (
        <section className="cards">
            {movies.length ? (
                movies.map((item) => <Movie key={item.imdbID} oneData={item}></Movie>)
            ) : (
                <h3>Incorrect request</h3>
            )}
        </section>
    );
}
export { Movies };
