import { Heart } from "lucide-react";
import { toggleFavorite, useJourney } from "../../data/journeyStorage";

export default function FavoriteButton({ id, name }: { id: string; name: string }) {
  const saved = useJourney().favorites.includes(id);
  return <button type="button" className="secondary-button" aria-pressed={saved}
    aria-label={`${saved ? "取消收藏" : "收藏"}${name}`} onClick={() => toggleFavorite(id)}>
    <Heart size={17} fill={saved ? "currentColor" : "none"} />{saved ? "已收藏" : "收藏"}
  </button>;
}
