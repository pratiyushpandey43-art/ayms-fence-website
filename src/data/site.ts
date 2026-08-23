export const SITE = {
  name: 'AYMS Fence',
  phone: '281-623-6945',
  phoneHref: 'tel:+12816236945',
  secondaryPhone: '786-772-9437',
  secondaryPhoneHref: 'tel:+17867729437',
  email: 'sales@aymsfence.com',
  emailHref: 'mailto:sales@aymsfence.com',
  yearsInBusiness: 15,
  license: 'Licensed & Insured',
  publicClaimNotice:
    'The 15+ years experience and Licensed & Insured statements are claims published on the existing AYMS Fence website and should be confirmed by the business before launch.',
  tagline: 'Fence installation for homes and businesses across Greater Houston',
  street: '10333 Harwin Dr. Ste No. 235 C',
  city: 'Houston',
  state: 'TX',
  postalCode: '77036',
  addressSourceNote:
    'This address is published on the AYMS contact page. An older Katy address appears in a duplicated footer on one public page, so the canonical address should be owner-confirmed before LocalBusiness schema is published.',
  googleRating: null as number | null,
};

export type FenceType = {
  slug: string;
  name: string;
  shortName: string;
  hero: string;
  shortTagline: string;
  headline: string;
  subhead: string;
  intro: string;
  bestFor: string[];
  styles: { name: string; description: string }[];
  benefits: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  process: { step: string; title: string; body: string }[];
  costFactors: string[];
  sourceUrl: string;
  sourceNote: string;
  startingPrice?: string;
};

export const FENCE_TYPES: FenceType[] = [
  {
    slug: 'wood-fence',
    name: 'Wood Fence',
    shortName: 'Wood',
    hero: '/hero-wood.jpg',
    shortTagline: 'Privacy and a familiar residential finish',
    headline: 'Wood fencing planned around privacy, layout, and upkeep.',
    subhead: 'AYMS publicly lists wooden fencing and shows cedar privacy, horizontal-slat, stained, and board-on-board applications.',
    intro: 'Wood fencing can create a solid visual boundary while giving a property owner choices in board direction, overlap, finish, and gate layout. AYMS publishes wood fencing for Greater Houston homes and businesses. Material, style, finish, and existing-fence work should be confirmed during an estimate rather than assumed from a gallery photo.',
    bestFor: ['Backyards where visual privacy is the main goal', 'Residential boundaries that need a solid screen', 'Layouts that include a coordinated walk gate', 'Owners prepared for periodic wood care'],
    styles: [
      { name: 'Cedar Privacy Fence', description: 'A solid residential screen; confirm the exact cedar product and grade in the estimate.' },
      { name: 'Board-on-Board', description: 'Overlapping boards provide fuller coverage than a simple spaced-picket layout.' },
      { name: 'Horizontal Slat', description: 'Horizontal boards create a more contemporary visual rhythm.' },
      { name: 'Stained Privacy Fence', description: 'Finish changes appearance and care needs; record the product and timing in the scope.' },
      { name: 'Wood Screen Panel', description: 'A focused privacy or visual-separation element for a home or business.' },
      { name: 'Matching Wood Gate', description: 'Plan width, swing direction, latch, and everyday access with the fence line.' },
    ],
    benefits: [
      { title: 'Strong visual privacy', body: 'A solid-board layout can reduce direct views into a yard or work area.' },
      { title: 'Flexible appearance', body: 'Board direction, overlap, trim, and finish can be selected for the property.' },
      { title: 'Repair assessment', body: 'An on-site review can separate an isolated repair from broader replacement needs.' },
      { title: 'Property-specific planning', body: 'Grade, drainage, gates, shared boundaries, and supplied association rules belong in the discussion.' },
    ],
    faqs: [
      { q: 'Which wood styles does AYMS publicly show?', a: 'The public site names cedar privacy, horizontal-slat, stained privacy, board-on-board, and decorative wood-screen applications. Confirm availability and specifications for the property.' },
      { q: 'Will a wood fence provide full privacy?', a: 'Solid and overlapping layouts are commonly selected for privacy. Final coverage depends on board layout, grade changes, gates, and material movement.' },
      { q: 'Can an old wood fence be repaired?', a: 'AYMS publicly discusses repair and replacement. A site review is needed to decide whether isolated components or larger sections should be addressed.' },
      { q: 'What should I share for an estimate?', a: 'Share the approximate line, desired privacy, preferred board direction, gates, existing condition, and any association documents you already have.' },
    ],
    process: [
      { step: '01', title: 'Request an estimate', body: 'Share the property, fence line, privacy goal, existing condition, and gate needs.' },
      { step: '02', title: 'Review the site', body: 'Confirm access, grade, drainage concerns, material choices, and supplied property documents.' },
      { step: '03', title: 'Confirm the scope', body: 'Record the style, line, gates, removal needs, finish, and exclusions in writing.' },
      { step: '04', title: 'Install and review', body: 'Complete the agreed installation, review gate operation, and discuss care questions.' },
    ],
    costFactors: ['Total fence line and layout', 'Selected wood product and board pattern', 'Fence height and grade changes', 'Number and position of gates', 'Existing-fence removal', 'Finish choices and site access'],
    sourceUrl: 'https://aymsfence.com/wooden-fence/',
    sourceNote: 'Wood is listed in the public navigation; supporting style language appears on the residential page and in public captions.',
  },
  {
    slug: 'aluminum-fence',
    name: 'Aluminum Fence',
    shortName: 'Aluminum',
    hero: '/hero-aluminum.jpg',
    shortTagline: 'Open sightlines with a clean ornamental profile',
    headline: 'Aluminum fencing for boundaries where appearance and visibility matter.',
    subhead: 'AYMS lists aluminum for residential and commercial properties, including front-yard, pool-area, entrance, and development applications.',
    intro: 'Aluminum fencing is an open-style boundary for properties that do not need a solid privacy screen. AYMS positions it for front yards, pool areas, entrances, offices, commercial developments, and properties where sightlines matter. Panel style, spacing, gates, finish, and applicable requirements need to be confirmed for each site.',
    bestFor: ['Boundaries where open views are desirable', 'Front yards and visible entrances', 'Pool-area planning after requirements are checked', 'Commercial properties seeking a clean perimeter appearance'],
    styles: [
      { name: 'Aluminum Picket', description: 'An open vertical-picket layout that defines a boundary without creating a solid screen.' },
      { name: 'Ornamental Aluminum', description: 'Decorative details can be selected to coordinate with the property.' },
      { name: 'Pool-Area Aluminum', description: 'A potential pool-boundary material; verify dimensions, openings, and gate hardware for the property.' },
      { name: 'Entrance Fencing', description: 'A clean perimeter treatment for an office, development, or visible entrance.' },
      { name: 'Aluminum Walk Gate', description: 'A pedestrian opening planned around width, swing, latch, and grade.' },
    ],
    benefits: [
      { title: 'Open sightlines', body: 'Picket spacing can define a boundary while keeping landscaping or a view visible.' },
      { title: 'Clean appearance', body: 'A consistent panel and finish can suit residential fronts and commercial entrances.' },
      { title: 'Different upkeep profile', body: 'Care depends on the selected finish, hardware, exposure, and damage.' },
      { title: 'Gate integration', body: 'Walk-gate placement and hardware can be planned as part of the complete layout.' },
    ],
    faqs: [
      { q: 'Is aluminum a privacy fence?', a: 'The aluminum applications published by AYMS are primarily open and ornamental. Compare with solid wood or chain link with privacy slats when screening is the priority.' },
      { q: 'Can aluminum be considered around a pool?', a: 'AYMS publicly lists ornamental iron and aluminum for pool applications. Verify current local, property, and association requirements before selecting dimensions or hardware.' },
      { q: 'What determines the right layout?', a: 'Consider the boundary purpose, sightlines, grade, panel style, finish, gates, and property-specific review requirements.' },
      { q: 'Does every aluminum style suit every property?', a: 'No. Product availability, grade transitions, openings, and gate hardware should be confirmed during the estimate.' },
    ],
    process: [
      { step: '01', title: 'Define the boundary', body: 'Identify what the fence separates, where views should remain open, and where access is needed.' },
      { step: '02', title: 'Review style and requirements', body: 'Compare profiles, spacing, finish, gates, grade, and supplied association or pool documents.' },
      { step: '03', title: 'Confirm the scope', body: 'Document the selected system, layout, gates, hardware, and site conditions.' },
      { step: '04', title: 'Install and review', body: 'Review alignment, gate operation, and care information for the selected product.' },
    ],
    costFactors: ['Fence line and panel system', 'Height, profile, and finish', 'Grade transitions and access', 'Walk or driveway gates', 'Existing-fence removal', 'Property-specific opening and hardware requirements'],
    sourceUrl: 'https://aymsfence.com/aluminum-fence/',
    sourceNote: 'Aluminum is listed in public navigation and described on the residential and commercial pages.',
  },
  {
    slug: 'metal-fence',
    name: 'Metal Fence',
    shortName: 'Metal',
    hero: '/hero-wrought.jpg',
    shortTagline: 'A durable perimeter option for homes and businesses',
    headline: 'Metal fencing selected around strength, access, and appearance.',
    subhead: 'AYMS publishes metal fencing as a separate material and describes it for residential, commercial, and industrial properties.',
    intro: 'Metal fence is a broad category, so a useful estimate should identify the actual system rather than rely on the word metal alone. AYMS lists it as a durable perimeter choice. Product, profile, finish, fabrication needs, gate hardware, and care expectations should be written into the scope.',
    bestFor: ['Properties prioritizing a substantial perimeter', 'Commercial and industrial boundary planning', 'Residential applications where strength is important', 'Layouts coordinating fence panels and gates'],
    styles: [
      { name: 'Metal Picket Fence', description: 'An open boundary; identify the product and finish in the written estimate.' },
      { name: 'Metal Panel Fence', description: 'A panel-based perimeter whose visibility and strength depend on the selected system.' },
      { name: 'Commercial Metal Perimeter', description: 'A business boundary planned around security, access, appearance, and daily use.' },
      { name: 'Coordinated Metal Gate', description: 'A walk or driveway gate specified with the fence system.' },
    ],
    benefits: [
      { title: 'Clear system selection', body: 'Separating material, finish, panel, and hardware avoids vague comparisons.' },
      { title: 'Strength-oriented planning', body: 'The proposed system can be evaluated against the actual boundary and access need.' },
      { title: 'Residential or commercial use', body: 'AYMS publicly positions metal fencing for both customer types.' },
      { title: 'Coordinated access', body: 'Gate size, movement, hardware, and traffic can be considered with the perimeter.' },
    ],
    faqs: [
      { q: 'What does metal fence mean here?', a: 'It is a separate category published by AYMS. A quote should identify the specific product, profile, finish, and hardware.' },
      { q: 'Is metal fencing only commercial?', a: 'No. AYMS publicly lists metal options for residential as well as commercial and industrial properties.' },
      { q: 'How should I compare it with aluminum or wrought iron?', a: 'Compare the actual product, openness, strength goal, finish, care, fabrication, and gate requirements.' },
      { q: 'What helps with an estimate?', a: 'Share the perimeter, visibility preference, access points, gate use, existing condition, and whether appearance or security is the stronger priority.' },
    ],
    process: [
      { step: '01', title: 'Clarify the use', body: 'Define boundary, traffic, visibility, gate, and appearance requirements.' },
      { step: '02', title: 'Identify the system', body: 'Confirm the proposed metal product, profile, finish, hardware, and site fit.' },
      { step: '03', title: 'Document the scope', body: 'Put the layout, gates, removal work, and product details in writing.' },
      { step: '04', title: 'Install and review', body: 'Review the finished perimeter, gate movement, and care information.' },
    ],
    costFactors: ['Specific metal system and finish', 'Fence line, height, and profile', 'Fabrication or standard-panel needs', 'Gate width, hardware, and traffic', 'Grade and access', 'Existing-fence removal'],
    sourceUrl: 'https://aymsfence.com/metal-fence/',
    sourceNote: 'Metal Fence is a separate public navigation item and is named on residential and commercial pages.',
  },
  {
    slug: 'wrought-iron-fence',
    name: 'Wrought Iron Fence',
    shortName: 'Wrought Iron',
    hero: '/hero-wrought.jpg',
    shortTagline: 'Open security with ornamental detail',
    headline: 'Wrought iron fencing planned around welds, finish, posts, and gates.',
    subhead: 'AYMS publicly offers classic ornamental, picket, decorative, pool-and-pet, gate, and custom wrought iron applications.',
    intro: 'Wrought iron can create a substantial boundary without blocking the view. AYMS emphasizes clean welds, protective finishing, secure post installation, accurate alignment, smooth gate operation, and cleanup. Exact design, finish, dimensions, and care should be confirmed for the property.',
    bestFor: ['Entrances and front boundaries with open views', 'Properties balancing appearance and security', 'Pool and pet boundaries after requirements are checked', 'Walk and driveway gates planned with the fence'],
    styles: [
      { name: 'Classic Ornamental Iron', description: 'Traditional details for entrances and properties where appearance matters.' },
      { name: 'Wrought Iron Picket', description: 'An open layout that defines a boundary while preserving sightlines.' },
      { name: 'Decorative Iron', description: 'Curves, finials, scrollwork, and related details can create a distinctive profile.' },
      { name: 'Pool and Pet Fence', description: 'Match spacing and gate choices to the intended use and applicable requirements.' },
      { name: 'Driveway and Walk Gates', description: 'Pedestrian and driveway access designed around property use.' },
      { name: 'Custom Wrought Iron', description: 'A property-specific design discussed around architecture, dimensions, and access.' },
    ],
    benefits: [
      { title: 'Open visibility', body: 'Picket layouts can define the property without creating a solid visual wall.' },
      { title: 'Detail-focused installation', body: 'Welds, finish, posts, alignment, and gate hardware affect the result.' },
      { title: 'Coordinated gates', body: 'Walk and driveway gates can share the fence design language.' },
      { title: 'Maintenance planning', body: 'The finish should be inspected and cared for when wear or damage exposes metal.' },
    ],
    faqs: [
      { q: 'Which styles does AYMS list?', a: 'The public page names classic ornamental, picket, decorative, pool-and-pet, driveway-and-walk-gate, and custom wrought iron.' },
      { q: 'What installation details matter?', a: 'AYMS highlights welds, protective finish, post placement, alignment, gate operation, and cleanup.' },
      { q: 'Can wrought iron preserve a view?', a: 'Open picket layouts can define a boundary while preserving sightlines. Spacing and height still need to fit the intended use.' },
      { q: 'How should finish care be handled?', a: 'Ask which finish is proposed, how it should be cleaned, and how exposed scratches or wear should be addressed.' },
    ],
    process: [
      { step: '01', title: 'Share the design goal', body: 'Discuss the property, preferred style, access points, and boundary purpose.' },
      { step: '02', title: 'Confirm the fit', body: 'Review layout, spacing, gates, finish, grade, and property requirements.' },
      { step: '03', title: 'Install the agreed system', body: 'Complete the fence and gate work with attention to alignment, connections, and finish.' },
      { step: '04', title: 'Final walk-through', body: 'Review the work, gate operation, care questions, and documented follow-up.' },
    ],
    costFactors: ['Fence line and height', 'Picket profile and decorative detail', 'Standard components or custom fabrication', 'Walk and driveway gates', 'Finish and exposure', 'Grade, access, and removal work'],
    sourceUrl: 'https://aymsfence.com/wrought-iron-fence/',
    sourceNote: 'Styles and installation details come from the public wrought iron page; unsupported equipment and coverage claims are excluded.',
  },
  {
    slug: 'chain-link-fence',
    name: 'Chain Link Fence',
    shortName: 'Chain Link',
    hero: '/hero-chainlink.jpg',
    shortTagline: 'Practical enclosure with visibility and flexible options',
    headline: 'Chain link fencing selected by use, mesh, coating, posts, and gates.',
    subhead: 'AYMS publicly offers galvanized, coated, privacy-slat, pet-friendly, commercial-security, and custom-gate chain link options.',
    intro: 'Chain link is an open boundary used for homes, pets, yards, businesses, construction sites, and larger properties. AYMS emphasizes choosing height, wire gauge, coating, posts, gates, and layout for what the fence needs to protect. Mesh tension, framework, footings, connections, and gate hardware belong in the scope.',
    bestFor: ['Yards and pet boundaries where visibility is acceptable', 'Commercial perimeters and equipment areas', 'Construction-site boundary planning', 'Properties considering privacy slats'],
    styles: [
      { name: 'Galvanized Chain Link', description: 'A commonly used corrosion-resistant mesh option for residential or commercial boundaries.' },
      { name: 'Black or Vinyl-Coated Chain Link', description: 'A coated option with a more finished appearance.' },
      { name: 'Privacy Slats', description: 'Slats can reduce visibility while retaining the chain link framework.' },
      { name: 'Pet-Friendly Chain Link', description: 'Choose height, mesh, bottom conditions, and gates around the animal and yard.' },
      { name: 'Commercial and Security Chain Link', description: 'A perimeter option for businesses, construction sites, and larger properties.' },
      { name: 'Custom Gates', description: 'Walk, driveway, or larger access gates planned around traffic.' },
    ],
    benefits: [
      { title: 'Visibility', body: 'Open mesh can preserve sightlines across a yard or commercial perimeter.' },
      { title: 'Configurable system', body: 'Gauge, mesh, coating, posts, and hardware can be selected for the use.' },
      { title: 'Privacy option', body: 'Slats can reduce visibility where a fully open fence is not preferred.' },
      { title: 'Installation details matter', body: 'Post support, framework, tension, connections, and gates affect performance.' },
    ],
    faqs: [
      { q: 'Which options does AYMS list?', a: 'The public page lists galvanized, black or vinyl-coated, privacy-slat, pet-friendly, commercial-security, and custom-gate options.' },
      { q: 'Can chain link provide privacy?', a: 'AYMS lists privacy slats to reduce visibility. Coverage depends on the selected slat and mesh system.' },
      { q: 'What should be selected for a pet fence?', a: 'Consider the animal, height, mesh openings, ground gaps, gate latches, and behavior near the boundary.' },
      { q: 'What creates a finished installation?', a: 'Consistent alignment, appropriate tension, secure connections, suitable posts, and correctly operating gates all matter.' },
    ],
    process: [
      { step: '01', title: 'Define what is enclosed', body: 'Share the residential, pet, commercial, construction, or access purpose.' },
      { step: '02', title: 'Select the configuration', body: 'Review height, mesh, gauge, coating, posts, privacy, and gates.' },
      { step: '03', title: 'Install the system', body: 'Complete the agreed posts, framework, mesh, tension, connections, and gates.' },
      { step: '04', title: 'Review the perimeter', body: 'Walk the line, test gates, and compare visible details with the scope.' },
    ],
    costFactors: ['Fence line and height', 'Mesh gauge and opening', 'Galvanized or coated system', 'Posts, framework, and site conditions', 'Privacy slats', 'Walk, driveway, or larger access gates'],
    sourceUrl: 'https://aymsfence.com/chainlink-fence/',
    sourceNote: 'Options and installation considerations are taken from the public chain link page.',
  },
  {
    slug: 'barbed-wire-fence',
    name: 'Barbed Wire Fence',
    shortName: 'Barbed Wire',
    hero: '/hero-barbed.jpg',
    shortTagline: 'An added perimeter-security layer for suitable properties',
    headline: 'Barbed wire considered only where the property and rules allow it.',
    subhead: 'AYMS publicly lists barbed wire for suitable commercial and industrial perimeter-security applications.',
    intro: 'Barbed wire is a specialized security material rather than a general residential choice. AYMS publishes it for suitable commercial and industrial applications and conditions use on local requirements. Property type, boundary, existing fence, access, exposure, and current rules should be checked before a design is proposed.',
    bestFor: ['Suitable commercial perimeter planning', 'Suitable industrial boundary planning', 'An added security layer where current rules allow it', 'Properties receiving a site-specific risk and access review'],
    styles: [
      { name: 'Standalone Barbed Wire Boundary', description: 'A specialized perimeter whose suitability, structure, and placement require review.' },
      { name: 'Perimeter Security Addition', description: 'Barbed wire considered with an existing or proposed security fence where allowed.' },
      { name: 'Commercial Access Perimeter', description: 'A boundary planned with gates, authorized access, visibility, and adjacent uses.' },
    ],
    benefits: [
      { title: 'Visible deterrent', body: 'The material signals a restricted perimeter when appropriate and allowed.' },
      { title: 'Part of a system', body: 'Fence structure, gates, sightlines, adjacent property, and procedures matter alongside the wire.' },
      { title: 'Site-specific selection', body: 'A review avoids treating a specialized security material as a default.' },
      { title: 'Rule-aware planning', body: 'Current local and property requirements should be checked before final scope.' },
    ],
    faqs: [
      { q: 'Does AYMS offer barbed wire?', a: 'Yes. Barbed Fences appears in public navigation and barbed wire is described on the commercial page.' },
      { q: 'Is it suitable for every property?', a: 'No. AYMS limits its public description to suitable applications where local requirements allow it.' },
      { q: 'What belongs in the site review?', a: 'Discuss the boundary, adjacent uses, existing fence, gates, visibility, security objective, and responsible authority.' },
      { q: 'Can it be compared with chain link or metal?', a: 'Yes. Compare the full perimeter system: structure, visibility, access, care, and suitability.' },
    ],
    process: [
      { step: '01', title: 'Screen the property', body: 'Identify property type, boundary, adjacent uses, and security goal.' },
      { step: '02', title: 'Verify suitability', body: 'Confirm current requirements and whether the material is appropriate.' },
      { step: '03', title: 'Document the perimeter', body: 'Specify the fence system, access points, gates, exclusions, and care.' },
      { step: '04', title: 'Install and review', body: 'Complete only the agreed scope and review the boundary and access points.' },
    ],
    costFactors: ['Total perimeter and access', 'Existing or proposed supporting fence', 'Gate requirements', 'Terrain and boundary conditions', 'Current property-specific requirements', 'Existing-system removal or repair'],
    sourceUrl: 'https://aymsfence.com/barbed-fences/',
    sourceNote: 'Barbed wire is public; the commercial page limits it to suitable applications where local requirements allow.',
  },
];

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  icon: string;
  heroImage: string;
  cardImage: string;
  headline: string;
  subhead: string;
  body: string;
  bullets: string[];
  relatedFenceTypes?: string[];
  costFactors: string[];
  sourceUrls: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'fence-installation', name: 'Fence Installation', shortName: 'Installation', category: 'Core Services', icon: 'hammer', heroImage: '/images/services/installation.jpg', cardImage: '/images/services/installation.jpg',
    headline: 'Fence installation for homes and businesses across Greater Houston.',
    subhead: 'Plan the material, fence line, access points, and site details before the scope is finalized.',
    body: 'AYMS publicly describes a four-step process: request an estimate, review the property on site, complete the professional installation, and review the finished fence. The written scope should identify material, layout, gates, existing-fence work, access, and exclusions.',
    bullets: ['Residential and commercial applications', 'Six publicly listed fence materials', 'On-site consultation before final scope', 'Walk and driveway gate planning', 'Final review of completed work'],
    relatedFenceTypes: ['wood-fence', 'aluminum-fence', 'metal-fence', 'wrought-iron-fence', 'chain-link-fence', 'barbed-wire-fence'],
    costFactors: ['Selected material and system', 'Fence line and height', 'Gates', 'Existing-fence condition', 'Grade and access', 'Property-specific requirements'],
    sourceUrls: ['https://aymsfence.com/', 'https://aymsfence.com/contact-us/'],
  },
  {
    slug: 'fence-repair', name: 'Fence Repair', shortName: 'Repair', category: 'Core Services', icon: 'wrench', heroImage: '/images/services/repair.jpg', cardImage: '/images/services/repair.jpg',
    headline: 'Fence repair evaluated around the material and cause of damage.',
    subhead: 'AYMS publicly discusses repair support, including storm-damage situations, without promising every fence can be repaired.',
    body: 'A repair assessment should separate isolated damage from a broader structural or material problem. Useful details include material, affected sections, movement, gate operation, visible corrosion or decay, and recent weather. AYMS can then discuss repair or replacement.',
    bullets: ['Existing-condition review', 'Storm-damage assessment', 'Post, panel, mesh, connection, or gate concerns', 'Repair-versus-replacement discussion', 'Written scope before work'],
    relatedFenceTypes: ['wood-fence', 'metal-fence', 'wrought-iron-fence', 'chain-link-fence', 'barbed-wire-fence'],
    costFactors: ['Material and damage type', 'Affected sections', 'Support condition', 'Gate or hardware work', 'Access and removal', 'Matching-material availability'],
    sourceUrls: ['https://aymsfence.com/', 'https://aymsfence.com/contact-us/'],
  },
  {
    slug: 'fence-replacement', name: 'Fence Replacement', shortName: 'Replacement', category: 'Core Services', icon: 'refresh', heroImage: '/images/services/replacement.jpg', cardImage: '/images/services/replacement.jpg',
    headline: 'Fence replacement planned from the existing line forward.',
    subhead: 'AYMS publicly names aging fences and storm damage as reasons to consider replacement.',
    body: 'Replacement planning starts with what is already on the property. The estimate should record existing material and condition, removal, line or gate changes, proposed material, and access constraints. Reuse or layout changes should not be assumed without review.',
    bullets: ['Existing condition documented', 'Removal needs stated in writing', 'New material and layout selected', 'Gate changes planned with the line', 'Repair and replacement compared where practical'],
    relatedFenceTypes: ['wood-fence', 'aluminum-fence', 'metal-fence', 'wrought-iron-fence', 'chain-link-fence'],
    costFactors: ['Existing fence length and condition', 'Removal scope', 'New material and height', 'Line or grade changes', 'Gate changes', 'Site access'],
    sourceUrls: ['https://aymsfence.com/'],
  },
  {
    slug: 'gate-installation', name: 'Gate Installation', shortName: 'Gates', category: 'Core Services', icon: 'gate', heroImage: '/hero-wrought.jpg', cardImage: '/hero-wrought.jpg',
    headline: 'Walk, driveway, and access gates planned with the fence system.',
    subhead: 'AYMS publicly lists pedestrian, driveway, custom, and larger access gates across its material pages.',
    body: 'A gate changes how people, pets, vehicles, or equipment move through the property. The estimate should identify opening, material, movement, latch and hardware needs, grade, traffic, and supporting fence. Only gate capabilities confirmed for the specific project should appear in its written scope.',
    bullets: ['Pedestrian walk gates', 'Driveway gates', 'Larger commercial access gates', 'Material coordinated with the fence', 'Operation and hardware reviewed'],
    relatedFenceTypes: ['wood-fence', 'aluminum-fence', 'metal-fence', 'wrought-iron-fence', 'chain-link-fence'],
    costFactors: ['Opening width and traffic', 'Gate material and style', 'Supporting fence', 'Grade and clearance', 'Latch, hinge, and hardware', 'New or replacement opening'],
    sourceUrls: ['https://aymsfence.com/wrought-iron-fence/', 'https://aymsfence.com/chainlink-fence/', 'https://aymsfence.com/'],
  },
  {
    slug: 'residential-fencing', name: 'Residential Fencing', shortName: 'Residential', category: 'Customer Type', icon: 'home', heroImage: '/hero-home.jpg', cardImage: '/hero-home.jpg',
    headline: 'Residential fencing selected for privacy, safety, access, and appearance.',
    subhead: 'AYMS publishes wood, vinyl, ornamental iron and aluminum, chain link, metal, pool-safety, and wrought iron residential options.',
    body: 'The public residential page frames the decision around yard use: privacy, a boundary for children or pets, curb appearance, association review, weather exposure, and gate access. Vinyl appears there but is not a primary material route in this model until AYMS confirms it as a current standalone offering.',
    bullets: ['Backyard privacy planning', 'Pet and family boundary planning', 'Front-yard and ornamental options', 'Pool-area fencing discussed with current requirements', 'Owner-supplied association documents reviewed'],
    relatedFenceTypes: ['wood-fence', 'aluminum-fence', 'metal-fence', 'wrought-iron-fence', 'chain-link-fence'],
    costFactors: ['Material and style', 'Fence line and height', 'Privacy and sightlines', 'Gates', 'Existing-fence work', 'Grade, access, and property requirements'],
    sourceUrls: ['https://aymsfence.com/residential-fencing/'],
  },
  {
    slug: 'commercial-fencing', name: 'Commercial Fencing', shortName: 'Commercial', category: 'Customer Type', icon: 'building', heroImage: '/hero-chainlink.jpg', cardImage: '/hero-chainlink.jpg',
    headline: 'Commercial fencing organized around perimeter, access, visibility, and appearance.',
    subhead: 'AYMS publicly names warehouses, industrial facilities, equipment yards, offices, construction sites, and other commercial properties.',
    body: 'Commercial properties may protect equipment or inventory, control access, define a boundary, screen work areas, or present a clean entrance. AYMS lists chain link, metal, wrought iron, aluminum, wood, and barbed wire for suitable applications. Site use should determine the proposed system.',
    bullets: ['Warehouse and equipment-yard perimeters', 'Office and development entrances', 'Construction-site boundaries', 'Vehicle and pedestrian access', 'Privacy, visibility, and security trade-offs'],
    relatedFenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence', 'aluminum-fence', 'wood-fence', 'barbed-wire-fence'],
    costFactors: ['Perimeter and material', 'Visibility, privacy, and security goal', 'Vehicle and pedestrian gates', 'Traffic and access', 'Grade and site access', 'Existing-perimeter work'],
    sourceUrls: ['https://aymsfence.com/commercial-fencing/'],
  },
  {
    slug: 'privacy-fencing', name: 'Privacy Fencing', shortName: 'Privacy', category: 'Need-Based', icon: 'eye-off', heroImage: '/hero-wood.jpg', cardImage: '/hero-wood.jpg',
    headline: 'Privacy fencing begins with the views the property needs to screen.',
    subhead: 'AYMS publicly describes solid wood privacy fencing and chain link privacy slats.',
    body: 'Privacy is not one product. Ask which views should be blocked, whether airflow or visibility still matters, how grade and gates affect coverage, and what care the owner accepts. AYMS shows wood privacy applications and lists privacy slats for chain link.',
    bullets: ['Solid wood privacy layouts', 'Board-on-board and horizontal options', 'Chain link privacy slats', 'Gate coverage considered', 'Grade and neighboring sightlines reviewed'],
    relatedFenceTypes: ['wood-fence', 'chain-link-fence'],
    costFactors: ['Material and desired coverage', 'Fence line and height', 'Board or slat system', 'Grade and sightlines', 'Gate openings', 'Existing-fence removal'],
    sourceUrls: ['https://aymsfence.com/', 'https://aymsfence.com/wooden-fence/', 'https://aymsfence.com/chainlink-fence/'],
  },
  {
    slug: 'security-fencing', name: 'Security Fencing', shortName: 'Security', category: 'Need-Based', icon: 'shield', heroImage: '/hero-barbed.jpg', cardImage: '/hero-barbed.jpg',
    headline: 'Security fencing planned as a perimeter and access system.',
    subhead: 'AYMS positions chain link, metal, wrought iron, aluminum, and barbed wire for different commercial security and boundary needs.',
    body: 'A security fence should be selected around property, assets, visibility, authorized access, gate traffic, adjacent uses, and current requirements. No fence is a complete security guarantee. AYMS can compare its public materials and define a property-specific scope.',
    bullets: ['Perimeter and asset review', 'Visibility versus screening', 'Vehicle and pedestrian access', 'Material and gate coordination', 'Barbed wire only where suitable'],
    relatedFenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence', 'aluminum-fence', 'barbed-wire-fence'],
    costFactors: ['Perimeter and material', 'Height and visibility', 'Gate count and traffic', 'Existing boundary', 'Access and adjacent uses', 'Current property requirements'],
    sourceUrls: ['https://aymsfence.com/', 'https://aymsfence.com/commercial-fencing/', 'https://aymsfence.com/chainlink-fence/', 'https://aymsfence.com/barbed-fences/'],
  },
  {
    slug: 'pool-fencing', name: 'Pool Fencing', shortName: 'Pool', category: 'Need-Based', icon: 'pool', heroImage: '/hero-aluminum.jpg', cardImage: '/hero-aluminum.jpg',
    headline: 'Pool fencing planned around current rules for the specific property.',
    subhead: 'AYMS publicly lists ornamental iron, aluminum, and wrought iron for pool-boundary applications.',
    body: 'Pool barriers require careful review of current rules for the property. Material, height, openings, clearances, gates, latches, access, and adjacent structures should be checked before a scope is represented as suitable. This page does not promise compliance without that review.',
    bullets: ['Ornamental iron and aluminum options', 'Wrought iron pool-boundary option', 'Gate and latch planning', 'Openings and grade reviewed', 'Current requirements checked'],
    relatedFenceTypes: ['aluminum-fence', 'wrought-iron-fence'],
    costFactors: ['Pool-boundary layout', 'Material and panel system', 'Gate and latch needs', 'Grade, openings, and structures', 'Site access', 'Current property requirements'],
    sourceUrls: ['https://aymsfence.com/residential-fencing/', 'https://aymsfence.com/wrought-iron-fence/'],
  },
];

export type PlanningPoint = { label: string; detail: string };

export type ServiceArea = {
  slug: string;
  name: string;
  blurb: string;
  planningPoints: PlanningPoint[];
  sourceUrl: string;
};

export const SERVICE_AREAS: ServiceArea[] = [
  { slug: 'houston-tx', name: 'Houston', blurb: 'For a Houston property, begin by confirming the exact jurisdiction, property line, drainage path, utilities, access, and any deed restrictions tied to the address.', planningPoints: [{ label: 'Jurisdiction', detail: 'Use the address to identify the authority and current requirements.' }, { label: 'Water and grade', detail: 'Note low areas, drainage routes, and elevation changes.' }, { label: 'Access', detail: 'Identify pedestrian, vehicle, equipment, and emergency needs before placing gates.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'katy-tx', name: 'Katy', blurb: 'A Katy mailing address can involve different municipalities, utility providers, and neighborhood associations, so the street address matters more than the city name alone.', planningPoints: [{ label: 'Address check', detail: 'Confirm the municipality or unincorporated area.' }, { label: 'Association review', detail: 'Bring supplied material, color, height, and submittal guidance.' }, { label: 'Shared lines', detail: 'Clarify ownership, neighbor coordination, and removal expectations.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'sugar-land-tx', name: 'Sugar Land', blurb: 'Sugar Land fence planning starts with the individual lot, association documents, easements, gates, and how a new boundary relates to established landscaping.', planningPoints: [{ label: 'Design controls', detail: 'Check documents for material, color, height, and visible-edge rules.' }, { label: 'Easements', detail: 'Review the survey and preserve utility or drainage access.' }, { label: 'Landscaping', detail: 'Identify roots, beds, irrigation, and narrow side-yard access.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'pearland-tx', name: 'Pearland', blurb: 'For Pearland properties, verify governing address requirements, neighborhood review, drainage, and side-yard access before selecting a material or gate layout.', planningPoints: [{ label: 'Property authority', detail: 'Confirm municipality, county, and association contacts.' }, { label: 'Drainage', detail: 'Account for swales and low points.' }, { label: 'Gate use', detail: 'Plan openings around bins, lawn equipment, pets, and yard traffic.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'spring-tx', name: 'Spring', blurb: 'A Spring address may sit within different local and association boundaries; confirm parcel context, tree conflicts, shared fencing, and gate access for the property.', planningPoints: [{ label: 'Parcel context', detail: 'Use the address and survey rather than one assumed rule set.' }, { label: 'Trees and roots', detail: 'Mark established trees and visible root zones.' }, { label: 'Existing fence', detail: 'Record shared, damaged, and proposed removal sections.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'conroe-tx', name: 'Conroe', blurb: 'Conroe planning can involve wooded edges, longer boundaries, varied grade, or larger access points, but actual lot conditions should drive the proposed system.', planningPoints: [{ label: 'Line walk', detail: 'Review the boundary for grade, vegetation, and access.' }, { label: 'Long runs', detail: 'Separate straight runs from corners, transitions, and gates.' }, { label: 'Use case', detail: 'State whether privacy, pets, appearance, visibility, or security leads.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'richmond-tx', name: 'Richmond', blurb: 'Richmond projects should be planned against the exact address, survey, development rules, shared boundaries, drainage, and the way residents or vehicles enter.', planningPoints: [{ label: 'Survey and line', detail: 'Use available documents to discuss alignment.' }, { label: 'Development rules', detail: 'Check supplied association standards.' }, { label: 'Access pattern', detail: 'Place gates around actual property use.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'rosenberg-tx', name: 'Rosenberg', blurb: 'Rosenberg properties vary in lot scale and surrounding use, so distinguish the yard or perimeter, access points, and current boundary condition.', planningPoints: [{ label: 'Lot scale', detail: 'Break the line into runs, corners, transitions, and gates.' }, { label: 'Adjacent use', detail: 'Consider streets, neighbors, open land, pets, equipment, and visibility.' }, { label: 'Existing condition', detail: 'Photograph damage, movement, gaps, and material changes.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'tomball-tx', name: 'Tomball', blurb: 'For Tomball, use the address to separate city and surrounding-area requirements, then review trees, drainage, road exposure, and vehicle access.', planningPoints: [{ label: 'Address-specific rules', detail: 'Confirm the governing authority and association.' }, { label: 'Road-facing edge', detail: 'Discuss visibility, setback questions, gates, and sightlines.' }, { label: 'Vegetation', detail: 'Mark trees and dense planting affecting access or alignment.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'pasadena-tx', name: 'Pasadena', blurb: 'Pasadena estimates should distinguish residential privacy from commercial perimeter and access needs while accounting for exposure, drainage, and adjacent use.', planningPoints: [{ label: 'Property use', detail: 'Start with residential, commercial, or mixed operating needs.' }, { label: 'Exposure', detail: 'Discuss moisture, sun, traffic, and other material conditions.' }, { label: 'Commercial access', detail: 'Document deliveries, vehicle clearance, pedestrians, and gate frequency.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'humble-tx', name: 'Humble', blurb: 'Humble fence planning benefits from an on-site look at wooded edges, drainage, soft ground, shared lines, and how gates connect the house, drive, and yard.', planningPoints: [{ label: 'Ground conditions', detail: 'Note water, erosion, low areas, and grade changes.' }, { label: 'Wooded edge', detail: 'Identify roots, trunks, branches, and limited access.' }, { label: 'House-to-yard access', detail: 'Plan gates around daily routes, pets, bins, and equipment.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'the-woodlands-tx', name: 'The Woodlands', blurb: 'The Woodlands planning should begin with applicable village or association standards and then account for trees, screened views, shared boundaries, and gates.', planningPoints: [{ label: 'Association documents', detail: 'Bring current review instructions and material or finish guidance.' }, { label: 'Trees and screening', detail: 'Plan around established vegetation.' }, { label: 'Visible edges', detail: 'Review street, pathway, neighbor, and open-space views.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'missouri-city-tx', name: 'Missouri City', blurb: 'Missouri City fence planning should account for the neighborhood, deed restrictions, drainage, shared lines, pets, pools, and everyday gate access.', planningPoints: [{ label: 'Neighborhood rules', detail: 'Confirm current documents before choosing a visible style or height.' }, { label: 'Family use', detail: 'Identify pet, child, pool, privacy, and access needs.' }, { label: 'Shared boundary', detail: 'Clarify removal, neighbor communication, and the existing line.' }], sourceUrl: 'https://aymsfence.com/' },
  { slug: 'cypress-tx', name: 'Cypress', blurb: 'A Cypress project should be scoped from the exact address because association standards, drainage, lot configuration, and access can vary between nearby communities.', planningPoints: [{ label: 'Community standard', detail: 'Review supplied requirements for material, finish, cap, and visible sections.' }, { label: 'Grade and water', detail: 'Note swales and changing elevations.' }, { label: 'Construction access', detail: 'Identify side yards, drives, landscaping, and gate openings.' }], sourceUrl: 'https://aymsfence.com/' },
];

export type Project = {
  slug: string;
  number: string;
  title: string;
  city: string;
  citySlug: string | null;
  type: string;
  typeSlug: string | null;
  hero: string;
  galleryImages?: string[];
  problem: string;
  solution: string;
  specs: string[];
  sourceUrl: string;
  sourceStatus: 'public-caption' | 'public-gallery-image';
};

export const PROJECTS: Project[] = [
  {
    slug: 'wrought-iron-public-gallery-record',
    number: 'R01',
    title: 'Wrought Iron Fence Gallery Reference',
    city: 'Location not published',
    citySlug: null,
    type: 'Wrought Iron Fence',
    typeSlug: 'wrought-iron-fence',
    hero: '/images/ayms/gallery-wrought-iron.jpg',
    problem: 'The AYMS public gallery publishes this exact image with the label “Wrought Iron Fence.” It does not publish a location, customer, dimensions, design specification, date, photographer, ownership record, or case-study narrative.',
    solution: 'Use the image as a visual reference only. For a property-specific scope, confirm picket profile, spacing, finish, line, grade, gates, and the intended balance of appearance and security.',
    specs: ['Exact image published in the AYMS gallery', 'Gallery label: Wrought Iron Fence', 'Location, customer, dimensions, and date not published', 'Image ownership and project identity not independently verified'],
    sourceUrl: 'https://aymsfence.com/gallery/',
    sourceStatus: 'public-gallery-image',
  },
  {
    slug: 'barbed-wire-public-gallery-record',
    number: 'R02',
    title: 'Barbed Wire Fence Gallery Reference',
    city: 'Location not published',
    citySlug: null,
    type: 'Barbed Wire Fence',
    typeSlug: 'barbed-wire-fence',
    hero: '/images/ayms/gallery-barbed-wire-04.jpg',
    galleryImages: ['/images/ayms/gallery-barbed-wire-02.jpg', '/images/ayms/gallery-barbed-wire-03.jpg'],
    problem: 'The AYMS public gallery publishes this exact image within a set labeled “Barbed Fences.” It does not identify a location, property, customer, dimensions, date, photographer, ownership record, or governing requirements.',
    solution: 'Treat the set as a visual reference, not a Houston case study. Before considering a similar perimeter, verify property suitability, adjacent uses, access, supporting structure, and current requirements.',
    specs: ['Exact images published in the AYMS gallery', 'Gallery label: Barbed Fences', 'Property, location, dimensions, and date not published', 'Image ownership and project identity not independently verified'],
    sourceUrl: 'https://aymsfence.com/gallery/',
    sourceStatus: 'public-gallery-image',
  },
];

export type BlogSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  readTime: string;
  image: string;
  relatedFenceTypes?: string[];
  relatedServices?: string[];
  sections: BlogSection[];
  surfacedOn: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'benefits-of-metal-fence-for-home-security', title: 'Benefits of Metal Fence for Home Security: Everything You Need to Know', date: 'February 11, 2026', category: 'Fence Materials', categorySlug: 'fence-materials', excerpt: 'Compare open metal boundaries by visibility, access, finish, gate design, and the security job the fence needs to perform.', readTime: 'Planning guide', image: '/hero-wrought.jpg', relatedFenceTypes: ['metal-fence', 'wrought-iron-fence', 'aluminum-fence'], relatedServices: ['security-fencing', 'residential-fencing'], surfacedOn: 'https://aymsfence.com/wrought-iron-fence/',
    sections: [
      { heading: 'Start with the security job', paragraphs: ['A fence is not a security guarantee. Name the practical job: define a boundary, keep an open view, manage a gate, create street separation, or make casual entry less convenient.', 'That answer changes the useful material, spacing, gate hardware, and sightlines.'], bullets: ['Views that should stay open', 'People or pets using each gate', 'Street, drive, and side-yard access', 'Lighting, landscaping, and other security layers'] },
      { heading: 'Compare the actual metal system', paragraphs: ['Metal, aluminum, and wrought iron are not interchangeable labels. Compare the proposed panel or fabricated system, openings, finish, connections, posts, gate hardware, and care.', 'Ask the estimator to put the product and finish in writing so proposals can be compared on the same basis.'], bullets: ['Panel or fabricated construction', 'Picket profile and openings', 'Protective finish and care', 'Gate support and operation'] },
      { heading: 'Walk the property before choosing', paragraphs: ['Grade, drainage, trees, adjacent uses, and gate clearance can change a design that looked simple in a photo.', 'Bring current association, pool, or other property documents and verify requirements with the responsible authority.'] },
    ],
  },
  {
    slug: 'metal-fence-installation-for-residential-homes', title: 'Metal Fence Installation for Residential Homes Complete Guide', date: 'January 18, 2026', category: 'Fence Materials', categorySlug: 'fence-materials', excerpt: 'Plan a residential metal fence by separating boundary purpose, visibility, product, finish, grade, and gate use.', readTime: 'Installation guide', image: '/hero-aluminum.jpg', relatedFenceTypes: ['metal-fence', 'aluminum-fence', 'wrought-iron-fence'], relatedServices: ['fence-installation', 'residential-fencing'], surfacedOn: 'https://aymsfence.com/wrought-iron-fence/',
    sections: [
      { heading: 'Define each boundary run', paragraphs: ['Front yards, side passages, pool areas, and back boundaries can have different visibility and access needs. Map each run instead of assuming one system should surround the property.', 'Mark walk gates, driveway openings, service access, pets, slopes, low areas, trees, and existing-fence removal.'], bullets: ['Front and street-facing runs', 'Side-yard clearances', 'Back boundary and neighboring views', 'Walk, service, and driveway openings'] },
      { heading: 'Name the product in the proposal', paragraphs: ['The phrase metal fence is too broad for comparison. The scope should identify the system, profile, spacing, finish, posts, connections, gates, hardware, and custom work.', 'If two proposals describe different products, comparing only totals hides important differences.'], bullets: ['Material or alloy', 'Panel or fabricated profile', 'Finish and color', 'Gate and hardware specification'] },
      { heading: 'Review the finished system', paragraphs: ['A final walk-through should cover alignment, gates, latches, clearances, finish condition, cleanup, and care information.', 'Record agreed follow-up in writing.'] },
    ],
  },
  {
    slug: 'strong-and-stylish-iron-fence-for-every-property', title: 'Strong and Stylish Iron Fence for Every Property', date: 'August 14, 2025', category: 'Fence Materials', categorySlug: 'fence-materials', excerpt: 'Match wrought iron openness, decorative detail, finish, and gates to the architecture and boundary purpose.', readTime: 'Design guide', image: '/hero-wrought.jpg', relatedFenceTypes: ['wrought-iron-fence'], relatedServices: ['residential-fencing', 'commercial-fencing'], surfacedOn: 'https://aymsfence.com/wrought-iron-fence/',
    sections: [
      { heading: 'Style begins with proportion', paragraphs: ['An ornamental fence should relate to the property. Picket spacing, top profile, posts, finials, curves, and gate proportions all contribute.', 'Choose decorative detail after boundary and sightline needs are clear.'], bullets: ['Picket rhythm', 'Post and panel proportion', 'Finials, curves, or scrollwork', 'Gate scale relative to the opening'] },
      { heading: 'Strength is more than appearance', paragraphs: ['AYMS highlights weld quality, protective finishing, secure posts, alignment, and gate operation on its public wrought iron page.', 'A photo can communicate style but cannot confirm the structure or finish proposed for another property.'], bullets: ['Connections and weld finish', 'Post support and alignment', 'Protective coating', 'Hinges, latch, and clearances'] },
      { heading: 'Plan for inspection and care', paragraphs: ['Ask how the selected finish should be cleaned and what to do if wear exposes metal. Gate hardware also benefits from visual checks.', 'Care advice should follow the actual product and finish rather than a universal timetable.'] },
    ],
  },
  {
    slug: 'durable-commercial-fences-for-businesses', title: 'Durable Commercial Fences for Businesses', date: 'November 19, 2025', category: 'Commercial Fencing', categorySlug: 'commercial-fencing', excerpt: 'Commercial durability starts with site use, traffic, access, visibility, material, and care—not a universal specification.', readTime: 'Commercial guide', image: '/hero-chainlink.jpg', relatedFenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence'], relatedServices: ['commercial-fencing', 'fence-installation'], surfacedOn: 'https://aymsfence.com/commercial-fencing/',
    sections: [
      { heading: 'Document how the property operates', paragraphs: ['A warehouse, office entrance, construction site, and equipment yard place different demands on a fence. Note deliveries, vehicles, pedestrians, public edges, assets, and areas needing privacy or visibility.', 'The operating picture is more useful than beginning with a preferred material.'], bullets: ['Vehicle and pedestrian traffic', 'Public-facing versus service edges', 'Assets and restricted areas', 'How gates are used'] },
      { heading: 'Match material to each edge', paragraphs: ['Chain link can preserve visibility. Wrought iron or aluminum can create a polished entrance. Wood can screen selected work areas. Metal and barbed wire require clearer site-specific definition.', 'Different property edges may justify different systems joined by coordinated access.'], bullets: ['Visibility', 'Screening', 'Entrance appearance', 'Gate traffic', 'Maintenance access'] },
      { heading: 'Put disruption and handoff in scope', paragraphs: ['Discuss staging, deliveries, temporary access, existing-fence removal, debris, and sequence around operations.', 'At handoff, review gates, latches, alignment, cleanup, and documented care.'] },
    ],
  },
  {
    slug: 'enhance-property-security-with-commercial-fences', title: 'Enhance Your Property Security with Commercial Fences', date: 'November 13, 2025', category: 'Commercial Fencing', categorySlug: 'commercial-fencing', excerpt: 'Treat a commercial fence as one layer in a plan covering boundaries, sightlines, gates, adjacent uses, and procedures.', readTime: 'Security guide', image: '/hero-barbed.jpg', relatedFenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence', 'barbed-wire-fence'], relatedServices: ['security-fencing', 'commercial-fencing'], surfacedOn: 'https://aymsfence.com/commercial-fencing/',
    sections: [
      { heading: 'Separate deterrence from guarantee', paragraphs: ['A fence can define a restricted edge, make casual access less convenient, direct people to an entrance, and support observation. It cannot promise a property will never be entered.', 'Planning combines the boundary with visibility, locks, procedures, and other measures chosen by the owner.'], bullets: ['Clear boundary', 'Controlled entrances', 'Useful sightlines', 'Documented closing and locking procedures'] },
      { heading: 'Review every opening', paragraphs: ['Gates move, receive repeated use, and accommodate people or vehicles. Record who uses each opening and how often.', 'Clearance, grade, hardware, locking, emergency needs, and traffic should be resolved before placement.'], bullets: ['Pedestrian gates', 'Delivery and fleet access', 'After-hours access', 'Service and emergency routes'] },
      { heading: 'Use specialized materials carefully', paragraphs: ['Barbed wire is not a default recommendation. AYMS describes it only for suitable applications where local requirements allow.', 'Verify the property, adjacent uses, responsible authority, and current requirements before representing it as appropriate.'] },
    ],
  },
  {
    slug: 'commercial-fence-solutions-for-business-security', title: 'Commercial Fence Solutions for Business Security', date: 'July 20, 2025', category: 'Commercial Fencing', categorySlug: 'commercial-fencing', excerpt: 'A framework for comparing chain link, metal, wrought iron, aluminum, wood, or suitable barbed wire on a commercial property.', readTime: 'Selection guide', image: '/images/services/installation.jpg', relatedFenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence', 'aluminum-fence', 'wood-fence', 'barbed-wire-fence'], relatedServices: ['commercial-fencing', 'security-fencing'], surfacedOn: 'https://aymsfence.com/commercial-fencing/',
    sections: [
      { heading: 'Build a boundary brief', paragraphs: ['Before comparing products, write a brief for each edge: use, visibility, traffic, public exposure, adjacent property, existing condition, and consequences of an open gate.', 'This keeps the decision tied to operations instead of a generic best material.'], bullets: ['What the edge separates', 'Who and what passes through', 'Whether views stay open', 'What maintenance access is needed'] },
      { heading: 'Shortlist by function', paragraphs: ['AYMS lists chain link, metal, wrought iron, aluminum, wood, and barbed wire for suitable commercial applications.', 'Use chain link for open visibility, ornamental systems where entrance appearance matters, wood for screening, and specialized materials only after suitability review.'], bullets: ['Chain link: visible perimeter', 'Wrought iron or aluminum: open ornamental edge', 'Wood: visual screening', 'Metal: define the actual system', 'Barbed wire: specialized and requirement-dependent'] },
      { heading: 'Compare written scopes', paragraphs: ['A useful proposal identifies the system, layout, gates, hardware, removal work, access, exclusions, and finish.', 'Price, schedule, availability, and property requirements belong in the current written proposal; this guide supplies no fixed figures or promises.'] },
    ],
  },
];

export type Review = { name: string; city: string; rating: number; text: string; sourceUrl?: string };

export const REVIEWS: Review[] = [];

export type ResourceCategory = { slug: string; name: string; publicLabel: string; description: string; sourceUrl: string };

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  { slug: 'fence-cost', name: 'Fence Cost', publicLabel: 'Fence Cost', description: 'The measurements, materials, gates, removal work, access, and property conditions that belong in a comparable written estimate.', sourceUrl: 'https://aymsfence.com/' },
  { slug: 'fence-planning', name: 'Fence Planning', publicLabel: 'Fence Planning', description: 'A practical route from boundary purpose and property documents to a clear site walk and written project scope.', sourceUrl: 'https://aymsfence.com/' },
  { slug: 'fence-materials', name: 'Fence Materials', publicLabel: 'Fence Materials', description: 'Source-grounded guidance for comparing wood, aluminum, wrought iron, metal, chain link, and barbed wire applications.', sourceUrl: 'https://aymsfence.com/wrought-iron-fence/' },
  { slug: 'fence-maintenance', name: 'Fence Maintenance', publicLabel: 'Fence Maintenance', description: 'Inspection questions for wood, coatings, mesh tension, hardware, gates, vegetation, drainage, impact, and storm damage.', sourceUrl: 'https://aymsfence.com/' },
  { slug: 'houston-fence-guides', name: 'Houston Fence Guides', publicLabel: 'Houston Fence Guides', description: 'Local planning prompts for heat, rain, drainage, changing soils, storm exposure, property documents, and municipal requirements.', sourceUrl: 'https://aymsfence.com/' },
  { slug: 'commercial-fencing', name: 'Commercial Fencing', publicLabel: 'Commercial Fence', description: 'Public AYMS topics about commercial perimeters, property security, material selection, and access.', sourceUrl: 'https://aymsfence.com/commercial-fencing/' },
];

export type ComparisonCriterion = { label: string; guidance: string };

export type ComparePage = {
  slug: string;
  title: string;
  fenceTypes: string[];
  summary: string;
  recommendation: string;
  criteria: ComparisonCriterion[];
};

export const COMPARE_PAGES: ComparePage[] = [
  { slug: 'wood-vs-chain-link', title: 'Wood vs. Chain Link Fence', fenceTypes: ['wood-fence', 'chain-link-fence'], summary: 'Wood is the stronger starting point for a solid privacy screen; chain link is the stronger starting point when an open practical boundary is acceptable. Privacy slats change the chain link trade-off.', recommendation: 'Choose from required visibility and privacy first, then compare the exact wood layout or chain link mesh, coating, posts, gates, care, and written scope.', criteria: [{ label: 'Privacy', guidance: 'Solid wood can block views; standard chain link remains open unless a compatible privacy treatment is selected.' }, { label: 'Visibility', guidance: 'Chain link preserves sightlines; wood privacy layouts reduce them.' }, { label: 'Upkeep', guidance: 'Compare wood finish and board condition with chain link coating, hardware, tension, and damage.' }, { label: 'Pets and gates', guidance: 'Match height, openings, bottom gaps, latch, and gate use to the animal and yard.' }] },
  { slug: 'wood-vs-aluminum', title: 'Wood vs. Aluminum Fence', fenceTypes: ['wood-fence', 'aluminum-fence'], summary: 'Wood generally suits a solid privacy goal, while aluminum suits an open ornamental boundary where landscaping or a view stays visible.', recommendation: 'Use the view requirement first. Then compare finish, gates, grade, property documents, care expectations, and specific products.', criteria: [{ label: 'Coverage', guidance: 'Wood offers solid-board options; published aluminum applications are primarily open-picket systems.' }, { label: 'Appearance', guidance: 'Wood varies by board direction and finish; aluminum by picket profile, detail, and finish.' }, { label: 'Property fit', guidance: 'Review street visibility, landscaping, pool requirements, association documents, and grade.' }, { label: 'Scope clarity', guidance: 'Name the product, gates, hardware, finish, removal work, and exclusions.' }] },
  { slug: 'aluminum-vs-wrought-iron', title: 'Aluminum vs. Wrought Iron Fence', fenceTypes: ['aluminum-fence', 'wrought-iron-fence'], summary: 'Both create open ornamental boundaries. Compare the exact systems, including material, profile, fabrication, finish, connections, gates, and care.', recommendation: 'Do not decide from the category name alone. Identify product and finish, then weigh appearance, gate needs, exposure, and care.', criteria: [{ label: 'Construction', guidance: 'Compare panel or fabricated system, connection method, posts, and hardware.' }, { label: 'Decorative range', guidance: 'Wrought iron can support custom detail; aluminum also offers ornamental profiles but should be assessed by product.' }, { label: 'Finish', guidance: 'Ask what finish is supplied, how damage is addressed, and what care applies.' }, { label: 'Gates', guidance: 'Width, weight, support, grade, clearance, and use can matter more than uninterrupted runs.' }] },
  { slug: 'best-fence-for-privacy', title: 'Best Fence for Privacy', fenceTypes: ['wood-fence', 'chain-link-fence'], summary: 'AYMS shows solid wood privacy applications and chain link privacy slats. The fit depends on how fully views should be blocked and what appearance and care the owner accepts.', recommendation: 'Map the views, grade, and gates. Use solid wood for the most direct screen or evaluate compatible chain link slats when that framework suits the property.', criteria: [{ label: 'View blocking', guidance: 'Identify the viewing angle and areas that need screening.' }, { label: 'Grade', guidance: 'Changing ground height can create gaps or expose views.' }, { label: 'Gates', guidance: 'Openings, clearances, and board or slat treatment affect coverage.' }, { label: 'Maintenance', guidance: 'Compare wood care with mesh, slat, coating, and hardware care.' }] },
  { slug: 'best-fence-for-dogs', title: 'Best Fence for Dogs', fenceTypes: ['wood-fence', 'chain-link-fence', 'wrought-iron-fence'], summary: 'Dog size, jumping, climbing, digging, reactivity, and gate behavior matter more than a universal best material. AYMS lists pet-friendly chain link and pool-and-pet wrought iron; solid wood can reduce outside views.', recommendation: 'Describe the animal and inspect the boundary, especially bottom gaps and gates. Select height, openings, visibility, latch, and material around that behavior.', criteria: [{ label: 'Openings', guidance: 'Picket spacing, mesh openings, and bottom gaps should fit the dog.' }, { label: 'Visibility', guidance: 'Open fences preserve views; a solid screen may reduce visual triggers for some dogs.' }, { label: 'Ground line', guidance: 'Check slopes, erosion, and dig-prone areas.' }, { label: 'Gate routine', guidance: 'Review latch, household traffic, deliveries, and the risk of a gate being left open.' }] },
  { slug: 'best-fence-for-security', title: 'Best Fence for Security', fenceTypes: ['chain-link-fence', 'metal-fence', 'wrought-iron-fence', 'barbed-wire-fence'], summary: 'Security fencing is a property system, not a single material ranking. Visibility, continuity, gates, adjacent uses, authorized access, and other measures affect the choice.', recommendation: 'Write a boundary and access brief first. Use specialized additions such as barbed wire only after property suitability and current requirements are reviewed.', criteria: [{ label: 'Perimeter purpose', guidance: 'Identify assets, restricted areas, public edges, and the behavior the boundary should discourage or direct.' }, { label: 'Visibility', guidance: 'Open chain link or picket systems support observation; screening serves a different need.' }, { label: 'Access control', guidance: 'Vehicle and pedestrian openings, hardware, locking practices, and emergency needs deserve their own plan.' }, { label: 'Specialized materials', guidance: 'Barbed wire is not appropriate everywhere and requires a suitability and requirements review.' }] },
];

export function getFenceType(slug: string) {
  return FENCE_TYPES.find((fence) => fence.slug === slug);
}

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

export function getCity(slug: string) {
  return SERVICE_AREAS.find((city) => city.slug === slug);
}

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getResourceCategory(slug: string) {
  return RESOURCE_CATEGORIES.find((category) => category.slug === slug);
}
