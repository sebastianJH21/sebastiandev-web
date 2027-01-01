export interface Proyecto {
	indice: string;
	kicker: string;
	titulo: string;
	descripcion: string;
	tags: string[];
	/** Enlace real al proyecto; null mientras no haya autorización para publicarlo (FASE 2, F2.3). */
	enlace: string | null;
	/** Ruta de imagen real; null mientras no se entregue (FASE 2/3). Sin imagen, se usa la maqueta CSS. */
	imagen: string | null;
}

/**
 * AgenderCMS: producto propio, sin enlace porque aún no está publicado (se añade cuando lo esté).
 * Dashboard de visitas y la plataforma de tickets: proyectos de la empresa donde trabaja el
 * usuario; no se pueden publicar con enlace, nombre de empresa ni detalle interno. Cuando el
 * usuario entregue material, solo será imagen (datos ficticios), nunca enlace.
 */

export const proyectosHeading = {
	eyebrow: "03 — Trabajo seleccionado",
	titulo: "Ideas convertidas",
	accent: "en producto.",
	texto:
		"Una selección de proyectos y soluciones en los que he trabajado, desde productos propios hasta herramientas web para operación.",
};

export const proyectos: Proyecto[] = [
	{
		indice: "01 — 03",
		kicker: "Producto digital · CMS",
		titulo: "AgenderCMS",
		descripcion:
			"Una plataforma para profesionales de psicología que reúne presencia web, gestión de contenidos, agenda de citas y administración de pacientes en un solo lugar.",
		tags: ["PHP", "CMS", "Gestión de citas", "Producto propio"],
		enlace: null,
		imagen: null,
	},
	{
		indice: "02 — 03",
		kicker: "Interfaz · Dashboard",
		titulo: "Dashboard de visitas",
		descripcion:
			"Panel que organiza y visualiza millones de registros de forma clara, desarrollado en un entorno empresarial en Colombia, para que el equipo encuentre lo que necesita sin fricción.",
		tags: ["Dashboard", "Datos a gran escala", "UI / UX", "Entorno empresarial"],
		enlace: null,
		imagen: null,
	},
	{
		indice: "03 — 03",
		kicker: "Aplicación web · Gestión",
		titulo: "Plataforma de gestión de tickets y tareas",
		descripcion:
			"Plataforma para gestionar solicitudes y tareas con control de estados y asignación, desarrollada en un entorno empresarial en Colombia, para que el equipo sepa en todo momento en qué va cada caso.",
		tags: ["Gestión de solicitudes", "Control de estados", "Asignación de tareas", "Entorno empresarial"],
		enlace: null,
		imagen: null,
	},
];
