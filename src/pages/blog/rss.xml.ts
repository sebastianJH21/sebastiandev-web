import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async ({ site }) => {
	const base = site?.toString().replace(/\/$/, "") ?? "https://sebastiandev.pro";
	const posts = (await getCollection("blog")).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	const items = posts
		.map(
			post => `<item><title>${escapeXml(post.data.title)}</title><link>${base}/blog/${post.id}</link><description>${escapeXml(post.data.description)}</description><pubDate>${post.data.pubDate.toUTCString()}</pubDate><guid>${base}/blog/${post.id}</guid></item>`
		)
		.join("");
	const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog — Sebastian Jimenez</title><link>${base}/blog</link><description>Artículos sobre desarrollo web, aplicaciones a medida e infraestructura.</description><language>es</language>${items}</channel></rss>`;
	return new Response(xml, { headers: { "Content-Type": "application/rss+xml" } });
};
