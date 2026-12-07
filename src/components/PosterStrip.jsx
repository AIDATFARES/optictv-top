import Image from 'next/image';

const ids = Array.from({ length: 26 }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = ids.slice(0, 13);
const rowB = ids.slice(13);

function Row({ list, reverse }) {
  const items = [...list, ...list];
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {items.map((id, i) => (
          <li key={`${id}-${i}`} aria-hidden={i >= list.length ? 'true' : undefined}>
            <Image src={`/images/posters/optic-poster-${id}.webp`} alt={i >= list.length ? '' : 'Film or series poster from the OpticTV on-demand library'} width={320} height={480} sizes="140px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small film and series posters sliding sideways in opposite directions. Pauses on hover, still under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters">
      <Row list={rowA} />
      <Row list={rowB} reverse />
    </div>
  );
}
