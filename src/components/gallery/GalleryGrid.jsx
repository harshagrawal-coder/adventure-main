import { AnimatePresence } from "framer-motion";
import GalleryCard from "./GalleryCard";

const GalleryGrid = ({ items, onSelect }) => (
  <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
    <AnimatePresence>
      {items.map((item) => (
        <GalleryCard key={item.id} item={item} onClick={onSelect} />
      ))}
    </AnimatePresence>
  </div>
);

export default GalleryGrid;
