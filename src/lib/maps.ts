import { site } from "@/config/site";

export function mapLinks() {
  // Liens construits à partir de l'adresse : justes même si les coordonnées GPS sont approximatives.
  const q = encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.country}`);
  return {
    google: `https://www.google.com/maps/search/?api=1&query=${q}`,
    googleDirections: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    waze: `https://waze.com/ul?q=${q}&navigate=yes`,
  };
}
