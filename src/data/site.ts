export interface EnlaceSocial {
	nombre: string;
	url: string;
}

export const site = {
	/** Marcador. Se reemplaza por el correo real que entregue el usuario (FASE 2, F2.2). */
	contactEmail: "TU_CORREO@DOMINIO.COM",
	/** Vacío mientras el usuario no entregue sus redes (FASE 2, F2.2). El footer no muestra esta sección si está vacío. */
	social: [] as EnlaceSocial[],
};
