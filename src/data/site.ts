export interface EnlaceSocial {
	nombre: string;
	url: string;
}

export const site = {
	/** Configurable por variable de entorno; valor real del usuario como respaldo (FASE 2, F2.2). */
	contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || "sebastianjimenez2108@outlook.com",
	social: [
		{ nombre: "GitHub", url: "https://github.com/sebastianJH21" },
		{ nombre: "LinkedIn", url: "https://www.linkedin.com/in/sebastian-jimenez-ba6924318" },
	] as EnlaceSocial[],
};
