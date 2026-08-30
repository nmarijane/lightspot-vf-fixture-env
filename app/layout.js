// Défauts volontaires (fixture Verified Fix) : title court et vague,
// aucune meta description.
export const metadata = {
  title: "Accueil",
  description: "Atelier du Verre : créations artisanales en verre soufflé et cours de soufflage. Découvrez notre savoir-faire et nos œuvres uniques réalisées avec passion.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
