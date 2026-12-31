import type { APIRoute } from "astro";
import { servicios } from "../data/services";

const paginas = [
	"/",
	"/privacidad",
	"/blog",
	...servicios.map(s => `/servicios/${s.slug}`),
];

export const GET: APIRoute = ({ site }) => {
	const base = site?.toString().replace(/\/$/, "") ?? "https://sebastiandev.pro";
	const urls = paginas
		.map(ruta => `<url><loc>${base}${ruta}</loc></url>`)
		.join("");
	const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
	return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
