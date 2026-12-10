// Photo en bandeau d'une page intérieure, d'après src/data/photos.yaml.
// Le fichier manquant n'empêche pas la compilation : la page s'affiche sans photo.
import { photos } from "./data";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.{jpg,jpeg,png,webp}", { eager: true });
export function pagePhoto(cle: string): ImageMetadata | undefined {
  const name = photos().pages?.[cle];
  if (!name) return undefined;
  const key = Object.keys(files).find((k) => k.endsWith(`/${name}`));
  return key ? files[key].default : undefined;
}
