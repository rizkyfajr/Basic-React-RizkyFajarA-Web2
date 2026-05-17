import AnimatedAvatar from './AnimatedAvatar';

export default function FavoriteMovies({ movies, visible, onToggle }) {
  return (
    <section className="movies-card">
      <div className="section-heading">
        <div>
          <h2>3 Film Favorite</h2>
          <p>Daftar film yang saya suka ditampilkan lewat fungsi dan render React.</p>
        </div>
        <AnimatedAvatar variant="secondary" />
      </div>

      <button type="button" className="secondary-button movie-toggle" onClick={onToggle}>
        {visible ? 'Sembunyikan Film Favorite' : 'Tampilkan Film Favorite'}
      </button>

      {visible && (
        <div className="movie-list">
          {movies.map((movie, index) => (
            <article className="movie-item" key={movie}>
              <div className="movie-index">0{index + 1}</div>
              <div>
                <h3>{movie}</h3>
                <p>Film nomor {index + 1} pada daftar favorit saya.</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
