// Page SSG dont le build dépend d'une variable d'environnement fournie par le
// client (fixture Verified Fix — Task 5, Plan C) : generateStaticParams lit
// process.env.DEMO_CMS_URL et jette un message actionnable si elle est
// absente. La valeur attendue pointe un fichier JSON statique public (pas de
// vrai CMS nécessaire) — voir cms-data.json à la racine de ce repo.
export async function generateStaticParams() {
  const url = process.env.DEMO_CMS_URL;
  if (!url) {
    throw new Error('Missing environment variable "DEMO_CMS_URL"');
  }
  const res = await fetch(url);
  const items = await res.json();
  return items.map((item) => ({ slug: item.slug }));
}

export default async function CatalogItem({ params }) {
  const { slug } = await params;
  return <div>{slug}</div>;
}
