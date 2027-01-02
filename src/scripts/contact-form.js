// Formulario estático (FASE 1): prepara un mensaje en el cliente de correo del visitante.
// El envío real contra la API llega en la FASE 5; no tocar aquí sin esa indicación.
import { site } from "../data/site.ts";

const CONTACT_EMAIL = site.contactEmail;

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// El script se carga en todas las páginas (BaseLayout), pero el formulario solo existe en el inicio.
if (contactForm && formStatus) {
  const setStatus = (state, message) => {
    formStatus.dataset.state = state;
    formStatus.textContent = message;
  };

  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (!CONTACT_EMAIL || CONTACT_EMAIL.includes('TU_CORREO')) {
      setStatus('error', 'Error: antes de publicar, reemplaza CONTACT_EMAIL y el correo visible por tu dirección real.');
      return;
    }

    setStatus('sending', 'Preparando tu mensaje…');

    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Nuevo contacto web — ${data.get('name')}`);
    const body = encodeURIComponent(`Nombre: ${data.get('name')}\nCorreo: ${data.get('email')}\n\nProyecto:\n${data.get('project')}`);

    setTimeout(() => {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus('success', 'Tu aplicación de correo debería abrirse con el mensaje preparado.');
    }, 400);
  });
}
