// Défauts volontaires (fixture Verified Fix) : title court et vague,
// aucune meta description.
export const metadata = {
  title: "Accueil",
  description: "Atelier du Verre est un atelier artisanal spécialisé dans la création d'objets en verre soufflé. Nous proposons des cours de soufflage de verre.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
