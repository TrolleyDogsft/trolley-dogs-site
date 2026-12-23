import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { seo } from '@/content/site'

export const metadata: Metadata = {
  title: seo.westborough.title,
  description: seo.westborough.description,
  alternates: { canonical: '/westborough' },
  openGraph: {
    title: seo.westborough.title,
    description: seo.westborough.description,
    images: [{ url: '/images/restaurant-front.jpg', width: 1200, height: 630, alt: 'Trolley Dogs Kitchen & Grill, 72 East Main Street, Westborough' }],
  },
}

const dogs = [
  ['California', 'Chili and nacho cheese'],
  ['Duke', 'Relish, onion, and deli mustard'],
  ['Chicago', 'Relish, onion, deli mustard, tomato, and sport pepper'],
  ['Duchess', 'Caramelized onion'],
  ['Western', 'BBQ sauce, onion, and nacho cheese'],
  ['New Yorker', 'Sauerkraut and deli mustard'],
  ['Tex-Mex', 'Salsa, onion, and nacho cheese'],
]

const fries = [
  ['Golden Fries', '$5'],
  ['Golden Plank Fries', '$6'],
  ['Chili Cheese Fries', '$7'],
  ['Nacho Fries', '$7'],
  ['Western Fries', '$7'],
]

const sandwiches = [
  ['Italian', '$16', 'Mortadella, soppressata, coppa cured ham, provolone, lettuce, pickle, tomato, onion, and seasoned olive oil. Imported Italian cold cuts.'],
  ['Steak & Cheese', '$16', 'Chuck steak, mushrooms, onions, roasted peppers, Cooper Sharp, and Parmesan.'],
  ['Prosciutto & Pesto', '$16', 'Imported prosciutto, roasted peppers, fresh mozzarella, and pesto.'],
  ['Chicken Parm', '$15', 'Homemade chicken parm with mozzarella and Parmesan.'],
  ['Meatball', '$15', 'Homemade meatballs and gravy with mozzarella and Parmesan.'],
  ['Eggplant Parm', '$15', 'Homemade eggplant parm with mozzarella and Parmesan.'],
  ['Cheese Burger', '$12', 'Six-ounce fresh patty, Cooper cheese, lettuce, tomato, and onion.'],
  ['Hot Chicken Sandwich', '$12', 'Battered and fried, with tomato, pickle, onion, hot honey, and Gi Gi sauce.'],
  ['Chicken Tenders', '$12', 'Four large battered chicken tenders, choice of sauce.'],
  ['Mozzarella Squares', '$9', 'Three large mozzarella squares with special marinara sauce.'],
]

const handCrafted = [
  ['Raspberry Rickey Lemonade', 'Sprite and raspberry puree'],
  ['Happy Island Lemonade', 'Peach and mango puree'],
  ['Sea Breeze Lemonade', 'Strawberry and coconut puree'],
  ['Blue Lagoon Lemonade', 'Curaçao and coconut puree'],
  ['Arnold Palmer', 'Half iced tea, half lemonade'],
  ['Dirty Dr. Pepper', 'Coconut syrup and cream'],
  ['Dirty Orange', 'Vanilla syrup and cream'],
  ['Dirty Coke / Root Beer', 'Vanilla syrup and cream'],
  ['Dirty Strawberry', 'Vanilla syrup and cream'],
]

const otherDrinks = [
  ['Fresh Squeezed Lemonade', '$5'],
  ['Water', '$3'],
  ['Canned Beverage', '$4'],
  ['Bottled Beverage', '$4'],
  ['Coke / Diet Coke / Sprite', '$2'],
]

const head = { fontFamily: 'var(--font-head)', textTransform: 'uppercase' as const, letterSpacing: '0.04em' }

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ ...head, fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.25em', color: 'var(--red)', marginBottom: 8 }}>{eyebrow}</div>
      <h2 style={{ ...head, fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', fontWeight: 700, color: 'var(--dark)', lineHeight: 1.05 }}>{title}</h2>
    </div>
  )
}

function MenuRow({ name, price, desc }: { name: string; price?: string; desc?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderBottom: '1px solid rgba(28,15,8,0.1)' }}>
      <div>
        <div style={{ ...head, fontWeight: 700, fontSize: '1rem', color: 'var(--dark)' }}>{name}</div>
        {desc && <div style={{ color: 'var(--gray)', fontSize: '0.9rem', lineHeight: 1.5, marginTop: 2 }}>{desc}</div>}
      </div>
      {price && <div style={{ ...head, fontWeight: 700, fontSize: '1.05rem', color: 'var(--red)', whiteSpace: 'nowrap' }}>{price}</div>}
    </div>
  )
}

export default function WestboroughPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '72vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <Image src="/images/restaurant-front.jpg" alt="Trolley Dogs Kitchen & Grill at 72 East Main Street, Westborough" fill priority style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,15,8,0.92) 8%, rgba(28,15,8,0.25) 60%)' }} aria-hidden />
        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-8 md:px-16 py-16">
          <div style={{ ...head, fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.25em', color: 'var(--gold)', marginBottom: 14 }}>
            Our First Brick &amp; Mortar
          </div>
          <h1 style={{ ...head, fontSize: 'clamp(2.6rem, 7vw, 5.2rem)', fontWeight: 700, lineHeight: 1.02, color: 'var(--cream)' }}>
            Now in<br />
            <span style={{ color: 'var(--gold)', whiteSpace: 'nowrap' }}>Westborough</span>
          </h1>
          <p style={{ color: 'rgba(251,245,232,0.85)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 560, marginTop: 18 }}>
            Trolley Dogs Kitchen &amp; Grill, 72 East Main Street, Westborough, Massachusetts.
            Opening to the public in early January 2027.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 26 }}>
            <a href="#parking" style={{ background: 'var(--red)', color: 'var(--cream)', padding: '13px 28px', ...head, fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.14em', textDecoration: 'none' }}>
              Parking &amp; Directions
            </a>
            <a href="#menu" style={{ border: '1.5px solid rgba(251,245,232,0.45)', color: 'var(--cream)', padding: '12px 26px', ...head, fontSize: '0.82rem', fontWeight: 500, letterSpacing: '0.14em', textDecoration: 'none' }}>
              See the Menu
            </a>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section style={{ background: 'var(--cream)', padding: '72px 24px' }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle eyebrow="72 East Main Street" title="The New Home Base" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div style={{ color: 'var(--gray)', fontSize: '1rem', lineHeight: 1.85 }}>
              <p>
                After more than 25 years on the road, Trolley Dogs has a home of its own. We took over
                the restaurant at 72 East Main Street in February 2026, renovated it inside and out, and
                brought in panel power so all five of our trucks park and operate from here full time.
              </p>
              <p style={{ marginTop: 16 }}>
                Inside, the restaurant carries the truck colors — yellow, red, and cyan under a black
                ceiling — with an open kitchen, so you can watch your food being cooked. The trucks and
                catering aren&rsquo;t going anywhere; Westborough is where they live now.
              </p>
              <p style={{ marginTop: 16 }}>
                We open to the public in <strong style={{ color: 'var(--dark)' }}>early January 2027</strong>.
                Hours and a restaurant phone number will be posted here as soon as they&rsquo;re set.
              </p>
                          <div className="grid grid-cols-2 gap-3" style={{ marginTop: 16 }}>
                <div style={{ position: 'relative', aspectRatio: '4/3' }}>
                  <Image src="/images/restaurant-inside.jpg" alt="Open kitchen inside Trolley Dogs Westborough" fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
                </div>
                <div style={{ position: 'relative', aspectRatio: '4/3' }}>
                  <Image src="/images/restaurant-fleet.jpg" alt="The five Trolley Dogs trucks parked behind the Westborough restaurant" fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
                </div>
              </div>
            </div>
            <div>
              <video
                src="/restaurant-inside.mp4"
                poster="/images/restaurant-inside-poster.jpg"
                controls
                playsInline
                preload="metadata"
                style={{ width: '100%', maxWidth: 400, height: 'auto', aspectRatio: '9 / 16', objectFit: 'contain', background: '#000', display: 'block', margin: '0 auto', border: '3px solid var(--dark)' }}
              />
              <p style={{ color: 'var(--gray)', fontSize: '0.85rem', marginTop: 10 }}>A quick look inside — 15 seconds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PARKING */}
      <section id="parking" style={{ background: '#F5C518', padding: '72px 24px', borderTop: '4px solid var(--dark)', borderBottom: '4px solid var(--dark)' }}>
        <div className="max-w-[1100px] mx-auto">
          <div style={{ ...head, fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.25em', color: 'var(--red)', marginBottom: 8 }}>Before You Come</div>
          <h2 style={{ ...head, fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', fontWeight: 700, color: 'var(--dark)', marginBottom: 20 }}>Parking &amp; How to Find Us</h2>
          <div style={{ background: 'var(--red)', color: 'var(--cream)', padding: '14px 20px', ...head, fontWeight: 700, letterSpacing: '0.08em', fontSize: '1rem', marginBottom: 24 }}>
            No front off-street parking — park in back
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, color: 'var(--dark)', fontSize: '1.02rem', lineHeight: 1.7 }}>
              {[
                'Turn in at the first driveway past CVS (74 East Main). That driveway is entrance only.',
                'Park behind the building. The second driveway is exit only.',
                'Come in the back door and follow the long walkway past the gated commissary into the restaurant.',
                'Or park next door at Santander Bank (70 East Main), at the edge of their lot by the fence, and walk across to our front door. Thank you to our bank neighbors.',
              ].map((step, i) => (
                <li key={i} style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
                  <span style={{ ...head, background: 'var(--dark)', color: 'var(--gold)', fontWeight: 700, width: 32, height: 32, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Trolley+Dogs+72+East+Main+Street+Westborough+MA"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-block', background: 'var(--dark)', color: 'var(--cream)', padding: '13px 28px', ...head, fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.14em', textDecoration: 'none', marginTop: 6 }}
              >
                Get Directions
              </a>
            </ol>
            <div style={{ position: 'relative', aspectRatio: '4/3', border: '3px solid var(--dark)' }}>
              <Image src="/images/restaurant-street.jpg" alt="Trolley Dogs Kitchen & Grill seen from across East Main Street, between Santander Bank and CVS" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ background: 'var(--cream2)', padding: '72px 24px' }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle eyebrow="Kitchen & Grill Menu" title="What We're Serving" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            <div>
              <h3 style={{ ...head, fontSize: '1.35rem', fontWeight: 700, color: 'var(--red)' }}>Trolley Dogs</h3>
              <p style={{ color: 'var(--gray)', fontSize: '0.92rem', margin: '6px 0 10px' }}>
                Gigantic handmade 100% beef dogs on a toasted sub roll.
              </p>
              {dogs.map(([name, desc]) => <MenuRow key={name} name={name} desc={desc} />)}
              <MenuRow name="The Original" price="$8" desc="Plain or with ketchup or mustard" />
              <p style={{ ...head, fontWeight: 700, color: 'var(--dark)', marginTop: 16, fontSize: '1rem' }}>
                Any Specialty Trolley Dog $10 · Original $8
              </p>
              <p style={{ color: 'var(--gray)', fontSize: '0.95rem', marginTop: 10, lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--dark)' }}>Dog Bowl:</strong> Make any specialty dog into a Dog Bowl — we replace the roll with a bed of fries, cut up the dog, and add the toppings. No extra charge.
              </p>

              <h3 style={{ ...head, fontSize: '1.35rem', fontWeight: 700, color: 'var(--red)', marginTop: 40 }}>Fries</h3>
              <div style={{ marginTop: 10 }}>
                {fries.map(([name, price]) => <MenuRow key={name} name={name} price={price} />)}
              </div>
            </div>

            <div>
              <h3 style={{ ...head, fontSize: '1.35rem', fontWeight: 700, color: 'var(--red)' }}>Subs, Sandwiches &amp; Sides</h3>
              <div style={{ marginTop: 10 }}>
                {sandwiches.map(([name, price, desc]) => <MenuRow key={name} name={name} price={price} desc={desc} />)}
              </div>
            </div>

            <div>
              <h3 style={{ ...head, fontSize: '1.35rem', fontWeight: 700, color: 'var(--red)' }}>24oz Hand Crafted Beverages — $7</h3>
              <div style={{ marginTop: 10 }}>
                {handCrafted.map(([name, desc]) => <MenuRow key={name} name={name} desc={desc} />)}
              </div>
            </div>

            <div>
              <h3 style={{ ...head, fontSize: '1.35rem', fontWeight: 700, color: 'var(--red)' }}>More Drinks</h3>
              <div style={{ marginTop: 10 }}>
                {otherDrinks.map(([name, price]) => <MenuRow key={name} name={name} price={price} />)}
              </div>
              <p style={{ color: 'var(--gray)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: 24 }}>
                Phone-in, online, and pickup ordering are on the way — details will be posted here
                before we open. For catering and booking the trucks, use our{' '}
                <Link href="/book" style={{ color: 'var(--red)', fontWeight: 700 }}>booking page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
