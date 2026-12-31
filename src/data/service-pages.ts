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
			"Sitios web y landing pages a medida en Medellín, Colombia. Diseño, desarrollo y puesta en producción con HTML, CSS, JavaScript, React y Vue.js.",
		h1: "Sitios web y experiencias digitales",
		intro:
			"Construyo sitios corporativos y landing pages a medida, pensados para presentar tu negocio con claridad y llevar al visitante hasta la conversación de contacto. Trabajo desde Medellín, Antioquia, Colombia, con clientes en el país y de forma remota en Latinoamérica.",
		incluye: [
			"Maquetación con HTML, CSS y JavaScript, con React o Vue.js cuando el sitio necesita interactividad.",
			"Interfaces con Bootstrap o Tailwind CSS según lo que pida el proyecto.",
			"Publicación y puesta en producción del sitio ya terminado.",
		],
	},
	{
		slug: "aplicaciones-a-medida",
		metaTitle: "Aplicaciones a medida y paneles administrativos — Medellín, Colombia",
		metaDescription:
			"Desarrollo de aplicaciones web y paneles administrativos a medida en Medellín, Colombia, con PHP/Laravel, Python/Django, Node.js y bases de datos relacionales.",
		h1: "Aplicaciones a medida y paneles administrativos",
		intro:
			"Diseño, desarrollo e implemento aplicaciones web y paneles administrativos para digitalizar procesos y centralizar información, desde Medellín, Antioquia, Colombia, con clientes en el país y de forma remota en Latinoamérica.",
		incluye: [
			"Backend con PHP (Laravel), Python (Django), Node.js, C# o Java (Spring Boot), según el proyecto.",
			"Bases de datos MySQL o SQL Server, consumo e integración de APIs REST.",
			"Automatización de procesos y reportes personalizados.",
			"Ejemplos de este tipo de trabajo: sistemas de gestión de inventarios y ventas, agendas y citas con automatización de reuniones, control de parqueaderos (ingresos, salidas, tarifas y reportes), y plataformas de gestión de solicitudes con control de estados.",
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
			"Configuración de servidores Linux en AWS, despliegue y diagnóstico de aplicaciones en producción. Servicio desde Medellín, Antioquia, Colombia.",
		h1: "Infraestructura y despliegue",
		intro:
			"Configuro servidores, publico aplicaciones y diagnostico problemas en producción, desde Medellín, Antioquia, Colombia, con clientes en el país y de forma remota en Latinoamérica.",
		incluye: [
			"Servidores Linux en AWS, Apache, Nginx y PHP-FPM.",
			"Publicación de servicios Node.js administrados con Systemd.",
			"Control de versiones con Git, gestión de dependencias con Composer.",
			"Despliegue y diagnóstico de aplicaciones ya en producción.",
		],
	},
];
