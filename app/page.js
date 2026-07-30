// Contenu volontairement mince et vague (fixture de test Verified Fix) :
// pas de H2, pas de liens internes, pas de JSON-LD, image sans alt.
export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Atelier du Verre</h1>
      <p>
        Bienvenue sur notre site. Nous sommes un atelier artisanal et nous
        faisons des créations en verre depuis plusieurs années.
      </p>
      <p>
        Nous proposons aussi des cours pour découvrir le soufflage du verre.
        N&apos;hésitez pas à nous contacter pour plus d&apos;informations.
      </p>
      <img src="/atelier.jpg" width="640" height="360" />
      <p>
        Notre équipe est passionnée et sera ravie de vous accueillir dans
        notre atelier.
      </p>
    </main>
  );
}
