-- ============================================================
-- TIDY CASA — Seed Data
-- Run AFTER schema.sql to populate sample products & blog posts
-- ============================================================

-- ============================================================
-- PRODUCTS SEED DATA (24 products across 4 categories)
-- ============================================================
INSERT INTO products (slug, name, price, compare_at_price, category, description, images, stock, featured)
VALUES

-- Storage & Bins
(
  'stackable-clear-storage-bin-large',
  'Stackable Clear Storage Bin — Large',
  349.00, 499.00,
  'Storage & Bins',
  'Keep your home clutter-free with these heavy-duty stackable clear bins. Ideal for organizing linen closets, pantries, or under-bed storage. Made from BPA-free transparent plastic so you can see contents at a glance. Snap-lock lid keeps items dust-free. Dimensions: 40cm x 30cm x 20cm.',
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=800'],
  50, TRUE
),
(
  'stackable-clear-storage-bin-medium',
  'Stackable Clear Storage Bin — Medium',
  249.00, 350.00,
  'Storage & Bins',
  'The medium-size version of our best-selling clear storage bin. Perfect for toys, craft supplies, snacks, or bathroom essentials. Stackable design maximizes vertical space. BPA-free, food-safe plastic. Dimensions: 30cm x 20cm x 15cm.',
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
  80, FALSE
),
(
  'bamboo-basket-organizer-set-3',
  'Natural Bamboo Basket Organizer — Set of 3',
  699.00, 899.00,
  'Storage & Bins',
  'Add a touch of natural elegance to any room with this set of 3 hand-woven bamboo baskets. Eco-friendly, lightweight, and sturdy. Perfect for storing fruits, bread, towels, or decorative items. Nesting design for easy storage when not in use. Sizes: Small (20cm), Medium (25cm), Large (30cm).',
  ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
  35, TRUE
),
(
  'foldable-fabric-storage-cube-6pk',
  'Foldable Fabric Storage Cubes — 6-Pack',
  549.00, 750.00,
  'Storage & Bins',
  'Organize your shelves and closets with these versatile fabric storage cubes. Collapse flat when not in use. Features a convenient carry handle and label window. Compatible with most cube shelving units (30cm x 30cm). Colors: Sage Green. Set of 6.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  60, TRUE
),
(
  'under-bed-storage-bag-with-zipper',
  'Under-Bed Storage Bag with Zipper',
  299.00, NULL,
  'Storage & Bins',
  'Maximize the space under your bed with this spacious, slim-profile storage bag. Heavy-duty Oxford fabric with double-zip closure. Clear top window to identify contents easily. Stores seasonal clothing, extra bedding, or shoes. Fits queen and king-size beds.',
  ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'],
  45, FALSE
),
(
  'wall-mounted-floating-shelf-set',
  'Wall-Mounted Floating Shelf Set — 3 Pieces',
  899.00, 1200.00,
  'Storage & Bins',
  'Create more storage and display space with these minimalist floating shelves. Easy to install with included hardware. Supports up to 5kg per shelf. Warm beige finish matches any interior. Set includes 3 shelves: 40cm, 60cm, and 80cm wide.',
  ARRAY['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
  25, FALSE
),

-- Kitchen Organizers
(
  'adjustable-kitchen-drawer-divider',
  'Adjustable Kitchen Drawer Divider — Set of 5',
  399.00, 550.00,
  'Kitchen Organizers',
  'Finally, a junk drawer that actually makes sense. These spring-loaded adjustable dividers fit most standard kitchen drawers (fits drawers 30–50cm wide). Separate utensils, spice packets, tools, and accessories. BPA-free plastic. No tools needed.',
  ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
  70, TRUE
),
(
  'bamboo-kitchen-utensil-organizer',
  'Bamboo Kitchen Utensil Organizer — 5 Compartments',
  499.00, 650.00,
  'Kitchen Organizers',
  'Keep your kitchen counter tidy with this elegant bamboo utensil organizer. 5 compartments of different sizes hold spoons, spatulas, ladles, and more. Non-slip base. Water-resistant surface. Eco-friendly and naturally antibacterial. 25cm x 25cm x 20cm.',
  ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
  40, FALSE
),
(
  'refrigerator-organizer-bins-set-8',
  'Refrigerator Organizer Bins — Set of 8',
  799.00, 1050.00,
  'Kitchen Organizers',
  'Transform your fridge into a Pinterest-worthy space with this complete set of 8 matching clear organizer bins. Includes bins in 3 sizes, an egg tray, a can dispenser, and drawer-style crisper inserts. Stackable, BPA-free, and easy to clean.',
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
  30, TRUE
),
(
  'spice-rack-organizer-2-tier',
  'Countertop Spice Rack Organizer — 2-Tier',
  449.00, 600.00,
  'Kitchen Organizers',
  'Declutter your spice cabinet or counter with this compact 2-tier spice rack. Holds up to 16 standard spice bottles. Bamboo and acrylic construction. Non-slip feet protect countertops. Easy to clean and assemble.',
  ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
  55, FALSE
),
(
  'pot-lid-organizer-stand',
  'Pot Lid & Pan Organizer Stand',
  549.00, NULL,
  'Kitchen Organizers',
  'Tired of lids falling over? This adjustable pot lid and pan organizer holds up to 6 lids and pans vertically, saving precious cabinet space. Adjustable dividers fit all sizes. Rust-proof stainless steel construction.',
  ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
  38, FALSE
),
(
  'pantry-lazy-susan-turntable',
  'Pantry Lazy Susan Turntable — 2-Tier',
  699.00, 900.00,
  'Kitchen Organizers',
  'Access everything in the back of your pantry or cabinet without digging. This smooth 360° rotating 2-tier turntable fits most standard shelves. Holds canned goods, bottles, jars, and condiments. Diameter: 38cm.',
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
  42, TRUE
),

-- Closet & Wardrobe
(
  'slim-velvet-hangers-50pk',
  'Slim Velvet Non-Slip Hangers — 50 Pack',
  599.00, 799.00,
  'Closet & Wardrobe',
  'Replace your bulky plastic hangers and reclaim 50% more closet space. These ultra-slim velvet hangers are just 5mm thick and have a non-slip surface that keeps clothes from falling. Swivel hook for easy use. Holds up to 5kg. Sage green color. Pack of 50.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  100, TRUE
),
(
  'hanging-closet-organizer-6-shelf',
  'Hanging Closet Organizer — 6 Shelves',
  499.00, 650.00,
  'Closet & Wardrobe',
  'Double your closet storage instantly. This hanging shelf organizer hooks onto any standard closet rod. 6 spacious shelves for folded clothes, bags, shoes, or accessories. Foldable fabric with a sturdy steel frame. 45cm x 30cm x 120cm.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  55, FALSE
),
(
  'shoe-organizer-clear-pockets-24',
  'Over-Door Shoe Organizer — 24 Pockets',
  449.00, 599.00,
  'Closet & Wardrobe',
  'Organize up to 24 pairs of shoes without taking up floor space. Hangs over any standard door — no tools or installation needed. Extra-wide pockets also fit slippers, accessories, or cleaning supplies. Durable non-woven fabric.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  65, FALSE
),
(
  'stackable-sweater-organizer-drawer',
  'Stackable Sweater & Clothes Drawer Organizer',
  649.00, 850.00,
  'Closet & Wardrobe',
  'A freestanding, stackable drawer perfect for folded sweaters, jeans, or kids clothes. Made from fabric with a metal frame. Drawer pulls out for easy access. Stackable up to 3 units high. Perfect for wardrobe interiors or bedrooms.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  40, TRUE
),
(
  'travel-packing-cubes-6pc-set',
  'Travel Packing Cubes — 6-Piece Set',
  799.00, 1099.00,
  'Closet & Wardrobe',
  'Pack smarter, not harder. This 6-piece packing cube set includes 2 large, 2 medium, and 2 small cubes to compress and organize your clothing on trips. Double-zip closure, mesh top for ventilation, and water-resistant nylon fabric. Sage green.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  75, FALSE
),
(
  'belt-scarf-tie-organizer-hanger',
  'Belt, Scarf & Tie Organizer Hanger',
  299.00, NULL,
  'Closet & Wardrobe',
  'Keep belts, scarves, ties, and accessories neat and tangle-free. This rotating hanger has 36 hooks on a 360° swivel base. Attaches to your existing closet rod. Chrome finish.',
  ARRAY['https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=800'],
  90, FALSE
),

-- Desk & Cable Management
(
  'cable-management-box-large',
  'Cable Management Box — Large (White)',
  549.00, 750.00,
  'Desk & Cable Management',
  'Hide your power strips, surge protectors, and tangled cables in this sleek cable management box. Ventilated sides for heat dissipation. Two cable access holes on each side. Dimensions: 35cm x 13cm x 13cm. White with sage green accents. Compatible with most PH-standard power strips.',
  ARRAY['https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800'],
  60, TRUE
),
(
  'cable-clips-adhesive-10pk',
  'Self-Adhesive Cable Clips & Organizers — 10 Pack',
  199.00, 299.00,
  'Desk & Cable Management',
  'Stop cables from falling behind your desk. These self-adhesive cable clips mount on any surface and hold cables from 3mm to 10mm in diameter. Includes both single and multi-cable clips. No-trace removal. Pack of 10.',
  ARRAY['https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800'],
  150, FALSE
),
(
  'desktop-organizer-with-drawer',
  'Desktop Organizer with Drawer & Phone Stand',
  799.00, 1000.00,
  'Desk & Cable Management',
  'The ultimate desk companion. Features 4 compartments for pens/pencils, 2 side slots for documents, 1 pull-out drawer for small items, and an integrated phone stand. Sturdy bamboo construction with a warm finish. 25cm x 18cm x 18cm.',
  ARRAY['https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800'],
  45, TRUE
),
(
  'cable-raceway-kit-wire-hider',
  'Cable Raceway Kit — Wire Hider for Walls',
  499.00, 650.00,
  'Desk & Cable Management',
  'Run cables along your wall cleanly with this paintable raceway kit. Kit includes 6 x 60cm channels, connectors, end caps, and mounting tape. Covers TV, monitor, and internet cables neatly. White color, paintable to match any wall.',
  ARRAY['https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800'],
  50, FALSE
),
(
  'monitor-stand-with-storage',
  'Monitor Stand Riser with USB Hub & Storage',
  1299.00, 1699.00,
  'Desk & Cable Management',
  'Elevate your monitor to eye level and unlock storage space below. This bamboo monitor stand has a built-in 2-port USB hub, 3 top slots for phones and tablets, and a drawer for remotes or stationery. Supports up to 20kg. 40cm x 25cm x 10cm.',
  ARRAY['https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800'],
  30, TRUE
);

-- ============================================================
-- BLOG POSTS SEED DATA
-- ============================================================
INSERT INTO blog_posts (slug, title, excerpt, content, thumbnail, author, reading_time, published_at)
VALUES
(
  '10-home-organization-hacks-philippines',
  '10 Home Organization Hacks for Small Filipino Homes',
  'Living in a small condo or apartment in the Philippines? These 10 practical organization hacks will help you maximize every square meter — without spending a fortune.',
  '<article>
<h1>10 Home Organization Hacks for Small Filipino Homes</h1>
<p>Space is precious in the Philippines. Whether you live in a Makati condo, a Quezon City apartment, or a townhouse in the south, making the most of every square meter is a challenge every Filipino homemaker knows well.</p>
<p>The good news? You do not need a renovation budget to transform your space. You just need the right tools and a few clever strategies. Here are 10 home organization hacks that actually work.</p>

<h2>1. Go Vertical, Not Horizontal</h2>
<p>Floor space is limited, but wall space is often underused. Install floating shelves in your living room, bathroom, or bedroom to store books, plants, and decorative items without eating into your floor area. We love the TIDY CASA Wall-Mounted Floating Shelf Set for this.</p>

<h2>2. Use Under-Bed Storage</h2>
<p>The space under your bed is one of the most underutilized areas in any Filipino home. Use low-profile storage bags or bins to store off-season clothes, extra bedding, or shoes. A good under-bed bag with a clear window lets you identify contents without dragging everything out.</p>

<h2>3. Declutter Your Ref with Clear Bins</h2>
<p>A disorganized refrigerator leads to forgotten leftovers and expired food — and wasted money. Use a matching set of clear fridge organizer bins to group items by category: dairy, condiments, leftovers, fruits. You will be amazed how much you can fit when everything has a place.</p>

<h2>4. Tame the Cable Chaos</h2>
<p>In a home where every family member has multiple devices, cable clutter is inevitable. Use self-adhesive cable clips to route cables along walls and desk edges, and use a cable management box to hide power strips and chargers. Your desk will look 10x cleaner instantly.</p>

<h2>5. Label Everything</h2>
<p>This sounds simple, but it is the single most effective way to maintain an organized home. Label storage bins, pantry containers, and drawer dividers. When everyone in the household knows where things go, they are more likely to put them back in the right place.</p>

<h2>6. Maximize Your Closet with Slim Hangers</h2>
<p>Standard plastic hangers are space hogs. Switch to slim velvet hangers and you can fit up to double the number of items in the same closet space. The velvet surface also prevents clothes from slipping — no more shirts piled on the floor.</p>

<h2>7. Use the Back of Doors</h2>
<p>Over-door organizers turn wasted space into valuable storage. Use them in bedrooms for shoes, in bathrooms for toiletries, or in the kitchen for cleaning supplies. No drilling, no tools — just hang and go.</p>

<h2>8. Batch Your Pantry Items</h2>
<p>Group pantry items by category: baking supplies, canned goods, condiments, spices. Use a lazy Susan turntable to give easy 360-degree access to hard-to-reach corners. This also helps you see what you have and avoid buying duplicates.</p>

<h2>9. One In, One Out Rule</h2>
<p>For every new item that enters your home, one old item should leave. This keeps your possessions at a manageable level and prevents clutter from slowly creeping back in.</p>

<h2>10. Do a 10-Minute Daily Reset</h2>
<p>Before bed, spend 10 minutes doing a quick reset — putting items back in their proper places, clearing surfaces, and tidying up common areas. It is much easier to maintain an organized home than to do a massive cleanout every few months.</p>

<p>Ready to get started? Browse the TIDY CASA shop for all the tools you need to transform your home, one organized space at a time.</p>
</article>',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
  'TIDY CASA Team',
  7,
  NOW() - INTERVAL '7 days'
),
(
  'how-to-organize-a-small-kitchen-philippines',
  'How to Organize a Small Filipino Kitchen (Step by Step)',
  'A cluttered kitchen makes cooking stressful. Here is a step-by-step guide to organizing a small Filipino kitchen — from the ref to the pantry to the counter.',
  '<article>
<h1>How to Organize a Small Filipino Kitchen (Step by Step)</h1>
<p>The Filipino kitchen is the heart of the home. It is where we cook sinangag in the morning and prepare kare-kare for family gatherings. But a cluttered kitchen makes every meal a stressful experience. Let us fix that.</p>

<h2>Step 1: Declutter First</h2>
<p>Before you buy any organizer, take everything out of your cabinets, drawers, and pantry. Throw out expired items, donate duplicates, and get rid of anything you have not used in the past year.</p>

<h2>Step 2: Organize Your Refrigerator</h2>
<p>Group fridge items into clear bins: condiments (toyo, suka, fish sauce), leftovers, produce, and drinks. Use a turntable for the back shelf so nothing gets lost. Clear bins let you do a quick inventory scan before your next grocery run.</p>

<h2>Step 3: Tame the Drawer Chaos</h2>
<p>Kitchen drawers are notorious junk collectors. Use adjustable drawer dividers to separate utensils, gadgets, and miscellaneous items. Dedicate one drawer for knives, one for daily-use utensils, and one for everything else.</p>

<h2>Step 4: Clear Your Counter</h2>
<p>Keep countertops as clear as possible. Only appliances you use daily (rice cooker, coffee maker) should live on the counter. Everything else goes in a cabinet. Use a utensil organizer or countertop bamboo caddy for your most-used cooking tools.</p>

<h2>Step 5: Organize Your Pantry</h2>
<p>Group pantry items by category and use uniform containers for dry goods. Label everything. Use a 2-tier lazy Susan for spices so every bottle is visible and reachable. Store heavier items on lower shelves and lighter items up top.</p>

<p>With a little effort and the right tools, even the smallest Filipino kitchen can feel spacious and efficient. Shop our Kitchen Organizers collection to find everything you need.</p>
</article>',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200',
  'TIDY CASA Team',
  6,
  NOW() - INTERVAL '3 days'
),
(
  'best-storage-solutions-condo-living-ph',
  'Best Storage Solutions for Condo Living in the Philippines',
  'Condo living in Metro Manila means making the most of every square meter. Here are the best storage solutions designed specifically for small condo spaces.',
  '<article>
<h1>Best Storage Solutions for Condo Living in the Philippines</h1>
<p>Condo units in Metro Manila are getting smaller and prices are going up. Whether you are in a 25 sqm studio or a 40 sqm 1-bedroom, smart storage is not optional — it is essential.</p>

<h2>The Vertical Mindset</h2>
<p>In a condo, you trade floor space for height. Think vertically. Floating shelves, tall bookshelves, and over-door organizers turn your walls into storage assets.</p>

<h2>Multi-Function Furniture</h2>
<p>Every piece of furniture in a small condo should do double duty. An ottoman with storage inside, a bed with drawers underneath, a coffee table with shelves below — these save space while keeping your home functional.</p>

<h2>Clear Containers Are Your Best Friend</h2>
<p>In a small space, being able to see what you have prevents double-buying and saves the time spent searching. Use clear stackable bins in your bathroom, closet, and kitchen.</p>

<h2>The One-Zone Rule</h2>
<p>Assign everything in your condo to a specific zone. Charging station by the door. Work station at the desk. Workout gear in the corner by the window. When each item has a dedicated zone, clutter does not accumulate.</p>

<p>Explore the TIDY CASA shop for curated storage solutions designed with Filipino condo living in mind.</p>
</article>',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200',
  'TIDY CASA Team',
  5,
  NOW() - INTERVAL '1 day'
);
