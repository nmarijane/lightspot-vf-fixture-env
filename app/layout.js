// Défauts volontaires (fixture Verified Fix) : title court et vague,
// aucune meta description.
export const metadata = {
  title: "Accueil",
  description: "Atelier du Verre : atelier artisanal de création en verre. Découvrez nos créations uniques et nos cours de soufflage de verre pour tous les niveaux.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
