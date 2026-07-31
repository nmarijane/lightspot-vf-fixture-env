// Défauts volontaires (fixture Verified Fix) : title court et vague,
// aucune meta description.
export const metadata = {
  title: "Accueil",
  description: "Atelier du Verre : atelier artisanal de créations en verre soufflé. Découvrez nos œuvres uniques et nos cours de soufflage de verre pour tous niveaux.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
