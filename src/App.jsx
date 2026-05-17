import { useMemo, useState } from 'react';
import FavoriteMovies from './components/FavoriteMovies';
import ProfileHero from './components/ProfileHero';
import { favoriteMovies, profile } from './data/profile';
import { parseBirthDate } from './utils/zodiac';

export default function App() {
  const [birthDate, setBirthDate] = useState(profile.birthDate);
  const [showMovies, setShowMovies] = useState(true);

  const birthInfo = useMemo(() => parseBirthDate(birthDate), [birthDate]);

  const handleZodiacClick = () => {
    if (!birthInfo) {
      alert('Tanggal lahir tidak valid.');
      return;
    }

    alert(`Zodiak kamu adalah ${birthInfo.zodiac}`);
  };

  return (
    <main className="app-shell">
      <ProfileHero
        profile={profile}
        birthInfo={birthInfo}
        birthDate={birthDate}
        onBirthDateChange={setBirthDate}
        onZodiacClick={handleZodiacClick}
      />

      <FavoriteMovies
        movies={favoriteMovies}
        visible={showMovies}
        onToggle={() => setShowMovies((currentValue) => !currentValue)}
      />
    </main>
  );
}
