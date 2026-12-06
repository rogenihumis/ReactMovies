function Movie({ oneData }) {
    return (
        <article className="card">
            {oneData.Poster == "N/A" ? (
                <img src={`https://placehold.jp/3d4070/ffffff/300x400.png?text=${oneData.Title}`} />
            ) : (
                <img className="card__image" src={oneData.Poster} alt={oneData.imdbID} />
            )}
            <div className="card__content">
                <h2 className="card__title">{oneData.Title}</h2>
                <p className="card__text">
                    This film was created in the <strong>{oneData.Year}</strong>
                    <br/>
                    <strong>{oneData.Type.toUpperCase()}</strong>
                </p>
            </div>
        </article>
    );
}

export { Movie };
