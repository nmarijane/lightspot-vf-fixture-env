// Défauts volontaires (fixture Verified Fix) : title court et vague,
// aucune meta description.
export const metadata = {
  title: "Accueil",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
