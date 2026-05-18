export const SITE = {
  name: "Zaheer Electronics",
  whatsapp: "+2347035316397",
  whatsappDisplay: "+234 703 531 6397",
  mapsUrl: "https://maps.app.goo.gl/YijyjZ4MYLEYabYT8",
  mapsEmbed:
    "https://www.google.com/maps?q=Zaheer+Electronics&output=embed",
  tagline: "Powering Homes & Businesses with Premium Electronics",
};

export const waLink = (msg: string) =>
  `https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(msg)}`;
