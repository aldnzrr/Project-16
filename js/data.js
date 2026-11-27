/* oriel · content */
window.ORIEL = {
  hero: [
    { src: 'assets/img/w02.jpg', name: 'Chronographe Quantième Perpétuel · caseback' },
    { src: 'assets/img/w16.jpg', name: 'Key-wound pocket watch · c. 1890' },
    { src: 'assets/img/w08.jpg', name: 'Nomos Tangente neomatik 41' },
    { src: 'assets/img/w01.jpg', name: 'Glycine Airman · 24-hour dial' },
    { src: 'assets/img/w13.jpg', name: 'At the bench · watchmaker’s lathe' }
  ],

  // Collection: rendered as triads (teaser · dia · info)
  collection: [
    { id:'airman', cat:'classic', name:'Glycine Airman', year:'c. 1965', color:'var(--downpipe)',
      lead:'The pilot’s watch with a 24-hour dial, built for crews who flew across time zones.',
      copy:'Original tritium dial with an even patina, unpolished case and the rotating bezel still locking firmly. Serviced on our bench in 2026.',
      imgs:['assets/img/w01.jpg','assets/img/w17.jpg','assets/img/w09.jpg'],
      spec:{ Ref:'Airman SST', Case:'Steel · 36 mm', Movement:'Automatic · A. Schild', Condition:'Very good', Price:'IDR 68.000.000' }, status:'Available' },
    { id:'grandprize', cat:'classic', name:'Longines Grand Prize', year:'1960s', color:'var(--brown)',
      lead:'A dress watch from the decade Longines was at its most confident.',
      copy:'10k gold-filled case, linen dial, crisp applied indices. Complete with an archive extract confirming the production year.',
      imgs:['assets/img/w04.jpg','assets/img/w18.jpg','assets/img/w15.jpg'],
      spec:{ Ref:'Grand Prize', Case:'Gold-filled · 34 mm', Movement:'Automatic', Condition:'Excellent', Price:'IDR 42.500.000' }, status:'Reserved' },
    { id:'tank', cat:'classic', name:'Junghans Tank', year:'1940s', color:'var(--mud)',
      lead:'German rectangular case, small seconds and blued hands — quietly perfect.',
      copy:'Manual-wind movement overhauled and timed in six positions. Crystal replaced with a period-correct acrylic.',
      imgs:['assets/img/w03.jpg','assets/img/w20.jpg','assets/img/w14.jpg'],
      spec:{ Ref:'Tank', Case:'Chrome · 26 × 34 mm', Movement:'Manual · J.', Condition:'Good', Price:'IDR 18.900.000' }, status:'Available' },
    { id:'daytona', cat:'classic', name:'Daytona 16528', year:'1993', color:'var(--downpipe)',
      lead:'The Zenith-powered Daytona, the bridge between vintage and modern chronographs.',
      copy:'Full set with box and papers. Never polished. One of the most documented pieces we have handled.',
      imgs:['assets/img/w06.jpg','assets/img/w05.jpg','assets/img/w17.jpg'],
      spec:{ Ref:'16528', Case:'Yellow gold · 40 mm', Movement:'Automatic · El Primero base', Condition:'Excellent', Price:'On request' }, status:'Available' },
    { id:'skx', cat:'classic', name:'Seiko SKX007', year:'2008', color:'var(--brown)',
      lead:'A tool diver that became a cult object, kept exactly as it left Japan.',
      copy:'Original bezel insert and Jubilee bracelet. Gaskets renewed and pressure-tested to 200 m.',
      imgs:['assets/img/w07.jpg','assets/img/w14.jpg','assets/img/w15.jpg'],
      spec:{ Ref:'SKX007K', Case:'Steel · 42 mm', Movement:'Automatic · 7S26', Condition:'Very good', Price:'IDR 7.800.000' }, status:'Available' },
    { id:'vienna', cat:'pocket', name:'Vienna Hunter', year:'c. 1900', color:'var(--mud)',
      lead:'A hunter-case pocket watch from a Viennese workshop, with hand-engraved lids.',
      copy:'Enamel dial without hairlines. Key-less winding works smoothly after a full service.',
      imgs:['assets/img/w11.jpg','assets/img/w10.jpg','assets/img/w16.jpg'],
      spec:{ Ref:'Hunter', Case:'Silver · 50 mm', Movement:'Manual · lever escapement', Condition:'Very good', Price:'IDR 24.000.000' }, status:'Available' }
  ],

  // Limited editions: the house’s own numbered runs
  editions: [
    { id:'nocturne', cat:'limited', name:'Nocturne 01', sub:'Field watch · black tropic dial', img:'assets/img/w01.jpg', made:50, left:12, price:'IDR 32.000.000',
      lead:'Our first edition: a field watch with a dial printed to age the way the old ones did.', copy:'Each caseback engraved with its number. Comes with a hand-stitched leather strap.',
      imgs:['assets/img/w01.jpg','assets/img/w09.jpg'], spec:{ Edition:'50 pieces', Case:'Steel · 38 mm', Movement:'Automatic · ETA 2824', Delivery:'4 weeks', Price:'IDR 32.000.000' } },
    { id:'meridian', cat:'limited', name:'Meridian', sub:'Chronograph · panda dial', img:'assets/img/w05.jpg', made:30, left:0, price:'Sold out',
      lead:'A tachymeter chronograph in thirty pieces, all spoken for.', copy:'Join the list for the second series — we write once, never more.',
      imgs:['assets/img/w05.jpg','assets/img/w06.jpg'], spec:{ Edition:'30 pieces', Case:'Steel · 40 mm', Movement:'Automatic chronograph', Delivery:'—', Price:'Sold out' } },
    { id:'bench', cat:'limited', name:'Bench Edition', sub:'Exhibition caseback', img:'assets/img/w09.jpg', made:25, left:7, price:'IDR 45.000.000',
      lead:'Finished by hand on our own bench, with a sapphire back to show it.', copy:'Côtes de Genève, blued screws, and a rotor signed with the edition number.',
      imgs:['assets/img/w09.jpg','assets/img/w17.jpg'], spec:{ Edition:'25 pieces', Case:'Steel · 39 mm', Movement:'Automatic · hand-finished', Delivery:'8 weeks', Price:'IDR 45.000.000' } },
    { id:'tempo', cat:'limited', name:'Tempo Gold', sub:'Dress · gold-tone case', img:'assets/img/w18.jpg', made:40, left:19, price:'IDR 28.500.000',
      lead:'A slim dress watch drawn from a 1960s Gruen we restored in 2019.', copy:'Champagne sunburst dial, dauphine hands, 34 mm — the size it should be.',
      imgs:['assets/img/w18.jpg','assets/img/w04.jpg'], spec:{ Edition:'40 pieces', Case:'Gold PVD · 34 mm', Movement:'Automatic', Delivery:'6 weeks', Price:'IDR 28.500.000' } },
    { id:'pocket', cat:'pocket', name:'Saku 1890', sub:'Pocket watch · re-edition', img:'assets/img/w16.jpg', made:15, left:3, price:'IDR 52.000.000',
      lead:'Fifteen restored 1890s movements, re-cased by us in solid silver.', copy:'Each comes with a certificate describing the movement’s original maker.',
      imgs:['assets/img/w16.jpg','assets/img/w10.jpg','assets/img/w11.jpg'], spec:{ Edition:'15 pieces', Case:'Silver · 48 mm', Movement:'Manual · c. 1890', Delivery:'10 weeks', Price:'IDR 52.000.000' } }
  ],

  houses: ['Longines','Glycine','Junghans','Seiko','Omega','Universal Genève','Zenith','Heuer','Gruen','Tissot','Enicar','Nomos']
};
