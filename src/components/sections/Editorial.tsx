/**
 * Editorial pause: one full-bleed photograph, the shop's point of view over it,
 * and a small card for the piece in the picture.
 *
 * Placeholder photo from Unsplash (free to use under the Unsplash License):
 * https://unsplash.com/photos/a-gold-necklace-and-matching-earrings-with-a-textured-leaf-pattern-on-black-velvet
 * Replace with the shop's own: put it in /public and change PHOTO.
 */
const PHOTO_ID = "1787769499983-cf60247272c9";
const PHOTO = `https://images.unsplash.com/photo-${PHOTO_ID}?w=2400&q=80&auto=format`;
const THUMB = `https://images.unsplash.com/photo-${PHOTO_ID}?w=400&h=400&fit=crop&crop=entropy&q=75&auto=format`;

export default function Editorial() {
  return (
    <section className="editorial" data-pose="editorial" data-pose-start="bottom bottom" data-tone="velvet">
      <div className="editorial__media" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="editorial__img" src={PHOTO} alt="" loading="lazy" />
      </div>

      <div className="frame editorial__inner">
        <p className="editorial__lede">
          In Kerala, gold has always been bought on trust: a family name, and a word kept for generations. We keep that
          trust in plain sight. Every piece is weighed in front of you, hallmarked, and priced with the making charge
          written down.
          <span className="editorial__sign">The family at Mahalakshmi, Kochi</span>
        </p>

        <div className="editorial__foot">
          <p className="editorial__statement">
            Worn today <span className="script">kept for</span> generations
          </p>

          <a href="/collections?q=leaf" className="editorial__card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={THUMB} alt="" loading="lazy" width={200} height={200} />
            <span className="editorial__card-text">
              <span className="editorial__card-label">Shown here</span>
              <span className="editorial__card-name">Leaf filigree necklace set</span>
              <span className="editorial__card-detail">22K gold with matching earrings, about 46 g</span>
              <span className="editorial__card-link">See it in the collection</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
