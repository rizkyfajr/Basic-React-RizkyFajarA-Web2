export function getZodiac(day, month) {
  const zodiacRules = [
    { name: 'Aries', match: (d, m) => (m === 3 && d >= 21) || (m === 4 && d <= 19) },
    { name: 'Taurus', match: (d, m) => (m === 4 && d >= 20) || (m === 5 && d <= 20) },
    { name: 'Gemini', match: (d, m) => (m === 5 && d >= 21) || (m === 6 && d <= 20) },
    { name: 'Cancer', match: (d, m) => (m === 6 && d >= 21) || (m === 7 && d <= 22) },
    { name: 'Leo', match: (d, m) => (m === 7 && d >= 23) || (m === 8 && d <= 22) },
    { name: 'Virgo', match: (d, m) => (m === 8 && d >= 23) || (m === 9 && d <= 22) },
    { name: 'Libra', match: (d, m) => (m === 9 && d >= 23) || (m === 10 && d <= 22) },
    { name: 'Scorpio', match: (d, m) => (m === 10 && d >= 23) || (m === 11 && d <= 21) },
    { name: 'Sagittarius', match: (d, m) => (m === 11 && d >= 22) || (m === 12 && d <= 21) },
    { name: 'Capricorn', match: (d, m) => (m === 12 && d >= 22) || (m === 1 && d <= 19) },
    { name: 'Aquarius', match: (d, m) => (m === 1 && d >= 20) || (m === 2 && d <= 18) },
    { name: 'Pisces', match: (d, m) => (m === 2 && d >= 19) || (m === 3 && d <= 20) },
  ];

  const foundZodiac = zodiacRules.find((rule) => rule.match(day, month));
  return foundZodiac ? foundZodiac.name : 'Unknown';
}

export function parseBirthDate(value) {
  const birthDate = new Date(`${value}T00:00:00`);

  if (Number.isNaN(birthDate.getTime())) {
    return null;
  }

  return {
    day: birthDate.getDate(),
    month: birthDate.getMonth() + 1,
    monthName: birthDate.toLocaleString('id-ID', { month: 'long' }),
    year: birthDate.getFullYear(),
    zodiac: getZodiac(birthDate.getDate(), birthDate.getMonth() + 1),
  };
}
