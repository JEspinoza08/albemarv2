export const SITE = {
  name: "Albemar Bienes Raíces",
  short: "Albemar",
  tagline: "Invierte hoy en el terreno de tus sueños",
  phone: "+51 987 654 321",
  whatsapp: "51987654321",
  email: "contacto@albemar.pe",
  address: "Av. La Molina 1234, Cieneguilla, Lima — Perú",
  whatsappMessage: "Hola Albemar, quiero más información sobre sus proyectos.",
};

export const waLink = (msg = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
