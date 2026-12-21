import { useEffect, useRef, useState } from "react";

export type WorkshopImage = { src: string; alt?: string };
export type WorkshopGalleryProps = {
  images?: WorkshopImage[];
  eyebrow?: string;
  title?: React.ReactNode;
  caption?: string;
  autoPlay?: boolean;
  height?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** Accessible, flat 2D workshop gallery. Kept under the existing export name for compatibility. */
export default function WorkshopGallery({
  images = [], eyebrow = "WORKSHOP MEDIA · OUR WORK", title = "Inside the workshop.",
  caption = "Select an image to view it larger.", className = "", style,
}: WorkshopGalleryProps) {
  const [selected, setSelected] = useState<WorkshopImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const media = images.filter((image) => image?.src).slice(0, 24);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open && typeof dialog.showModal === "function") dialog.showModal();
    else if (selected && !dialog.open) dialog.setAttribute("open", "");
    else if (!selected && dialog.open) dialog.close();
  }, [selected]);
  return (
    <section className={`workshop-gallery ${className}`} style={style} aria-label="Workshop media gallery">
      <style>{`.workshop-gallery{width:min(100% - 48px,1280px);margin:36px auto 90px}.workshop-gallery-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:24px}.workshop-gallery-eyebrow{color:#658465;font:600 10px/1.4 Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}.workshop-gallery-title{margin:10px 0 0;color:#171818;font:500 clamp(34px,5vw,62px)/.98 Inter,system-ui,sans-serif;letter-spacing:-.065em}.workshop-gallery-caption{max-width:34ch;color:#707171;font:14px/1.6 Inter,system-ui,sans-serif}.workshop-gallery-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}.workshop-gallery-item{grid-column:span 4;min-height:250px;padding:0;overflow:hidden;border:1px solid #e1e4e0;border-radius:3px;background:#f0f2ef;cursor:zoom-in}.workshop-gallery-item:nth-child(6n+1),.workshop-gallery-item:nth-child(6n+2){grid-column:span 6;min-height:360px}.workshop-gallery-item img{display:block;width:100%;height:100%;min-height:inherit;object-fit:cover;transition:transform .45s ease}.workshop-gallery-item:hover img{transform:scale(1.025)}.workshop-gallery-dialog{width:min(92vw,1100px);max-width:none;max-height:90vh;padding:12px;border:1px solid #dfe2de;border-radius:8px;background:#fff}.workshop-gallery-dialog::backdrop{background:#101410bb;backdrop-filter:blur(4px)}.workshop-gallery-dialog img{display:block;max-width:100%;max-height:78vh;margin:auto;object-fit:contain}.workshop-gallery-dialog button{display:block;margin:0 0 10px auto;border:1px solid #dfe2de;border-radius:50%;width:38px;height:38px;background:white;color:#171818;font-size:22px;cursor:pointer}@media(max-width:640px){.workshop-gallery{width:calc(100% - 40px);margin:24px auto 60px}.workshop-gallery-head{display:block}.workshop-gallery-caption{margin-top:12px}.workshop-gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.workshop-gallery-item,.workshop-gallery-item:nth-child(6n+1),.workshop-gallery-item:nth-child(6n+2){grid-column:span 1;min-height:190px}.workshop-gallery-item:nth-child(4n+1){grid-column:span 2;min-height:250px}}@media(prefers-reduced-motion:reduce){.workshop-gallery-item img{transition:none}}`}</style>
      <header className="workshop-gallery-head">
        <div><span className="workshop-gallery-eyebrow">{eyebrow}</span><h2 className="workshop-gallery-title">{title}</h2></div>
        <p className="workshop-gallery-caption">{caption}</p>
      </header>
      <div className="workshop-gallery-grid">
        {media.map((image, index) => (
          <button className="workshop-gallery-item" type="button" key={`${image.src}-${index}`} onClick={() => setSelected(image)} aria-label={`View ${image.alt || `workshop image ${index + 1}`} larger`}>
            <img src={image.src} alt={image.alt || `Workshop media image ${index + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {selected && <dialog ref={dialogRef} className="workshop-gallery-dialog" aria-label="Workshop image viewer" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <button type="button" aria-label="Close image viewer" onClick={() => setSelected(null)}>×</button>
        <img src={selected.src} alt={selected.alt || "Workshop media image"} />
      </dialog>}
    </section>
  );
}
