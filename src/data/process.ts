export interface PasoProceso {
	numero: string;
	titulo: string;
	descripcion: string;
}

export const procesoHeading = {
	eyebrow: "04 — Cómo trabajo",
	titulo: "Un proceso claro.",
	accent: "Un resultado sólido.",
	texto:
		"Comunicación directa, decisiones técnicas justificadas y entregas enfocadas en lo que aporta valor.",
};

export const pasosProceso: PasoProceso[] = [
	{
		numero: "01 / ENTENDER",
		titulo: "Escuchar y definir",
		descripcion: "Conozco el negocio, el problema y el resultado que se necesita conseguir.",
	},
	{
		numero: "02 / DISEÑAR",
		titulo: "Plantear la solución",
		descripcion: "Defino alcance, estructura y una experiencia coherente con los objetivos.",
	},
	{
		numero: "03 / CONSTRUIR",
		titulo: "Desarrollar y validar",
		descripcion: "Construyo por etapas, reviso los detalles y valido el funcionamiento.",
	},
	{
		numero: "04 / LANZAR",
		titulo: "Publicar y evolucionar",
		descripcion: "Despliego el producto y dejo una base preparada para mantenerse y crecer.",
	},
];
