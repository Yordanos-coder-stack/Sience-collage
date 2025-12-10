export async function fetchAPI(path: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}${path}`);
  return res.json();
}
