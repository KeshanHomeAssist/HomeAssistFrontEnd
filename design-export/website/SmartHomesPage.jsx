const { Button, Icon } = window.HomeAssistDesignSystem_cf0a2b;

/* /smart-homes — geyser control, scheduling and solar water heating.

   Split off /geyser-replacements on 30 August 2026. Three reasons: it is a
   different purchase decision made at a different time, it was making an
   already long configurator page longer, and the search intent is different —
   somebody whose geyser has burst is not shopping for a scheduler.

   ACCURACY NOTE, AND IT MATTERS ON THIS PAGE MORE THAN MOST.

   The Elon 100 was first written up here as a supply-side product only — DC from
   the panels to the element, no app, no schedule, no leak detection. That came
   from the manufacturers' public pages: neither kwikot.com nor poweroptimal.com
   documents the control side anywhere, on any page read on 30 August 2026.

   CORRECTED 30 August 2026 on Keshan's instruction. He fits these. The unit's
   own label reads "elon SMART HOT WATER SYSTEM by PowerOptimal" and carries an
   SSID, which is physical confirmation of the Wi-Fi, and the device does
   schedule, read cylinder temperature and flag a leak. If anyone re-checks this
   against the manufacturers' websites and finds nothing, that is why — the
   websites are thin, not the product.

   The page still splits the three by what they change, because it is a real
   distinction and it is how somebody chooses: the Elon is the only one that
   changes where the energy comes from, and it is the only one whose
   load-shedding answer depends on whether panels were actually fitted.

   RENAMED AND RE-SPECCED 8 September 2026, on Keshan's instruction after a
   fact-check against kwikot.com/the-elon-smart-water-heating-unit and
   PowerOptimal's spec sheets (docs.poweroptimal.com). The unit Kwikot sells and
   Home Assist fits is the ELON SMART, not the Elon 100 — two different
   PowerOptimal models. Elon Smart figures: array < 3 kW at 30-230 V DC,
   18A AC / 15A DC, payback 2-4 years per Kwikot. The Elon 100's 20-250 V /
   larger-array figures do NOT apply to this card. Leak detection on the Elon
   Smart is a premium-app feature PowerOptimal schedules for H2 2026, so the
   card and the table say "fault alerts", not "detects a leak".

   Sources, read 30 August and 8 September 2026:
     kwikot.com/the-elon-smart-water-heating-unit
     docs.poweroptimal.com (Elon Smart thermostat specification)
     plentify.io/non-solar-households
     sonoffafrica.co.za/product/sonoff-32-amp-din-rail-basic-1gsp (DB unit)
     energybee.co.za/guides/best-geyser-timers-south-africa-2026 (DB savings)

   GEYSERWISE MAX ADDED 19 October 2026 on Keshan's instruction, as the third
   card, with the distribution board unit kept on the right. It is the
   controller Home Assist fits on solar water heating, it is in the solar
   prize, and it is a Home Assist Rewards prize in its own right — the
   /rewards page links to #geyserwise. Specification from retailer-published
   Geyserwise product information (invertsolar.co.za, read 19 October 2026):
   keypad display of temperature, time, day, mode and faults; 30-75 C, factory
   55 C; daily timer with four time settings; error codes E1-E7 (E1-E9 on a
   pumped solar system); mechanical cut-out at 90 C; differential control for
   12 V and 220 V pumped solar; 30 A main relay, max 4 kW. The standard Max has
   no app — phone control is a separate Wi-Fi upgrade — which is why the table
   says so and the intro no longer claims every device works from a phone.
   Retail about R1,699. No published savings figure, so no savings badge.

   The DB board hardware is confirmed as the Sonoff BASIC-1GSP, a 32 A
   double-pole DIN rail switch — the earlier "held until confirmed" note on the
   comparison table is resolved. */

function shTrack(name, params) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(Object.assign({ event: name }, params));
  if (typeof window.gtag === 'function') window.gtag('event', name, params);
}

const SH_PROBLEM = [
  ['zap', 'It is the biggest single load in the house',
   'A 150 litre cylinder with a 3 kW element is roughly 13 amps at 230 volts, and it heats whether anyone is home or not.'],
  ['clock', 'It reheats on a schedule nobody set',
   'A thermostat only knows the water is cold. It does not know that nobody will use it until seven tomorrow morning.'],
  ['trending-up', 'The tariff keeps moving',
   'A full reheat is roughly R20 to R30 today. The arithmetic that made an uncontrolled geyser tolerable a few years ago no longer does.']
];

const SH_DEVICES = [
  {
    id: 'elon',
    kind: 'Energy source and control',
    name: 'Kwikot Elon Smart',
    made: 'Made by PowerOptimal, sold through Kwikot',
    makerHref: 'https://poweroptimal.com/',
    summary: 'Feeds DC current straight from photovoltaic panels to a standard geyser element, with mains AC as backup — and schedules and monitors the cylinder from a phone.',
    points: [
      'No inverter and no battery — the panels connect to the element directly',
      'Schedules the element and reports on it from a mobile app',
      'Reads the cylinder temperature, and alerts early on faults — element failure, hot connections, incorrect wiring',
      'Runs completely off-grid, or on AC as backup',
      'Accepts a solar array up to 3 kW, at 30 to 230 V DC, with over- and undervoltage protection'
    ],
    claim: 'Kwikot states payback periods of 2 to 4 years with a solar PV installation.',
    claimHref: 'https://www.kwikot.com/the-elon-smart-water-heating-unit',
    notThis: 'It needs Wi-Fi for the app, and it only keeps heating through load-shedding if photovoltaic panels are actually fitted — on AC alone it goes off with everything else. The panels are a separate cost and a separate trade.',
    range: 'The Elon Smart is the unit most homes fit. Kwikot also sells the Elon range as a full solar PV kit and as a water heater kit, so what you need depends on whether you already have panels.',
    price: 'R3,500 to R4,000 for the unit, indicative and excluding panels.',
    monthly: 'No monthly cost.',
    fitting: 'A plumber, if your geyser already has an isolator — no electrician needed. Connecting photovoltaic panels does need a PV installer electrician, and that work is certified through the PV Green Card scheme. Home Assist can arrange it.',
    fittingLink: { href: 'https://pvgreencard.co.za/app/directory/', text: 'PV Green Card installer directory' },
    image: '/assets/illustrations/smart-elon.jpg',
    imageAlt: 'The Elon Smart unit, a compact blue enclosure with AC and DC terminal blocks and a temperature probe.',
    href: 'https://www.kwikot.com/the-elon-smart-water-heating-unit'
  },
  {
    id: 'hotbot',
    kind: 'When the element runs',
    name: 'Plentify HotBot',
    made: 'Made by Plentify, South Africa',
    summary: 'A small controller fitted at an existing geyser that puts the element on a schedule and reports what it is doing, from a phone.',
    points: [
      'Schedules and controls heating around your household routine',
      'Monitors cylinder temperature in real time',
      'Detects a potential leak before it causes damage',
      'Load-shedding aware, and a vacation mode',
      'Optimises for solar hours on compatible systems'
    ],
    claim: 'Plentify states households using HotBot save on average R355 per month on their electricity bill.',
    claimHref: 'https://plentify.io/non-solar-households/',
    notThis: 'It fits electric and thermosyphon solar thermal geysers — not pumped solar thermal, and not gas. It wants Wi-Fi within 10 metres, though it carries a backup connection so losing the house Wi-Fi does not leave it stranded.',
    range: 'The HotBot is the geyser device. Plentify makes other devices in the same family, and some of those do involve photovoltaic work.',
    price: 'R849 excluding VAT, once off.',
    monthly: 'R149 per month thereafter. Additional units R99 per month. Plentify offers a 60-day free trial.',
    fitting: 'A plumber only, because it sits at the cylinder. If a model in the range needs photovoltaic work, that step needs a PV installer electrician as well.',
    image: '/assets/illustrations/smart-hotbot.jpg',
    imageAlt: 'The Plentify HotBot, a flat dark controller with a status light, fitted at the geyser.',
    href: 'https://plentify.io/non-solar-households/'
  },
  {
    id: 'geyserwise',
    kind: 'When and how hot, from the wall',
    name: 'Geyserwise Max',
    made: 'Made by Geyserwise, South Africa',
    summary: 'An electronic geyser thermostat and timer with a keypad display on the wall. You see the water temperature at a glance and set when, and how hot, the geyser heats.',
    points: [
      'Shows the water temperature, time, day, heating mode and any fault on the display',
      'Daily programmable timer with four time settings',
      'Temperature set anywhere from 30 to 75 °C, with a factory default of 55 °C',
      'Flags faults with an error code, and has a mechanical safety cut-out at 90 °C',
      'Doubles as the controller for a pumped solar water heating system, switching the circulation pump',
      'A 30 A relay, for elements up to 4 kW'
    ],
    claim: null,
    note: null,
    notThis: 'The standard Max has no app and needs no Wi-Fi: you set it on the keypad. Controlling it from a phone needs a separate Wi-Fi upgrade. It does not take power directly from photovoltaic panels.',
    range: 'The Max is the Geyserwise model built for solar water heating as well as electric geysers. Geyserwise also makes simpler timers and a separate photovoltaic range.',
    price: 'Around R1,700 retail for the unit, indicative.',
    monthly: 'No monthly cost.',
    fitting: 'A plumber, at the cylinder, provided your geyser already has an isolator. The keypad is mounted where you can see it.',
    image: '/assets/illustrations/smart-geyserwise.webp',
    imageAlt: 'Illustration of the Geyserwise Max controller with its keypad display, sensor cables and power plug.',
    href: null
  },
  {
    /* Supplied hardware, not a Home Assist product. There is no branded
       solution yet — this is a hardware deal — so the device is described by
       what it does and the wordmark has been removed from the product image.
       Do not reintroduce Home Assist branding on the unit itself until there
       is an actual branded product to brand. */
    id: 'db-breaker',
    kind: 'When the element runs',
    name: 'Distribution board geyser controller',
    made: 'Supplied and installed by Home Assist',
    note: 'This is the Home Assist Rewards prize: five fitted free every month, Nov–Jan, for geyser replacement customers.',
    summary: 'A compact smart breaker fitted inside your distribution board by a qualified electrician. No plumbing changes and no mess — installed in under an hour.',
    points: [
      'Puts the geyser on a schedule so it heats outside peak tariff hours',
      'Learns the household routine, so hot water is ready when it is wanted',
      'Wi-Fi, on a 32 A double-pole DIN rail unit that clips into the existing board',
      'A physical button on the face of the unit',
      'Tracks live power and energy use, with daily and monthly history in the app',
      'Logs a warning on a leak or a component fault, and routes it to an installer'
    ],
    claim: 'Timing a geyser into two daily heating blocks typically saves R200 to R400 a month, per Energy Bee’s 2026 geyser timer guide.',
    claimHref: 'https://energybee.co.za/guides/best-geyser-timers-south-africa-2026',
    notThis: 'It does not read the water temperature. It switches the supply and reports on it, which is why it is the simplest of the three and the one that keeps working when you are standing in front of it.',
    range: 'The hardware is the Sonoff BASIC-1GSP, a 32 A double-pole DIN rail switch with energy monitoring, built on Matter over Wi-Fi.',
    price: 'R400 to R650 excluding VAT for the unit, indicative.',
    monthly: 'No monthly cost.',
    fitting: 'An electrician, because the unit clips into your distribution board. No plumbing work at all.',
    image: '/assets/illustrations/smart-dbboard.jpg',
    imageAlt: 'A DIN rail geyser controller clipped into a distribution board, with Wi-Fi and heat indicators and a push button on the face.',
    href: 'https://sonoffafrica.co.za/product/sonoff-32-amp-din-rail-basic-1gsp/'
  }
];

/* Deliberately not one ranked table. The Elon changes the energy source; the
   other two change the schedule. Comparing them on a single list of ticks is
   how somebody ends up buying a PV kit when what they wanted was an app. */
const SH_TABLE = [
  ['Puts the geyser on a schedule', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Controlled from a phone', 'Yes', 'Yes', 'With Wi-Fi upgrade', 'Yes'],
  ['Reads cylinder temperature', 'Yes', 'Yes', 'Yes, on the keypad', 'No'],
  ['Detects a leak', 'Fault alerts', 'Yes', 'Fault codes', 'Limited'],
  ['Takes DC directly from PV panels', 'Yes', 'No', 'No', 'No'],
  ['Runs through load-shedding', 'Only with PV fitted', 'No', 'No', 'No'],
  ['Needs Wi-Fi', 'Yes', 'Yes, within 10 m', 'No', 'Yes'],
  ['Works if connectivity fails', 'Yes, with mobile app', 'Yes, backup connection', 'Yes, keypad on the wall', 'Yes, press the button'],
  ['Fitted at', 'The cylinder', 'The cylinder', 'The cylinder, keypad on the wall', 'The DB board'],
  ['Who installs it', 'Plumber', 'Plumber', 'Plumber', 'Electrician'],
  ['Indicative hardware', 'R3,500 - R4,000 ex VAT', 'R849 ex VAT', 'About R1,700 retail', 'R400 - R650 ex VAT'],
  ['Monthly cost', 'None', 'R149', 'None', 'None']
];

const SH_FAQ = [
  ['Which one should I actually buy?',
   'All four schedule the geyser, so that is not the deciding question. If the bill is the problem and you have roof space, the Elon is the only one that takes water heating off the grid, and it is the biggest single change of the three — but it needs panels, and those are a separate cost and a separate trade. If you want scheduling, temperature and leak detection without going near a roof, the HotBot does that for the lowest upfront cost. If you want the simplest thing, no plumbing work at all and a button you can press when the Wi-Fi is down, the distribution board unit does that. If you want to see the water temperature on the wall and set it without an app — or you have, or are adding, solar water heating — the Geyserwise Max does that.'],
  ['Can I have more than one?',
   'Yes, and the combination people ask for most is a PV supply plus a schedule — the Elon deciding where the energy comes from and a controller deciding when the element runs. Tell us what you already have and we will say plainly whether adding the second one is worth it on your setup.'],
  ['Who has to install it, and will I need a certificate of compliance?',
   'The two devices that sit at the cylinder are plumbing work, provided the geyser already has an isolator — a plumber, no electrician, and no certificate of compliance charge. The distribution board unit is electrical work and needs an electrician. Wherever an electrician is involved, expect a certificate of compliance to be charged for, because anyone who touches your board has to issue one. Connecting photovoltaic panels is a third trade again: a PV installer electrician, certified through the PV Green Card scheme, which Home Assist can arrange for you.'],
  ['Will this void my geyser warranty?',
   'Not if it is installed to the manufacturer’s specification by a registered plumber and, where electrical work is involved, a qualified electrician. Work that is not is exactly how warranties get voided — which is the same argument we make about the installation itself on the geyser replacements page.'],
  ['Do the savings figures hold up?',
   'They are published figures — the manufacturers’ own for the Elon Smart and the HotBot, and Energy Bee’s independent 2026 geyser timer guide for the distribution board unit — and every one is quoted as such and linked to its source rather than presented as our own. Every one of them depends on what you pay for electricity, whether you already have solar PV, whether the geyser is on a schedule at all, and whether the household changes how it showers. Our own worked example is two people on a 150 litre cylinder with a simple twice-daily scheduler, saving in the region of R300 a month at September 2026 tariffs. Treat a published figure as the best case a well-matched installation reaches, not as a number to budget against.'],
  ['Can you fit one to a geyser you did not install?',
   'Yes. We will check the existing installation first, because fitting a controller to a cylinder that has no working pressure control or no vacuum breakers is putting a schedule on a problem rather than fixing it.']
];

/* One card per device. The savings badge is identical on all three tiles and
   links to the published source of the figure — Kwikot, Plentify and Energy
   Bee respectively — because the "Before you compare the prices" note promises
   the claims are labelled, and a label you can click is a stronger label.

   Everything below the price — what it does not do, other models, who installs
   it — sits behind a "Learn more" disclosure so the three tiles compare at a
   glance and the detail is still one tap away. Closed on the server and on
   first paint, so the prerendered HTML and the hydrated page agree. */
function ShDeviceCard({ d }) {
  const [open, setOpen] = React.useState(false);
  function toggle() {
    const next = !open;
    setOpen(next);
    shTrack('smart_learn_more', { device: d.id, open: next });
  }
  const RULE = { borderTop: '1px solid var(--web-grey-100)', paddingTop: 12, marginTop: 12 };
  return <div id={d.id} style={{ ...CARD, display: 'flex', flexDirection: 'column', scrollMarginTop: 90 }}>
    <div style={{ ...LABEL, color: 'var(--web-blue)', marginBottom: 10 }}>{d.kind}</div>
    {/* One frame for all three. Each source photograph is composed to
        the same 4 by 3 on white, so a tall DIN rail unit and a wide
        blue box occupy identical space and the cards read as a set. */}
    {d.image
      ? <div style={{ border: '1px solid var(--web-grey-100)', borderRadius: 3, overflow: 'hidden', marginBottom: 14, aspectRatio: '4 / 3', background: '#fff' }}>
          <img src={d.image} alt={d.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
      : null}
    <h3 style={{ ...H3, fontSize: 19, margin: '0 0 4px' }}>{d.name}</h3>
    <p style={{ ...SMALL, marginBottom: 12 }}>{d.makerHref
      ? <a href={d.makerHref} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{d.made}</a>
      : d.made}</p>
    <p style={{ ...BODY, fontSize: 15, marginBottom: 14 }}>{d.summary}</p>

    <ul style={{ ...BODY, fontSize: 14, margin: '0 0 14px', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {d.points.map(function (p) { return <li key={p}>{p}</li>; })}
    </ul>

    {d.note ? <a href="/rewards" style={{ ...SMALL, display: 'block', margin: '0 0 12px', padding: '8px 10px', background: 'var(--web-navy)', color: '#fff', borderRadius: 2, textDecoration: 'none', fontWeight: 600 }}>
      {d.note} <span style={{ color: 'var(--web-blue-300)' }}>See Home Assist Rewards</span>
    </a> : null}

    {/* The savings badge — same shape on the tiles that have a published figure, linked to its source. */}
    {d.claim ? (d.claimHref
      ? <a href={d.claimHref} target="_blank" rel="noopener noreferrer"
          style={{ ...BODY, fontSize: 14, display: 'block', color: 'var(--web-grey-700)', textDecoration: 'none', background: 'var(--web-blue-050)', border: '1px solid var(--web-blue-100)', borderRadius: 3, padding: '10px 12px' }}>
          {d.claim}
          <span style={{ ...SMALL, display: 'block', marginTop: 6, color: 'var(--web-blue)', fontWeight: 600 }}>Read the source <Icon name="external-link" size={12} color="var(--web-blue)" /></span>
        </a>
      : <p style={{ ...BODY, fontSize: 14, background: 'var(--web-blue-050)', border: '1px solid var(--web-blue-100)', borderRadius: 3, padding: '10px 12px' }}>{d.claim}</p>) : null}

    <div style={{ ...RULE, marginTop: d.claim ? 12 : 4 }}>
      <div style={{ ...LABEL, fontSize: 10, color: 'var(--web-grey-500)', marginBottom: 6 }}>Indicative hardware price</div>
      <p style={{ ...BODY, fontSize: 14, margin: '0 0 6px' }}>{d.price}</p>
      <p style={{ ...SMALL, margin: 0 }}>{d.monthly}</p>
    </div>

    <button type="button" onClick={toggle} aria-expanded={open}
      style={{ ...RULE, ...SMALL, color: 'var(--web-blue)', fontWeight: 700, background: 'none', border: 'none', borderTop: '1px solid var(--web-grey-100)', textAlign: 'left', padding: '12px 0 0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
      <Icon name={open ? 'chevron-up' : 'chevron-down'} size={14} color="var(--web-blue)" />
      {open ? 'Show less' : 'Learn more — what it does not do, and who installs it'}
    </button>

    {/* Rendered always, toggled with display — the copy stays in the
        prerendered HTML for search engines even while the card is closed. */}
    <div style={{ display: open ? 'block' : 'none' }}>
      <div style={RULE}>
        <div style={{ ...LABEL, fontSize: 10, color: 'var(--web-grey-500)', marginBottom: 6 }}>What it does not do</div>
        <p style={{ ...BODY, fontSize: 14, margin: 0 }}>{d.notThis}</p>
      </div>

      {d.range ? <div style={RULE}>
        <div style={{ ...LABEL, fontSize: 10, color: 'var(--web-grey-500)', marginBottom: 6 }}>Other models</div>
        <p style={{ ...BODY, fontSize: 14, margin: 0 }}>{d.range}</p>
      </div> : null}

      <div style={RULE}>
        <div style={{ ...LABEL, fontSize: 10, color: 'var(--web-grey-500)', marginBottom: 6 }}>Who installs it</div>
        <p style={{ ...BODY, fontSize: 14, margin: 0 }}>{d.fitting}</p>
        {d.fittingLink ? <p style={{ ...SMALL, margin: '6px 0 0' }}><a href={d.fittingLink.href} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{d.fittingLink.text}</a></p> : null}
      </div>
    </div>

    <div style={{ marginTop: 'auto', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Button variant="navy" size="sm" fullWidth as="a" target="_blank" rel="noopener"
        href={wa('Hi Home Assist, I would like to know more about the ' + d.name + '. ', 'SMART-2-' + d.id.toUpperCase())}
        iconLeft={<Icon name="message-circle" size={16} color="#fff" />}>Ask about this one</Button>
      {d.href ? <a href={d.href} target="_blank" rel="noopener noreferrer" style={{ ...SMALL, color: 'var(--web-blue)', fontWeight: 600, textAlign: 'center' }}>Manufacturer&rsquo;s product page</a> : null}
    </div>
  </div>;
}

function SmartHomesPage({ go }) {
  return <main className="ha-sh">

    {/* Hero */}
    <section style={{ background: 'var(--web-navy)' }}>
      <div style={{ ...WRAP, padding: '68px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
        <div data-hero-text>
          <Eyebrow onDark>Smart homes</Eyebrow>
          <h1 style={{ ...DISPLAY, color: '#fff', maxWidth: '21ch', marginBottom: 18 }}>Your geyser is the biggest thing on your bill. Control it.</h1>
          <p style={{ ...BODY, color: 'rgba(255,255,255,.85)', fontSize: 17, maxWidth: '54ch', marginBottom: 26 }}>Four ways to spend less on hot water — one changes where the energy comes from, three change when and how hot the element runs. They solve different problems, and this page says which is which rather than ranking them on one list.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <ServiceRequestButton onDark flow="smart" source="smart-homes-hero-popup" code="SMART-SR" />
            <Button as="a" size="lg" variant="onDark" className="ha-wa" target="_blank" rel="noopener"
              href={wa('Hi Home Assist, I would like to talk about smart geyser control. ', 'SMART-1')}
              iconLeft={<Icon name="message-circle" size={18} color="#fff" />}>Ask us which one fits</Button>
            <Button as="a" size="lg" variant="ghost" href="#compare" style={{ color: '#fff', border: '1px solid rgba(255,255,255,.5)' }} iconLeft={<Icon name="table" size={18} color="#fff" />}>Compare the four</Button>
          </div>
        </div>
        {/* Drawn for this page rather than lifted from any manufacturer's app —
            the layout, the wording and the colours are Home Assist's, so it
            illustrates the idea without misrepresenting a specific product. */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
          <img src="/assets/illustrations/smart-phone-mockup.png"
            alt="A phone showing a geyser control screen: the cylinder at 56 degrees with the element off, a morning and an evening heating slot, and the month's consumption"
            style={{ width: 250, maxWidth: '100%', height: 'auto', display: 'block', flex: '0 1 auto' }} />
          <div style={{ minWidth: 0, flex: '1 1 200px' }}>
            <div style={{ ...LABEL, color: 'var(--web-blue-300)', marginBottom: 14 }}>What a controlled geyser gives you</div>
            {[
              ['clock', 'Hot water when you need it, not all day'],
              ['trending-up', 'A bill you can see and change'],
              ['droplets', 'A leak caught before the ceiling goes'],
              ['sun', 'The option to run it off the sun']
            ].map(function (row) {
              return <div key={row[1]} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                <Icon name={row[0]} size={17} color="var(--web-blue-300)" />
                <span style={{ ...SMALL, color: 'rgba(255,255,255,.88)', fontSize: 14 }}>{row[1]}</span>
              </div>;
            })}
            <p style={{ ...SMALL, color: 'rgba(255,255,255,.6)', marginTop: 14 }}>Illustration. Each device has its own app and its own screens.</p>
          </div>
        </div>
      </div>
    </section>

    {/* The problem */}
    <Section eyebrow="Why it is worth doing" title="An uncontrolled geyser heats water nobody asked for"
      intro="Nothing here is exotic. It is the same cylinder you already own, switched more sensibly.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {SH_PROBLEM.map(function (row) {
          return <div key={row[1]} style={CARD}>
            <Icon name={row[0]} size={20} color="var(--web-blue)" />
            <div style={{ ...LABEL, margin: '12px 0 8px' }}>{row[1]}</div>
            <p style={{ ...BODY, margin: 0, fontSize: 14 }}>{row[2]}</p>
          </div>;
        })}
      </div>
    </Section>

    {/* The four devices */}
    <Section tint eyebrow="The options" title="Four products, and one real difference between them"
      intro="All four put your geyser on a schedule. Three show it to you on a phone; the Geyserwise Max does it on a keypad on the wall, with no Wi-Fi to drop. Only the Elon changes where the energy comes from, and that is the decision worth making first — everything else follows from it.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {SH_DEVICES.map(function (d) { return <ShDeviceCard key={d.id} d={d} />; })}
      </div>
      {/* Tried and tested — added 8 September 2026 on Keshan's instruction.
          Home Assist team members run all three devices in their own homes,
          which is the bar for a product appearing on this page. The approvals
          line names the two regimes this hardware falls under — ICASA type
          approval for the Wi-Fi radio, NRCS compulsory specifications for the
          hardware (the Sonoff BASIC-1GSP page publishes its NRCS certification
          number) — and ties "safe and compliant" to proper installation, which
          is the same argument the rest of the page makes. */}
      <div style={{ ...CARD, marginTop: 20 }}>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            <div style={{ ...LABEL, marginBottom: 10 }}>Tried in our own homes</div>
            <p style={{ ...BODY, fontSize: 14 }}>Home Assist team members have fitted, run and tested the Elon Smart, the HotBot and the distribution board controller in their own homes, and the Geyserwise Max is the controller we fit on solar water heating installations. That is the bar for being on this page: we have watched them cut our own bills, and we know they do what their manufacturers say they do.</p>
            <p style={{ ...BODY, fontSize: 14, margin: 0 }}>Each one is approved for safe use in a South African home — Wi-Fi devices are type-approved by ICASA and the hardware meets NRCS compulsory specifications — <strong>provided the installation is done properly</strong>. That is what a Home Assist installer is for: a certificate of compliance is issued for the distribution board controller, and for any photovoltaic connection.</p>
          </div>
          <div style={{ flex: '0 1 auto', display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <img src="/assets/logo/logo-icasa.png" alt="ICASA — Independent Communications Authority of South Africa" style={{ height: 44, width: 'auto', display: 'block' }} />
            <img src="/assets/logo/logo-nrcs.png" alt="NRCS — National Regulator for Compulsory Specifications" style={{ height: 40, width: 'auto', display: 'block' }} />
          </div>
        </div>
      </div>
      {/* Whichever device wins, the installation is the part Home Assist owns.
          Said once, under the three tiles, rather than three times inside them. */}
      <div style={{ ...CARD, marginTop: 20, background: 'var(--web-navy)', border: 'none' }}>
        <div style={{ ...LABEL, color: 'var(--web-blue-300)', marginBottom: 10 }}>One installer for all four</div>
        <p style={{ ...BODY, color: 'rgba(255,255,255,.88)', fontSize: 15, maxWidth: '76ch' }}>Whichever one you pick, Home Assist supplies the device, sends the right trade for it — plumber, electrician or PV Green Card installer — and handles the certificate of compliance where one is needed. We check the geyser it is going onto before we fit anything, and we manage geyser installations for South African insurers every day, so the installation is done the way an assessor expects to find it.</p>
        <Button as="a" size="sm" variant="onDark" target="_blank" rel="noopener"
          href={wa('Hi Home Assist, I would like a smart geyser control installed. ', 'SMART-3')}
          iconLeft={<Icon name="message-circle" size={16} color="#fff" />}>Have Home Assist install it</Button>
      </div>
      <div style={{ ...CARD, marginTop: 20, background: 'var(--web-grey-050)' }}>
        <div style={{ ...LABEL, marginBottom: 10 }}>Before you compare the prices</div>
        <p style={{ ...BODY, fontSize: 14 }}>Hardware prices above are <strong>indicative ranges for the unit only</strong>, and they move with stock and with the exchange rate. Installation is quoted separately once we know what your board and your cylinder look like.</p>
        <p style={{ ...BODY, fontSize: 14 }}><strong>Where an electrician is required, expect a certificate of compliance to be charged for as well.</strong> That is not us adding a line — an electrician who touches your distribution board has to issue one, and it is the document that protects you afterwards. A device fitted by a plumber alone, at a cylinder that already has an isolator, does not attract that cost.</p>
        <p style={{ ...BODY, fontSize: 14, margin: 0 }}>Savings figures are published claims — the manufacturers&rsquo; own for the Elon Smart and the HotBot, and an independent 2026 guide for the distribution board unit — and each badge links to its source. We have not found a published savings figure for the Geyserwise Max, so its tile does not carry one. What any of them saves in your house depends on your tariff, your household&rsquo;s habits and, for the Elon, on your roof and panel array.</p>
      </div>
    </Section>

    {/* Comparison */}
    <Section eyebrow="Side by side" title="What each one actually does" id="compare"
      intro="The first row is the same for all four. The rows worth reading are the PV input, load-shedding and what happens when the connection drops.">
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 760 }}>
          <thead>
            <tr>
              {['', 'Elon Smart', 'Plentify HotBot', 'Geyserwise Max', 'DB breaker'].map(function (h) {
                return <th key={h || 'blank'} style={{ ...LABEL, textAlign: h ? 'center' : 'left', padding: '10px 8px', borderBottom: '2px solid var(--web-navy)', verticalAlign: 'bottom' }}>{h}</th>;
              })}
            </tr>
          </thead>
          <tbody>
            {SH_TABLE.map(function (row) {
              return <tr key={row[0]}>
                <td style={{ ...BODY, margin: 0, fontSize: 14, padding: '10px 8px', borderBottom: '1px solid var(--web-grey-100)' }}>{row[0]}</td>
                {row.slice(1).map(function (cell, i) {
                  return <td key={i} style={{ font: '600 14px/1.3 var(--font-core)', color: cell === 'No' ? 'var(--web-grey-500)' : 'var(--web-navy)', textAlign: 'center', padding: '10px 8px', borderBottom: '1px solid var(--web-grey-100)' }}>
                    {cell === 'Confirm' ? <Confirm /> : cell}
                  </td>;
                })}
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <p style={{ ...SMALL, marginTop: 14, maxWidth: '76ch' }}>Elon Smart and HotBot rows are from the manufacturers&rsquo; published product information, and distribution board breaker rows from the Sonoff BASIC-1GSP product information, read in September 2026. Geyserwise Max rows are from published Geyserwise product information, read in October 2026.</p>
    </Section>

    {/* Running cost — moved here from /geyser-replacements on 30 August 2026.
        It belongs on the page that sells the answer to it, and the honest
        version of this section is mostly caveats, which is why it did not
        belong in the middle of a configurator.

        The worked example is Keshan's, September 2026: two people, a 150 litre
        cylinder, a simple scheduler running an hour in the morning and an hour
        in the evening, saving in the region of R300 a month. It is stated as
        one worked example rather than as a range every household will hit,
        because the four variables beside it genuinely decide the answer. */}
    <Section eyebrow="Running cost" title="What it actually saves, and what that depends on"
      intro="Anybody who quotes you a single savings figure without asking these four questions is guessing. Here is the honest version.">

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          ['zap', 'What you pay for electricity', 'The same saving is worth far more in a municipality at R4.50 a unit than at R2.50. This is the biggest single variable and it is the one nobody in this conversation controls.'],
          ['sun', 'Whether you have solar PV', 'A house already generating its own power in the middle of the day is solving a different problem, and a scheduler that heats at noon may save very little on top of it.'],
          ['clock', 'Whether it is on a schedule', 'An uncontrolled cylinder reheats whenever it cools, all day and all night. Almost all of the saving on this page comes from stopping that.'],
          ['users', 'Whether the household changes anything', 'Shorter showers, staggered showers, a lower thermostat setting. The device makes the change easy. It does not make it for you.']
        ].map(function (row) {
          return <div key={row[1]} style={CARD}>
            <Icon name={row[0]} size={20} color="var(--web-blue)" />
            <div style={{ ...LABEL, margin: '12px 0 8px' }}>{row[1]}</div>
            <p style={{ ...BODY, margin: 0, fontSize: 14 }}>{row[2]}</p>
          </div>;
        })}
      </div>

      <div style={{ ...CARD, marginTop: 20, background: 'var(--web-blue-050)', border: '1px solid var(--web-blue-100)' }}>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            <div style={{ ...LABEL, marginBottom: 10 }}>One worked example</div>
            <p style={{ ...BODY, fontSize: 16, maxWidth: '70ch' }}>Two people, a 150 litre cylinder, and a simple scheduler set to come on for an hour in the morning and an hour in the evening. At September 2026 tariffs that saves in the region of <strong>R300 a month</strong>.</p>
            <p style={{ ...BODY, fontSize: 15, maxWidth: '70ch', margin: 0 }}>Change any one of the four things above and that number moves. A larger household saves more in rand and less in percentage. A house with solar PV may save very little on top of what it already generates. A household that does not change how it showers gets the scheduling saving and not the rest. We would rather tell you that than quote a range you will not reach.</p>
          </div>
          <div style={{ flex: '0 1 300px', minWidth: 220 }}>
            <img src="/assets/illustrations/smart-solar-home.jpg"
              alt="Illustration of a home with rooftop solar panels, a battery unit on the wall and an electric van charging outside"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 3, border: '1px solid var(--web-blue-100)' }} />
            <p style={{ ...SMALL, marginTop: 8 }}>Illustration. Solar on the roof changes the arithmetic — see the Elon Smart above.</p>
          </div>
        </div>
      </div>

      <p style={{ ...SMALL, marginTop: 14, maxWidth: '76ch' }}>Tell us your household size, your cylinder and roughly what you pay for a unit of electricity, and we will work through your own numbers with you rather than repeat this one.</p>
    </Section>

    {/* Installation and compliance */}
    <Section tint eyebrow="Installation" title="Who is allowed to fit it, and what that costs">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        <div style={CARD}>
          <div style={{ ...LABEL, marginBottom: 10 }}>A plumber only</div>
          <p style={{ ...BODY, fontSize: 14 }}>The three devices that sit at the cylinder are plumbing work, provided your geyser already has an isolator. No electrician, and no certificate of compliance charge.</p>
          <p style={{ ...BODY, fontSize: 14, margin: 0 }}>The electrical point has to be within one metre of the cylinder, and a dedicated breaker on the board has to isolate the geyser completely — which a compliant installation already has.</p>
        </div>
        <div style={CARD}>
          <div style={{ ...LABEL, marginBottom: 10 }}>An electrician</div>
          <p style={{ ...BODY, fontSize: 14 }}>The distribution board unit is electrical work, so an electrician fits it. Anything that touches your board is.</p>
          <p style={{ ...BODY, fontSize: 14, margin: 0 }}>Where an electrician is involved, expect a <strong>certificate of compliance to be charged for</strong>. It is a real document with a real cost, and it is what protects you if something goes wrong later.</p>
        </div>
        <div style={{ ...CARD, background: 'var(--web-blue-050)', border: '1px solid var(--web-blue-100)' }}>
          <div style={{ ...LABEL, marginBottom: 10 }}>Adding solar panels</div>
          <p style={{ ...BODY, fontSize: 14 }}>Connecting photovoltaic panels is its own trade. It needs a PV installer electrician, and that work is certified through the PV Green Card scheme.</p>
          <p style={{ ...BODY, fontSize: 14 }}>Home Assist can arrange that step rather than leaving you to find somebody.</p>
          <p style={{ ...BODY, fontSize: 14, margin: 0 }}><a href="https://pvgreencard.co.za/app/directory/" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>PV Green Card installer directory</a></p>
        </div>
      </div>
      <div style={{ ...CARD, marginTop: 20 }}>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            <div style={{ ...LABEL, marginBottom: 10 }}>We check the geyser first</div>
            <p style={{ ...BODY, margin: 0, maxWidth: '76ch' }}>Before we fit any of these we look at the installation it is going onto. A schedule on a cylinder with no working pressure control or no vacuum breakers is a schedule on a problem. If something is missing we tell you what it is and what it costs to put right, separately from the device you came for.</p>
          </div>
          <div style={{ flex: '0 1 320px', minWidth: 220 }}>
            <img src="/assets/illustrations/smart-electrician-db.jpg"
              alt="Illustration of an electrician working at a wall-mounted distribution board inside a home"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 3, border: '1px solid var(--web-grey-100)' }} />
          </div>
        </div>
      </div>
    </Section>

    {/* Full-width illustration band. Supplied by Keshan, 8 September 2026 —
        a visual break between the installation detail and the CTA. */}
    <section>
      <div style={{ ...WRAP, padding: '0 40px 56px' }}>
        <img src="/assets/illustrations/smart-future-home.jpg"
          alt="Illustration of a valley of homes with rooftop solar panels and a service van on the road, opening onto a futuristic connected home"
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4, border: '1px solid var(--web-grey-100)' }} />
        <p style={{ ...SMALL, marginTop: 10 }}>Illustration. Solar on the roof, the geyser on a schedule, and the bill on your phone — the ordinary house is already headed this way.</p>
      </div>
    </section>

    {/* CTA */}
    <NavyBand eyebrow="Tell us what you have" title="Send us your geyser and your bill, and we will say which of the four is worth it.">
      <Button as="a" size="lg" variant="onDark" target="_blank" rel="noopener"
        href={wa('Hi Home Assist, I would like to talk about smart geyser control. My geyser is: ', 'SMART-4')}
        iconLeft={<Icon name="message-circle" size={18} color="#fff" />}>WhatsApp us</Button>
      <Button as="a" size="lg" variant="ghost" href={'tel:' + CH.phoneTel} style={{ color: '#fff', border: '1px solid rgba(255,255,255,.5)' }} iconLeft={<Icon name="phone" size={18} color="#fff" />}>{CH.phone}</Button>
    </NavyBand>

    {/* FAQ */}
    <Section eyebrow="Questions" title="What people ask before fitting one">
      <Accordion items={SH_FAQ} />
    </Section>

    {/* Close */}
    <Section tint eyebrow="Related" title="Replacing the geyser as well?"
      intro="If the cylinder itself is on its way out, fit the control at the same time — the labour is already there and the installation only gets opened once.">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button variant="navy" size="lg" onClick={function () { go('geyserReplacements'); }} iconLeft={<Icon name="clipboard-check" size={18} color="#fff" />}>Build a replacement specification</Button>
        <Button variant="secondary" size="lg" onClick={function () { go('leakDetection'); }} iconLeft={<Icon name="search" size={18} color="var(--web-navy)" />}>Leak detection</Button>
        {/* /smart-homes/smart-metering added 4 October 2026 — the metering leg
            of the smart homes offer: per-home water and electricity readings. */}
        <Button variant="secondary" size="lg" onClick={function () { go('smartMetering'); }} iconLeft={<Icon name="gauge" size={18} color="var(--web-navy)" />}>Smart metering</Button>
      </div>
    </Section>
  </main>;
}

Object.assign(window, { SmartHomesPage });
