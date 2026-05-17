import AnimatedAvatar from './AnimatedAvatar';

export default function ProfileHero({ profile, birthInfo, birthDate, onBirthDateChange, onZodiacClick }) {
  return (
    <section className="hero-card">
      <div className="hero-layout">
        <div>
          <div className="hero-badge">Personal Profile</div>
          <h1>
            Halo, saya <span>{profile.name}</span>
          </h1>
          <p className="hero-text">
            Saya bekerja sebagai <strong>{profile.job}</strong> dan lahir pada{' '}
            <strong>{birthInfo ? `${birthInfo.day} ${birthInfo.monthName} ${birthInfo.year}` : 'tanggal tidak valid'}</strong>.
          </p>
        </div>

        <AnimatedAvatar variant="primary" />
      </div>

      <div className="info-grid">
        <article className="info-card">
          <span>Nama</span>
          <strong>{profile.name}</strong>
        </article>
        <article className="info-card">
          <span>Pekerjaan</span>
          <strong>{profile.job}</strong>
        </article>
        <article className="info-card">
          <span>Zodiak Dinamis</span>
          <strong>{birthInfo ? birthInfo.zodiac : 'Unknown'}</strong>
        </article>
        <article className="info-card highlight">
          <span>Tanggal Lahir</span>
          <strong>{profile.birthDate.replaceAll('-', '/')}</strong>
        </article>
      </div>

      <div className="date-row">
        <label className="date-field">
          <span>Input Tanggal Lahir</span>
          <input type="date" value={birthDate} onChange={(event) => onBirthDateChange(event.target.value)} />
        </label>
        <button type="button" className="primary-button" onClick={onZodiacClick}>
          Cek Zodiac
        </button>
      </div>
    </section>
  );
}
