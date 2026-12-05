const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

export const plants = [
  { id: 'monstera', name: 'Monstera Deliciosa', category: 'Air Purifying', price: 899, description: 'Iconic split leaves that bring a tropical feel indoors.', image: photo('photo-1614594975525-e45190c55d0b') },
  { id: 'snake', name: 'Snake Plant', category: 'Air Purifying', price: 499, description: 'A resilient upright plant for bright or low-light rooms.', image: photo('photo-1593691509543-c55fb32e5cee') },
  { id: 'peace-lily', name: 'Peace Lily', category: 'Air Purifying', price: 649, description: 'Elegant green foliage with graceful white blooms.', image: photo('photo-1593691509543-c55fb32e5cee') },
  { id: 'spider', name: 'Spider Plant', category: 'Air Purifying', price: 399, description: 'Easy-care arching leaves with a fresh, lively look.', image: photo('photo-1572688484438-313a6e50c333') },
  { id: 'areca', name: 'Areca Palm', category: 'Air Purifying', price: 799, description: 'Feathery palm fronds add a soft tropical accent.', image: photo('photo-1597055181300-e3633a917c73') },
  { id: 'rubber', name: 'Rubber Plant', category: 'Air Purifying', price: 749, description: 'Glossy deep-green leaves make a bold statement.', image: photo('photo-1501004318641-b39e6451bec6') },
  { id: 'jade', name: 'Jade Plant', category: 'Succulents', price: 349, description: 'A compact succulent with plump, rounded leaves.', image: photo('photo-1509423350716-97f9360b4e09') },
  { id: 'aloe', name: 'Aloe Vera', category: 'Succulents', price: 299, description: 'Sculptural pointed leaves and an easy-care nature.', image: photo('photo-1509423350716-97f9360b4e09') },
  { id: 'echeveria', name: 'Echeveria', category: 'Succulents', price: 279, description: 'A beautiful rosette-shaped succulent for sunny spaces.', image: photo('photo-1459411552884-841db9b3cc2a') },
  { id: 'haworthia', name: 'Haworthia', category: 'Succulents', price: 329, description: 'Small architectural leaves with distinctive markings.', image: photo('photo-1459411552884-841db9b3cc2a') },
  { id: 'string-pearls', name: 'String of Pearls', category: 'Succulents', price: 459, description: 'Trailing bead-like foliage for shelves and hanging pots.', image: photo('photo-1485955900006-10f4d324d411') },
  { id: 'cactus', name: 'Golden Barrel Cactus', category: 'Succulents', price: 379, description: 'A sculptural sun-loving cactus with a rounded form.', image: photo('photo-1509423350716-97f9360b4e09') },
  { id: 'pothos', name: 'Golden Pothos', category: 'Easy Care', price: 399, description: 'Fast-growing trailing vines with golden variegation.', image: photo('photo-1616690249763-3f6f4b5a8b0b') },
  { id: 'zz', name: 'ZZ Plant', category: 'Easy Care', price: 699, description: 'Shiny leaves and excellent tolerance for neglect.', image: photo('photo-1597055181300-e3633a917c73') },
  { id: 'philodendron', name: 'Heartleaf Philodendron', category: 'Easy Care', price: 549, description: 'Heart-shaped leaves on graceful trailing stems.', image: photo('photo-1501004318641-b39e6451bec6') },
  { id: 'parlor-palm', name: 'Parlor Palm', category: 'Easy Care', price: 599, description: 'A compact palm that suits desks and cosy corners.', image: photo('photo-1597055181300-e3633a917c73') },
  { id: 'dracaena', name: 'Dracaena Marginata', category: 'Easy Care', price: 849, description: 'Slim stems and spiky leaves for a modern silhouette.', image: photo('photo-1501004318641-b39e6451bec6') },
  { id: 'aglaonema', name: 'Chinese Evergreen', category: 'Easy Care', price: 729, description: 'Decorative patterned leaves and forgiving care needs.', image: photo('photo-1616690249763-3f6f4b5a8b0b') }
];