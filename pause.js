function estCeLaPause(date = new Date()) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  const jour = date.getDay(); // 0 = dimanche, 6 = samedi
  if (jour === 0 || jour === 6) return "OUI — c'est le week-end, pause permanente";
  if (minutes >= 720 && minutes < 840) return "OUI — pause déjeuner, profite bien";
  if (minutes >= 990 && minutes < 1000) return "OUI — pause café sacrée de 16h30, 10 minutes de gloire";
  if (minutes >= 1020) return "PRESQUE — la fin approche, tiens bon";
  if (minutes >= 600 && minutes < 720) return "NON — mais elle arrive, courage";
  return "NON — retourne bosser clown 🤡 (avec respect)";
}

module.exports = { estCeLaPause };

if (require.main === module) {
  console.log(estCeLaPause());
}
