export interface Servicio {
	slug: string;
	numero: string;
	titulo: string;
	descripcion: string;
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
	},
	{
		slug: "aplicaciones-a-medida",
		numero: "02 / SOFTWARE",
		titulo: "Aplicaciones a medida",
		descripcion:
			"Plataformas, paneles administrativos y sistemas internos para digitalizar procesos, centralizar información y darle más control a tu operación.",
	},
	{
		slug: "tiendas-en-linea",
		numero: "03 / COMMERCE",
		titulo: "E-commerce y gestión",
		descripcion:
			"Tiendas online y herramientas de inventario, ventas y administración para que tu negocio pueda operar y vender en digital.",
	},
	{
		slug: "infraestructura",
		numero: "04 / INFRA",
		titulo: "Infraestructura y despliegue",
		descripcion:
			"Configuración de servidores, publicación de aplicaciones, integración de servicios y mejoras técnicas para mantener tus soluciones disponibles y preparadas para crecer.",
	},
];
