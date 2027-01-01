export interface ServicePageContent {
	slug: string;
	metaTitle: string;
	metaDescription: string;
	h1: string;
	intro: string;
	incluye: string[];
}

/**
 * Contenido extendido de cada página de servicio. Toda afirmación sobre tecnologías o tipos de
 * solución sale de docs/hechos-verificados.md — ninguna cifra, cliente, plazo ni plataforma se
 * inventa aquí.
 */
export const servicePages: ServicePageContent[] = [
	{
		slug: "sitios-web",
		metaTitle: "Desarrollo de sitios web en Medellín, Colombia — Sebastian Jimenez",
		metaDescription:
			"Sitios web rápidos y a medida en Medellín, Colombia: diseño, desarrollo y puesta en producción pensados para que el visitante te contacte y te encuentre en los buscadores.",
		h1: "Sitios web y experiencias digitales",
		intro:
			"Construyo sitios rápidos y claros, a medida para tu negocio y nunca sobre una plantilla genérica, pensados para llevar al visitante hasta la conversación de contacto y para que te encuentren en los buscadores.",
		incluye: [
			"Diseño y desarrollo a medida, sin plantillas genéricas: cada sitio se piensa para presentar tu negocio con claridad.",
			"Uso Astro para sitios de contenido, y Laravel cuando el sitio necesita un panel administrable.",
			"Puesta en producción del sitio ya terminado.",
		],
	},
	{
		slug: "aplicaciones-a-medida",
		metaTitle: "Aplicaciones a medida y paneles administrativos — Medellín, Colombia",
		metaDescription:
			"Desarrollo de aplicaciones web y paneles administrativos a medida en Medellín, Colombia, para digitalizar procesos, centralizar información y automatizar tareas repetitivas.",
		h1: "Aplicaciones a medida y paneles administrativos",
		intro:
			"Diseño, desarrollo e implemento aplicaciones web y paneles administrativos para digitalizar procesos, centralizar información y darle más control a tu operación.",
		incluye: [
			"Paneles administrativos a medida que centralizan la información de tu negocio en un solo lugar.",
			"Automatización de procesos y reportes personalizados, para dejar de repetir trabajo manual.",
			"Ejemplos de este tipo de trabajo: agendas y citas con automatización de reuniones, y plataformas de gestión de solicitudes con control de estados.",
		],
	},
	{
		slug: "tiendas-en-linea",
		metaTitle: "Tiendas en línea y gestión de inventario — Medellín, Colombia",
		metaDescription:
			"Desarrollo de tiendas en línea y herramientas de gestión de inventario y ventas en Medellín, Colombia, a medida según cómo opera tu negocio.",
		h1: "Tiendas en línea y gestión",
		intro:
			"Desarrollo tiendas en línea y herramientas de inventario, productos y ventas a medida, desde Medellín, Antioquia, Colombia, con clientes en el país y de forma remota en Latinoamérica. Cada tienda se construye según cómo opera tu negocio, no sobre una plantilla genérica.",
		incluye: [
			"Catálogo, inventario, precios y ventas integrados en una sola herramienta.",
			"Backend a medida (PHP/Laravel, Python/Django o Node.js) y frontend con React o Vue.js.",
			"Base de datos MySQL o SQL Server y reportes de ventas e inventario.",
		],
	},
	{
		slug: "infraestructura",
		metaTitle: "Infraestructura y despliegue de aplicaciones — Medellín, Colombia",
		metaDescription:
			"Configuración de servidores, publicación de aplicaciones y diagnóstico de problemas en producción. Servicio de infraestructura desde Medellín, Antioquia, Colombia.",
		h1: "Infraestructura y despliegue",
		intro:
			"Configuro servidores, pongo en producción tus aplicaciones y diagnostico los problemas que aparecen ahí, para que lo que construiste funcione de verdad cuando más importa.",
		incluye: [
			"Configuración de servidores para alojar y ejecutar tus aplicaciones.",
			"Publicación de aplicaciones ya construidas, listas para producción.",
			"Diagnóstico y solución de problemas en aplicaciones que ya están en producción.",
		],
	},
];
