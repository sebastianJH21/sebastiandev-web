export interface Servicio {
	slug: string;
	numero: string;
	titulo: string;
	descripcion: string;
	icono: string;
}

export const serviciosHeading = {
	eyebrow: "02 — Qué puedo construir",
	titulo: "Soluciones digitales",
	accent: "con intención.",
	texto:
		"La tecnología se adapta al reto. No al revés. Cada proyecto parte de entender qué necesita realmente el negocio.",
};

export const servicios: Servicio[] = [
	{
		slug: "sitios-web",
		numero: "01 / WEB",
		titulo: "Experiencias web",
		descripcion:
			"Sitios corporativos y landing pages que presentan tu negocio con claridad, personalidad y una experiencia pensada para convertir visitas en conversaciones.",
		icono: `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>`,
	},
	{
		slug: "aplicaciones-a-medida",
		numero: "02 / SOFTWARE",
		titulo: "Aplicaciones a medida",
		descripcion:
			"Plataformas, paneles administrativos y sistemas internos para digitalizar procesos, centralizar información y darle más control a tu operación.",
		icono: `<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h3M8 15h8M8 18h5"/>`,
	},
	{
		slug: "tiendas-en-linea",
		numero: "03 / COMMERCE",
		titulo: "E-commerce y gestión",
		descripcion:
			"Tiendas online y herramientas de inventario, ventas y administración para que tu negocio pueda operar y vender en digital.",
		icono: `<path d="M3 5h18l-2 14H5L3 5Z"/><path d="M3 5 2 3M8 9h8M9 13h6"/><circle cx="9" cy="21" r="1"/><circle cx="17" cy="21" r="1"/>`,
	},
	{
		slug: "infraestructura",
		numero: "04 / INFRA",
		titulo: "Infraestructura y despliegue",
		descripcion:
			"Configuro servidores, publico tus aplicaciones y resuelvo los problemas que aparecen en producción, para que lo que construiste funcione de verdad cuando el cliente lo necesita.",
		icono: `<path d="M4 18V6l8-3 8 3v12l-8 3-8-3Z"/><path d="m4 6 8 3 8-3M12 9v12M8 4.5l8 3"/>`,
	},
];
