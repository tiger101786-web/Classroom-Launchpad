(() => {
  "use strict";
  let sceneStylesPromise = null, sceneStylesError = '', sceneStylesNotification = false;
  const sceneStyleMarkers = [...document.querySelectorAll('meta[data-scene-stylesheet]')];
  const stylesReady = () => sceneStyleMarkers.every(marker => marker.previousElementSibling?.dataset.sceneStylesReady === marker.dataset.sceneStylesheet);
  function ensureSceneStyles() {
    if (stylesReady()) return Promise.resolve();
    if (sceneStylesPromise) return sceneStylesPromise;
    sceneStylesPromise = Promise.all(sceneStyleMarkers.map(marker => {
      if (marker.previousElementSibling?.dataset.sceneStylesReady === marker.dataset.sceneStylesheet) return;
      return new Promise((resolve, reject) => {
        const link = document.createElement('link'); link.rel = 'stylesheet';
        link.onload = () => { link.dataset.sceneStylesReady = marker.dataset.sceneStylesheet; resolve(); };
        link.onerror = () => { link.remove(); reject(new Error('Scene styles could not load. Please retry.')); };
        link.href = marker.dataset.sceneStylesheet; marker.before(link);
      });
    })).catch(error => { sceneStylesPromise = null; throw error; });
    return sceneStylesPromise;
  }
  function requestSceneStyles() {
    if (sceneStylesNotification) return;
    sceneStylesNotification = true;
    ensureSceneStyles().catch(error => { sceneStylesError = error.message; }).finally(() => {
      sceneStylesNotification = false;
      window.dispatchEvent(new Event('launchpad-scene-styles-ready'));
    });
  }
  document.addEventListener('click', event => {
    if (event.target.closest?.('[data-retry-scene-styles]')) { sceneStylesError = ''; requestSceneStyles(); }
  });
  const scenes = [
    { id:"holiday-reindeer-stable", name:"Christmas • Reindeer Stable", description:"A lantern-lit stable and a sleigh packed for Christmas Eve", image:"assets/launchpad-scene-holiday-reindeer-stable.png" },
    { id:"nativity-snow-globe", name:"Christmas • Nativity Snow Globe", description:"Snow swirls around Mary, Joseph, and baby Jesus beneath the Star of Bethlehem.", globeFlakes:165, image:"assets/launchpad-scene-nativity-snow-globe.webp" },
    { id:"holiday-snow-globe", globeFlakes:340, name:"Christmas • Santa’s Snow Globe", description:"A hand-painted Santa ties a ribbon on a rocking horse as snow swirls and settles around them.", image:"assets/launchpad-scene-holiday-snow-globe.webp?v=christmas-tree" },
    { id:"holiday-clockwork-toyshop", name:"Christmas • Clockwork Toyshop", description:"A snowy clock tower above a bright window of handmade toys", image:"assets/launchpad-scene-holiday-clockwork-toyshop.png" },
    { id:"holiday-polar-express", name:"Christmas • North Pole Express", description:"A wreath-trimmed steam engine arrives under the northern lights", image:"assets/launchpad-scene-holiday-polar-express.png" },
    { id:"holiday-gingerbread-bakery", name:"Christmas • Gingerbread Bakery", description:"Cookie bakers frost Christmas treats in a glowing shop window", image:"assets/launchpad-scene-holiday-gingerbread-bakery.png" },
    {"id":"disney-princess-garden","name":"Disney • Princess Garden","description":"Six princesses, woodland friends and a distant castle in a golden sunset garden","image":"assets/launchpad-scene-disney-princess-garden.jpg"},
    { id: "madoka-mitakihara", name: "Madoka Magica • Mitakihara Sunset", description: "The school rooftop above Mitakihara, with distant Madoka and Homura and gentle magical sparkles", image: "assets/launchpad-scene-madoka-mitakihara.png" },
    { id: "chicken-nugget", name: "Chicken Nugget • Diner Basket", description: "Crispy nuggets, fries and dipping sauces with gentle rising warmth", image: "assets/launchpad-scene-chicken-nugget.png" },
    { id: "squishy-dumpling-swap", name: "Squishy Dumpling Swap", description: "Kids trading colorful squishy dumpling toys in bamboo baskets in a sunny school courtyard", image: "assets/launchpad-scene-squishy-dumpling-swap.png" },
    { id: "bleach-soul-society", name: "Bleach • Soul Society", description: "Seireitei at sunset with drifting spiritual embers", image: "assets/launchpad-scene-bleach-soul-society.png" },
    { id: "original", name: "Classroom Original", description: "Mr. Nieves & Colt videos", image: "" },
    { id: "needoh", name: "NeeDoh • Nice Cube World", description: "Glossy pink, purple and blue NeeDoh cubes in a dreamy waterside world", image: "assets/launchpad-scene-needoh.png" },
    { id: "nola-audubon-zoo", name: "New Orleans • Audubon Zoo", description: "Palm-lined zoo entrance, flamingos and flowing elephant fountain water", image: "assets/launchpad-scene-nola-audubon-zoo.png" },
    { id: "minibike-track", name: "Minibike • Sunset Dirt Track", description: "Colorful fat-tire minibikes beside a sunset circuit with gently glowing sun rays", image: "assets/launchpad-scene-minibike-track.png" },
    { id: "disney-sunset-carnival", name: "Disney • Sunset Carnival", description: "Golden carnival lights beneath a glowing sunset", image: "assets/launchpad-scene-disney-sunset-carnival.png" },
    { id: "disney-sun-palace", name: "Disney • Golden Mountain Palace", description: "A sun-crowned palace above waterfalls and misty mountains", image: "assets/launchpad-scene-disney-sun-palace.png" },
    {"id":"disney-imperial-palace","name":"Disney • Imperial Dragon Palace","description":"Drifting crimson leaves and glowing courtyard lanterns","image":"assets/launchpad-scene-disney-imperial-palace.png"},
    {"id":"disney-toontown","name":"Disney • Mickey's Toontown","description":"Colorful twinkles and pulsing golden window lights","image":"assets/launchpad-scene-disney-toontown.png"},
    {"id":"disney-insect-meadow","name":"Disney • A Bug's Life Meadow","description":"Tiny background dandelion seeds and warm meadow sunbeams","image":"assets/launchpad-scene-disney-insect-meadow.png"},
    {"id":"disney-sugar-rush","name":"Disney • Sugar Rush Kingdom","description":"Falling rainbow sprinkles and flowing candy waterfalls","image":"assets/launchpad-scene-disney-sugar-rush.png"},
    {"id":"disney-zootopia","name":"Disney • Zootopia Skyline","description":"Traveling monorail lights across the city skyline","image":"assets/launchpad-scene-disney-zootopia.png"},
    {"id":"disney-highland-castle","name":"Disney • Brave Highland Castle","description":"Rolling coastal waves and gentle Highland water ripples","image":"assets/launchpad-scene-disney-highland-castle.png"},
    {"id":"disney-casita","name":"Disney • Encanto Casita","description":"Warm glowing windows and soft sun rays from above","image":"assets/launchpad-scene-disney-casita.png"},
    {"id":"disney-element-city","name":"Disney • Element City","description":"Rising embers and flowing blue water reflections","image":"assets/launchpad-scene-disney-element-city.png"},
    {"id":"disney-fireworks-castle","name":"Disney • Castle Fireworks","description":"Expanding fireworks above shimmering castle reflections","image":"assets/launchpad-scene-disney-fireworks-castle.png"},
    {"id":"disney-galleon-harbor","name":"Disney • Moonlit Galleon Harbor","description":"Glowing ship lanterns and rolling harbor reflections","image":"assets/launchpad-scene-disney-galleon-harbor.png"},
    {"id":"disney-walle-wasteland","name":"Disney • WALL-E Sunset Wasteland","description":"Drifting golden dust and strong sunset rays","image":"assets/launchpad-scene-disney-walle-wasteland.png"},
    {"id":"disney-adventure-falls","name":"Disney • Adventureland Falls","description":"Flowing waterfall streaks and bright lagoon ripples","image":"assets/launchpad-scene-disney-adventure-falls.png"},
    { id: "disney-paris-rooftops", name: "Disney • Paris Moonlit Rooftops", description: "Warm window lights beneath a radiant Paris moon", image: "assets/launchpad-scene-disney-paris-rooftops.png" },
    { id: "disney-olympus", name: "Disney • Mount Olympus", description: "Golden sun rays over the temples above the clouds", image: "assets/launchpad-scene-disney-olympus.png" },
    { id: "disney-notre-dame", name: "Disney • Notre Dame Sunset", description: "Sunset radiance above the cathedral and Paris skyline", image: "assets/launchpad-scene-disney-notre-dame.png" },
    { id: "disney-monstropolis", name: "Disney • Monstropolis After Dark", description: "Moving searchlights above the glowing monster city", image: "assets/launchpad-scene-disney-monstropolis.png" },
    { id: "disney-halloween-town", name: "Disney • Halloween Town", description: "Glowing jack-o-lanterns beneath Spiral Hill", image: "assets/launchpad-scene-disney-halloween-town.png" },
    { id: "disney-memory-headquarters", name: "Disney • Memory Headquarters", description: "Inside Out inspired colorful memory orb illumination", image: "assets/launchpad-scene-disney-memory-headquarters.png" },
    { id: "disney-toy-bedroom", name: "Disney • Toy-Filled Bedroom", description: "Toy Story inspired bedroom with warm window sunbeams", image: "assets/launchpad-scene-disney-toy-bedroom.png" },
    { id: "disney-tropical-lagoon", name: "Disney • Tropical Mountain Lagoon", description: "Bright moving surf along a tropical island shoreline", image: "assets/launchpad-scene-disney-tropical-lagoon.png" },
    { id: "disney-skull-lagoon", name: "Disney • Moonlit Skull Lagoon", description: "Shimmering blue water below waterfalls and Skull Rock", image: "assets/launchpad-scene-disney-skull-lagoon.png" },
    { id: "disney-marigold-bridge", name: "Disney • Marigold Bridge", description: "Coco inspired glowing bridge with drifting golden petals", image: "assets/launchpad-scene-disney-marigold-bridge.png" },
    { id: "disney-radiator-springs", name: "Disney • Radiator Springs Sunset", description: "Cars inspired Route 66 town with animated neon glow", image: "assets/launchpad-scene-disney-radiator-springs.png" },
    { id: "disney-jungle-ruins", name: "Disney • Moonlit Jungle Ruins", description: "Ancient jungle temples with moonlit river ripples", image: "assets/launchpad-scene-disney-jungle-ruins.png" },
    { id: "disney-epcot-night", name: "Disney • EPCOT After Dark", description: "Spaceship Earth with flowing violet and golden illumination", image: "assets/launchpad-scene-disney-epcot-night.png" },
    { id: "disney-hollywood-hotel", name: "Disney • Hollywood Tower Hotel", description: "Twilight hotel with glowing neon signage", image: "assets/launchpad-scene-disney-hollywood-hotel.png" },
    { id: "disney-haunted-mansion", name: "Disney • Moonlit Haunted Mansion", description: "A moonlit mansion with animated amber lantern light", image: "assets/launchpad-scene-disney-haunted-mansion.png" },
    { id: "disney-castle-fountain", name: "Disney • Castle Fountain Gardens", description: "A sunny fairytale castle with cascading fountain water", image: "assets/launchpad-scene-disney-castle-fountain.png" },
    { id: "disney-twilight-boulevard", name: "Disney • Twilight Castle Boulevard", description: "A glowing castle boulevard with shimmering lamplight reflections", image: "assets/launchpad-scene-disney-twilight-boulevard.png" },
    { id: "disney-agrabah", name: "Disney • Agrabah Palace", description: "Aladdin's golden palace with shimmering domes at sunset", image: "assets/launchpad-scene-disney-agrabah.png" },
    { id: "disney-snow-castle", name: "Disney • Snowy Mountain Castle", description: "A winter fairytale castle with falling snow", image: "assets/launchpad-scene-disney-snow-castle.png" },
    { id: "disney-pride-rock", name: "Disney • Pride Rock", description: "The Lion King savanna with animated golden sun radiance", image: "assets/launchpad-scene-disney-pride-rock.png" },
    { id: "disney-undersea-palace", name: "Disney • Undersea Palace", description: "The Little Mermaid inspired underwater kingdom with rising bubbles", image: "assets/launchpad-scene-disney-undersea-palace.png" },
    { id: "disney-bayou", name: "Disney • Firefly Bayou", description: "The Princess and the Frog inspired riverboat sunset with glowing fireflies", image: "assets/launchpad-scene-disney-bayou.png" },
    { id: "disney-river-valley", name: "Disney • Sunset River Valley", description: "Forest cliffs and a golden river with moving water ripples", image: "assets/launchpad-scene-disney-river-valley.png" },
    { id: "disney-island-cottage", name: "Disney • Tropical Island Cottage", description: "Lilo and Stitch inspired Hawaiian coastline with shimmering surf", image: "assets/launchpad-scene-disney-island-cottage.png" },
    { id: "disney-alpine-harbor", name: "Disney • Alpine Castle Harbor", description: "A colorful mountain village and castle with sparkling harbor ripples", image: "assets/launchpad-scene-disney-alpine-harbor.png" },
    { id: "floating-sky-tower", name: "Floating Sky Tower", description: "A soaring fortress above the clouds with bright upper-right sun rays", image: "assets/launchpad-scene-floating-sky-tower.png" },
    { id: "soccer-training-complex", name: "Soccer Training Complex", description: "Evening practice fields with animated stadium floodlights", image: "assets/launchpad-scene-soccer-training-complex.png" },
    { id: "sunset-school-gym", name: "Sunset School Gym", description: "A golden school sunset with rays radiating from the sun", image: "assets/launchpad-scene-sunset-school-gym.png" },
    { id: "tokyo-cherry-night", name: "Tokyo Cherry Blossom Night", description: "Tokyo Tower, moonlit river and falling pink cherry blossoms", image: "assets/launchpad-scene-tokyo-cherry-night.png" },
    { id: "kame-house-island", name: "Kame House Island", description: "Dragon Ball's tropical island with bright upper-right sun rays", image: "assets/launchpad-scene-kame-house-island.png" },
    { id: "royal-castle-city", name: "Royal Castle City", description: "A towering castle above the town with bright sweeping sun rays", image: "assets/launchpad-scene-royal-castle-city.png" },
    { id: "sunlit-palace-harbor", name: "Sunlit Palace Harbor", description: "A sailing ship and hilltop palace with animated blue water ripples", image: "assets/launchpad-scene-sunlit-palace-harbor.png" },
    { id: "pokemon-center-gardens", name: "Pokémon • Center Gardens", description: "A sunny Pokémon Center with flowers and falling leaves", image: "assets/launchpad-scene-pokemon-center-gardens.png" },
    { id: "forest-temple", name: "Forest Temple", description: "A Japanese mountain temple with falling green leaves", image: "assets/launchpad-scene-forest-temple.png" },
    { id: "mha-ua-campus", name: "MHA • U.A. High School", description: "My Hero Academia campus with bright animated sunbeams from the upper left", image: "assets/launchpad-scene-mha-ua-campus.png" },
    { id: "pokemon-campus", name: "Pokémon • Woodland Campus", description: "A sunny Pokémon campus with gently falling green leaves", image: "assets/launchpad-scene-pokemon-campus.png" },
    { id: "pokemon-indoor-arena", name: "Pokémon • Garden Arena", description: "An indoor botanical battle arena with softly shimmering skylight", image: "assets/launchpad-scene-pokemon-indoor-arena.png" },
    { id: "moonlit-cherry-village", name: "Moonlit Cherry Blossom Village", description: "Japanese lantern-lit village, red bridge, cherry petals & moonlit reflections", image: "assets/launchpad-scene-moonlit-cherry-village.png" },
    { id: "walled-city-fountain", name: "Walled City • Fountain Square", description: "Towering city walls, a sunny market square & softly shimmering fountain", image: "assets/launchpad-scene-walled-city-fountain.png" },
    { id: "walled-city-market", name: "Walled City • Market Street", description: "Colorful market awnings, cobblestone streets & gently drifting golden light", image: "assets/launchpad-scene-walled-city-market.png" },
    { id: "demon-slayer-nezuko", name: "Nezuko • Pink Moon", description: "Demon Slayer: Nezuko, cherry blossoms & pink flames", image: "assets/launchpad-scene-demon-slayer-nezuko.png" },
    { id: "demon-slayer-shinobu", name: "Shinobu • Wisteria Garden", description: "Demon Slayer: Shinobu, purple wisteria & glowing butterflies", image: "assets/launchpad-scene-demon-slayer-shinobu.png" },
    { id: "demon-slayer-akaza", name: "Akaza • Infinity Castle", description: "Demon Slayer: Akaza beneath the castle's golden lanterns", image: "assets/launchpad-scene-demon-slayer-akaza.png" },
    { id: "demon-slayer-tanjiro", name: "Tanjiro • Water Breathing", description: "Demon Slayer: Tanjiro surrounded by swirling blue waves", image: "assets/launchpad-scene-demon-slayer-tanjiro.png" },
    { id: "demon-slayer-rengoku", name: "Rengoku • Flame Breathing", description: "Demon Slayer: Rengoku surrounded by golden flames", image: "assets/launchpad-scene-demon-slayer-rengoku.png" },
    { id: "demon-slayer-giyu", name: "Giyu • Moonlit Water", description: "Demon Slayer: Giyu, moonlight & rushing blue water", image: "assets/launchpad-scene-demon-slayer-giyu.png" },
    { id: "hidden-leaf-overlook", name: "Hidden Leaf Forest Overlook", description: "Naruto's Hidden Leaf Village, Hokage Monument & a leafy sunset trail", image: "assets/launchpad-scene-hidden-leaf-overlook.png" },
    { id: "hidden-leaf-rooftops", name: "Hidden Leaf Rooftop Sunset", description: "Naruto's Hidden Leaf Village rooftops & Hokage Monument beneath a golden sky", image: "assets/launchpad-scene-hidden-leaf-rooftops.png" },
    { id: "jdm", name: "JDM Neon Garage", description: "Japanese tuner cars, neon workshop lights & a rainy Tokyo skyline", image: "assets/launchpad-scene-jdm.png" },
    { id: "squishy", name: "Squishy Dumpling Café", description: "Smiling pastel bao toys, glitter-gold dumpling & cozy bamboo baskets", image: "assets/launchpad-scene-squishy.png" },
    { id: "highland", name: "Highland Cattle Meadow", description: "Shaggy Highland cow & calf in a sunset Scottish meadow", image: "assets/launchpad-scene-highland.png" },
    { id: "ninja-course", name: "American Ninja Warrior Arena", description: "Obstacle course, warped wall & sweeping stadium lights", image: "assets/launchpad-scene-ninja-course.png" },
    { id: "anime", name: "Anime Sunset", description: "Original anime friends, a glowing town & drifting cherry petals", image: "assets/launchpad-scene-anime.png" },
    { id: "alien", name: "Alien Observatory", description: "Gray alien explorers & a glowing star-map console", image: "assets/launchpad-scene-alien.png" },
    { id: "reef", name: "Coral Cove", description: "Sunlit reef & rising bubbles", image: "assets/launchpad-scene-reef.png" },
    { id: "forest", name: "Firefly Forest", description: "Twilight stream & drifting lights", image: "assets/launchpad-scene-forest.png" },
    { id: "pixel", name: "Pixel Arcade", description: "Spinning coins & glowing pixels", image: "assets/launchpad-scene-pixel-coinfree.png" },
    { id: "observatory", name: "Cosmic Observatory", description: "Ringed planet & drifting stars", image: "assets/launchpad-scene-observatory.png" },
    { id: "dragon", name: "Dragon’s Library", description: "Cozy books & golden dust", image: "assets/launchpad-scene-dragon.png" },
    { id: "cabin", name: "Snowy Cabin", description: "Warm windows & falling snow", image: "assets/launchpad-scene-cabin.png" },
    { id: "neon", name: "Rainy Neon City", description: "Colorful skyline & flowing rain", image: "assets/launchpad-scene-neon.png" },
    { id: "castle", name: "Cloud Castle", description: "Floating towers & shimmering sun rays", image: "assets/launchpad-scene-castle.png" },
    { id: "koi", name: "Moonlit Koi Pond", description: "Quiet garden & falling petals", image: "assets/launchpad-scene-koi.png" },
    { id: "crystal", name: "Crystal Cavern", description: "Glowing gems & rising sparkles", image: "assets/launchpad-scene-crystal.png" },
    { id: "pumpkin", name: "Pumpkin Patch", description: "Friendly pumpkins & autumn leaves", image: "assets/launchpad-scene-pumpkin.png" },
    { id: "volcano", name: "Volcano Island", description: "Tropical sunset & drifting embers", image: "assets/launchpad-scene-volcano.png" },
    { id: "football", name: "Friday Night Football", description: "Stadium lights & falling confetti", image: "assets/launchpad-scene-football.png" },
    { id: "basketball", name: "Basketball After Dark", description: "Gently glowing court lights & reflections", image: "assets/launchpad-scene-basketball.png" },
    { id: "championship", name: "Colts Championship Arena", description: "Golden trophy & celebration confetti", image: "assets/launchpad-scene-championship.png" },
    { id: "soccer", name: "Soccer Stadium", description: "Twilight pitch & glowing floodlights", image: "assets/launchpad-scene-soccer.png" },
    { id: "baseball", name: "Baseball Under the Lights", description: "Sunset diamond & warm stadium lights", image: "assets/launchpad-scene-baseball.png" },
    { id: "softball", name: "Softball Sunset", description: "Golden diamond & glowing stadium lights", image: "assets/launchpad-scene-softball.png" },
    { id: "gymnastics", name: "Gymnastics Arena", description: "Balance beam, uneven bars & glowing lights", image: "assets/launchpad-scene-gymnastics.png" },
    { id: "cafe", name: "French Quarter Café", description: "Beignets, New Orleans & rain on glass", image: "assets/launchpad-scene-cafe-v2.png" },
    { id: "aurora", name: "Northern Lights Lake", description: "Alpine lake & flowing aurora light", image: "assets/launchpad-scene-aurora.png" },
    { id: "train", name: "Autumn Train Station", description: "Golden leaves & drifting steam", image: "assets/launchpad-scene-train.png" },
    { id: "lantern", name: "Japanese Lantern Street", description: "Warm lanterns & drifting cherry petals", image: "assets/launchpad-scene-lantern.png" },
    { id: "bookshop", name: "Cozy Bookshop", description: "Book displays, shop cat & rainy window", image: "assets/launchpad-scene-bookshop-v2.png" },
    { id: "crawfish", name: "Louisiana Crawfish Boil", description: "Bayou picnic & curling pot steam", image: "assets/launchpad-scene-crawfish.png" },
    { id: "balloons", name: "Hot Air Balloon Meadow", description: "Sunrise wildflowers & flickering burner glow", image: "assets/launchpad-scene-balloons.png" },
    { id: "robotics", name: "Robotics Workshop", description: "Friendly robot & glowing indicator lights", image: "assets/launchpad-scene-robotics.png" },
    { id: "retro-arcade", name: "Retro Arcade", description: "Vintage cabinets & pulsing neon screens", image: "assets/launchpad-scene-retro-arcade.png" },
    { id: "chapel", name: "Stained Glass Chapel", description: "Jesus, a golden cross & gentle candlelight", image: "assets/launchpad-scene-chapel.png" },
    { id: "bonfire", name: "Beach Bonfire", description: "Sunset waves, warm firelight & rising embers", image: "assets/launchpad-scene-bonfire.png" },
    { id: "oasis", name: "Desert Oasis", description: "Golden cliffs, palms & shimmering turquoise water", image: "assets/launchpad-scene-oasis.png" },
    { id: "christmas-chapel", name: "Christmas Chapel", description: "Nativity display, candlelight & a glowing star", image: "assets/launchpad-scene-christmas-chapel.png" }
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  scenes.push(...[{"id":"holiday-christmas","name":"Christmas Village","description":"Snowy village, glowing Christmas tree & wrapped gifts","image":"assets/launchpad-scene-holiday-christmas.png"},{"id":"holiday-thanksgiving","name":"Thanksgiving Harvest","description":"Cornucopia, autumn orchard & cozy farmhouse","image":"assets/launchpad-scene-holiday-thanksgiving.png"},{"id":"holiday-easter","name":"Easter Garden","description":"Pastel eggs, spring flowers & a little bunny","image":"assets/launchpad-scene-holiday-easter.png"},{"id":"holiday-valentine","name":"Valentine’s Day Cottage","description":"Heart lanterns, roses & a storybook cottage","image":"assets/launchpad-scene-holiday-valentine.png"},{"id":"holiday-st-patrick","name":"St. Patrick’s Day Meadow","description":"Shamrocks, rainbow & an Irish cottage","image":"assets/launchpad-scene-holiday-st-patrick.png"},{"id":"holiday-mardi-gras","name":"Mardi Gras Celebration","description":"Carnival mask, beads & French Quarter lights","image":"assets/launchpad-scene-holiday-mardi-gras.png"},{"id":"holiday-halloween","name":"Halloween Candy Cottage","description":"Friendly ghosts, glowing pumpkins & candy","image":"assets/launchpad-scene-holiday-halloween.png"},{"id":"holiday-new-year","name":"New Year’s Celebration","description":"Midnight clock, golden stars & fireworks","image":"assets/launchpad-scene-holiday-new-year.png"},{"id":"holiday-usa","name":"USA Patriotic","description":"American flag, summer town & red-white-blue fireworks","image":"assets/launchpad-scene-holiday-usa.png"}]);
  const frames = [
    { id:"match-holiday-reindeer-stable", name:"Christmas • Sleigh Bells", description:"Golden bells nestled in evergreen and tartan ribbon", matchedScene:"holiday-reindeer-stable", decorative:true, artwork:"assets/scene-frame-match-holiday-reindeer-stable-narrow.png" },
    { id:"match-holiday-clockwork-toyshop", name:"Christmas • Clockmaker’s Brass", description:"Brass clockwork and stars on midnight-blue enamel", matchedScene:"holiday-clockwork-toyshop", decorative:true, artwork:"assets/scene-frame-match-holiday-clockwork-toyshop-narrow.png" },
    { id:"match-holiday-polar-express", name:"Christmas • Brass Railway", description:"Brass wheels, holly and emerald enamel", matchedScene:"holiday-polar-express", decorative:true, artwork:"assets/scene-frame-match-holiday-polar-express-narrow.png" },
    { id:"match-holiday-gingerbread-bakery", name:"Christmas • Peppermint Icing", description:"Piped white icing and red peppermint beads", matchedScene:"holiday-gingerbread-bakery", decorative:true, artwork:"assets/scene-frame-match-holiday-gingerbread-bakery-narrow.png" },
    {"id":"match-disney-princess-garden","name":"Disney • Princess Garden Crown","description":"A delicate gold crown and floral ivy rim with a tiny bluebird","decorative":true,"matchedScene":"disney-princess-garden","artwork":"assets/scene-frame-match-disney-princess-garden-thin.png"},
    { id: "match-madoka-mitakihara", name: "Madoka Magica • Soul Gem Ribbon", description: "A narrow rose-gold ribbon rim with five colorful Soul Gems", decorative: true, artwork: "assets/scene-frame-match-madoka-mitakihara-thin.png" },
    { id: "match-chicken-nugget", name: "Chicken Nugget • Crispy Nugget Rim", description: "A narrow ring of distinct crispy chicken nuggets with detailed golden breading", decorative: true, artwork: "assets/scene-frame-match-chicken-nugget-thin-v4.png" },
    { id: "hero-armor", name: "Superhero • Reactor Armor", description: "Crimson and gold armor with cyan energy jewels", decorative: true },
    { id: "hero-lightning", name: "Superhero • Lightning Power", description: "Cobalt armor, silver trim and golden lightning", decorative: true },
    { id: "disney-castle", name: "Disney • Fairytale Castle", description: "Blue castle towers, pearls and golden stars", decorative: true },
    { id: "disney-rose", name: "Disney • Enchanted Rose", description: "Ruby roses, emerald leaves and golden filigree", decorative: true },
    { id: "blue-fire", name: "Blue Fire", description: "Electric blue flames & a luminous cyan ring", decorative: true },
    { id: "rainbow-fire", name: "Rainbow Fire", description: "A full spectrum of vivid curling flames", decorative: true },
    { id: "usa-patriotic", name: "Stars & Stripes", description: "USA ribbons, golden eagle & silver stars", decorative: true },
    { id: "none", name: "No frame", description: "Original clean border" },
    { id: "christian", name: "Christian Grace", description: "Golden cross, white lilies, olive branches & dove", decorative: true },
    { id: "squishy", name: "Squishy Sweethearts", description: "Bamboo, pastel ribbons & smiling dumpling toys", decorative: true },
    { id: "highland", name: "Highland Heather", description: "Rustic oak, bronze Celtic knots, purple heather & tartan", decorative: true },
    { id: "titanium", name: "Brushed Titanium", description: "Satin metal & fine engraved lines" },
    { id: "walnut", name: "Walnut Classic", description: "Warm wood grain & brass trim" },
    { id: "ivory", name: "Ivory Enamel", description: "Cream enamel & delicate gold edging" },
    { id: "chrome", name: "Liquid Silver", description: "Sculpted polished chrome" },
    { id: "gold", name: "Golden Edge", description: "Layered warm gold" },
    { id: "rose", name: "Rose Halo", description: "Soft rose-gold metal" },
    { id: "pearl", name: "Pearl Crown", description: "A circle of luminous pearls" },
    { id: "neon", name: "Neon Duo", description: "Electric cyan and violet" },
    { id: "prism", name: "Prism Glass", description: "Faceted rainbow reflections" },
    { id: "onyx", name: "Onyx Luxe", description: "Dark metal, gold accents" },
    { id: "braid", name: "Silver Braid", description: "Interwoven silver strands" },
    { id: "bronze", name: "Copper Rivets", description: "Burnished metal & brass studs" },
    { id: "velvet", name: "Velvet Stitch", description: "Burgundy trim & ivory stitching" },
    { id: "mosaic", name: "Mosaic Pop", description: "Colorful tiles & dark grout" },
    { id: "carbon", name: "Carbon Weave", description: "Woven graphite & silver edging" },
    { id: "deco", name: "Deco Orbit", description: "Golden dashes & midnight enamel" },
    { id: "frost", name: "Frosted Crystal", description: "Icy facets & a cool blue halo" },
    { id: "blossom", name: "Cherry Blossom", description: "Rose-gold branches & pink flowers", decorative: true },
    { id: "guardian", name: "Dragon Guardian", description: "Emerald scales & amber jewels", decorative: true },
    { id: "woodland", name: "Enchanted Forest", description: "Twisting vines & tiny mushrooms", decorative: true },
    { id: "orbit", name: "Cosmic Explorer", description: "Golden stars, moon & ringed planet", decorative: true },
    {"id":"treasure","name":"Ocean Treasure","description":"Coral, seashells & pearls","decorative":true},
    {"id":"royal","name":"Royal Crown","description":"Gold filigree & ruby jewels","decorative":true},
    {"id":"phoenix","name":"Phoenix Flame","description":"Copper feathers & fiery tips","decorative":true},
    {"id":"butterfly","name":"Butterfly Garden","description":"Colorful wings & flowers","decorative":true},
    {"id":"frost-dragon","name":"Frost Dragon","description":"Silver scales & blue crystals","decorative":true},
    {"id":"clockwork","name":"Clockwork","description":"Brass gears & copper details","decorative":true},
    {"id":"library","name":"Enchanted Library","description":"Little books & feather quill","decorative":true},
    {"id":"champion","name":"Sports Champion","description":"Golden laurels & hanging medal","decorative":true},
    { id: "halloween", name: "Halloween Magic", description: "Smiling pumpkins, bats & a friendly ghost", decorative: true },
    { id: "new-orleans", name: "New Orleans", description: "French Quarter lanterns & Mardi Gras jewels", decorative: true },
    { id: "sunflower", name: "Sunflower Wreath", description: "Golden flowers, daisies & amber jewels", decorative: true },
    { id: "peacock", name: "Peacock Jewels", description: "Iridescent feathers & gold filigree", decorative: true },
    { id: "harvest", name: "Autumn Harvest", description: "Copper leaves, acorns & little pumpkins", decorative: true },
    { id: "evergreen", name: "Christmas Evergreen", description: "Holly, velvet ribbon & golden bells", decorative: true }
  ];
  frames.push({ id:"match-minibike-track", name:"Minibike • Sunset Dirt Track", description:"A thin tire-tread and chain rim with colorful steel accents", decorative:true, matchedScene:"minibike-track" });
  frames.push({ id:"match-nola-audubon-zoo", name:"New Orleans • Audubon Zoo", description:"A thin bronze and palm-leaf rim with elephant and flamingo details", decorative:true, matchedScene:"nola-audubon-zoo" });
  frames.push({ id:"match-needoh", name:"NeeDoh • Nice Cube", description:"A narrow embossed gel-cube rim outside the scene", decorative:true, matchedScene:"needoh" });
  frames.push({ id:"match-bleach-soul-society", name:"Bleach • Soul Society", description:"A narrow black, ivory and silver rim outside the scene", decorative:true, matchedScene:"bleach-soul-society" });
  // One dedicated frame for each Disney/anime scene; existing choices remain independent.
  const matchedSceneIds = [
    "disney-sunset-carnival",
    "disney-sun-palace",
    "disney-imperial-palace",
    "disney-toontown",
    "disney-insect-meadow",
    "disney-sugar-rush",
    "disney-zootopia",
    "disney-highland-castle",
    "disney-casita",
    "disney-element-city",
    "disney-fireworks-castle",
    "disney-galleon-harbor",
    "disney-walle-wasteland",
    "disney-adventure-falls",
    "disney-paris-rooftops",
    "disney-olympus",
    "disney-notre-dame",
    "disney-monstropolis",
    "disney-halloween-town",
    "disney-memory-headquarters",
    "disney-toy-bedroom",
    "disney-tropical-lagoon",
    "disney-skull-lagoon",
    "disney-marigold-bridge",
    "disney-radiator-springs",
    "disney-jungle-ruins",
    "disney-epcot-night",
    "disney-hollywood-hotel",
    "disney-haunted-mansion",
    "disney-castle-fountain",
    "disney-twilight-boulevard",
    "disney-agrabah",
    "disney-snow-castle",
    "disney-pride-rock",
    "disney-undersea-palace",
    "disney-bayou",
    "disney-river-valley",
    "disney-island-cottage",
    "disney-alpine-harbor",
    "floating-sky-tower",
    "soccer-training-complex",
    "sunset-school-gym",
    "tokyo-cherry-night",
    "kame-house-island",
    "royal-castle-city",
    "sunlit-palace-harbor",
    "pokemon-center-gardens",
    "forest-temple",
    "mha-ua-campus",
    "pokemon-campus",
    "pokemon-indoor-arena",
    "moonlit-cherry-village",
    "walled-city-fountain",
    "walled-city-market",
    "demon-slayer-nezuko",
    "demon-slayer-shinobu",
    "demon-slayer-akaza",
    "demon-slayer-tanjiro",
    "demon-slayer-rengoku",
    "demon-slayer-giyu",
    "hidden-leaf-overlook",
    "hidden-leaf-rooftops",
    "anime"
  ];
  matchedSceneIds.forEach(id => {
    const scene = scenes.find(item => item.id === id);
    frames.push({
      id: "match-" + id,
      name: id.startsWith("disney-") || id === "anime" ? scene.name : "Anime • " + scene.name,
      description: "Matching frame for " + scene.name,
      decorative: true,
      matchedScene: id
    });
  });
  // Keep the reset choice first without mutating the catalog or saved IDs.
  const alphabetically = items => [...items].sort((a, b) => {
    const pinned = item => item.id === "none" || item.id === "original";
    return Number(pinned(b)) - Number(pinned(a)) || a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  });
  function chooserCategory(item, kind) {
    const id = item.matchedScene || item.id;
    if (id === "minibike-track") return "Sports";
    if (["nola-audubon-zoo", "cafe", "holiday-mardi-gras"].includes(id)) return "New Orleans";
    if (id.startsWith("disney-")) return "Disney";
    if (id.startsWith("pokemon-")) return "Pokémon";
    if (id.startsWith("bleach-") || matchedSceneIds.includes(id)) return "Anime";
    if (id.startsWith("hero-")) return "Superheroes";
    if (id.startsWith("holiday-") || ["pumpkin","halloween","harvest","evergreen","new-orleans","usa-patriotic"].includes(id)) return "Holidays & Celebrations";
    if (["chapel","christmas-chapel","christian","nativity-snow-globe"].includes(id)) return "Christian Faith";
    if (["football","basketball","championship","soccer","baseball","softball","gymnastics","ninja-course","champion"].includes(id)) return "Sports";
    if (["pixel","retro-arcade","neon","jdm","robotics","alien","observatory","orbit","clockwork"].includes(id)) return "Games, Space & Technology";
    if (["dragon","castle","crystal","guardian","royal","phoenix","frost-dragon","blue-fire","rainbow-fire"].includes(id)) return "Fantasy";
    if (["reef","forest","koi","aurora","volcano","bonfire","oasis","highland","blossom","woodland","treasure","butterfly","sunflower","peacock"].includes(id)) return "Nature & Animals";
    return kind === "frames" ? "Classic & Decorative" : "Cozy & Everyday";
  }
  function attachChooserSearch(dialog, kind) {
    const options = dialog.querySelector(".launch-scene-options");
    options.addEventListener("error", event => {
      const image = event.target;
      if (image.dataset?.originalImage) {
        image.src = image.dataset.originalImage;
        delete image.dataset.originalImage;
      }
    }, true);
    const controls = document.createElement("div");
    controls.className = "launch-chooser-search";
    controls.innerHTML = `<label for="launchChooserSearch">Search ${kind}</label><div class="launch-chooser-search-row"><input id="launchChooserSearch" type="search" placeholder="Search ${kind}…" autocomplete="off" spellcheck="false"><button type="button" class="outline-btn" data-clear-search>Clear</button></div><p role="status" aria-live="polite" data-search-status></p>`;
    const catalog = kind === "frames" ? frames : scenes;
    const categories = [...new Set(catalog.map(item => chooserCategory(item, kind)))].sort();
    controls.insertAdjacentHTML("beforeend", '<label for="launchChooserCategory">Category</label><select id="launchChooserCategory"><option value="">All categories</option>' + categories.map(category => '<option>' + category + '</option>').join('') + '</select>');
    const category = controls.querySelector("select");
    options.before(controls);
    const input = controls.querySelector("input");
    const clear = controls.querySelector("[data-clear-search]");
    const status = controls.querySelector("[data-search-status]");
    const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("en");
    const cards = [...options.children].map(button => ({
      button,
      category: chooserCategory(catalog.find(item => item.id === (button.dataset.frameChoice || button.dataset.sceneChoice)), kind),
      text: normalize(button.querySelector("strong").textContent + " " + button.querySelector("small").textContent)
    }));
    const pageSize = 8;
    let page = Math.floor(Math.max(0, cards.findIndex(({button}) => button.getAttribute('aria-pressed') === 'true')) / pageSize);
    const pager = document.createElement('nav');
    pager.className = 'launch-chooser-pages';
    pager.setAttribute('aria-label', `${kind} pages`);
    options.after(pager);
    const filter = () => {
      const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
      const matches = cards.filter(card => (!category.value || card.category === category.value) && terms.every(term => card.text.includes(term)));
      const count = matches.length;
      const pages = Math.max(1, Math.ceil(count / pageSize));
      page = Math.min(page, pages - 1);
      cards.forEach(({button}) => { button.hidden = true; });
      matches.slice(page * pageSize, (page + 1) * pageSize).forEach(({button}) => {
        button.hidden = false;
        button.querySelectorAll('img[data-chooser-src]').forEach(image => {
          image.src = image.dataset.chooserSrc;
          image.removeAttribute('data-chooser-src');
        });
      });
      pager.hidden = !count;
      pager.innerHTML = `<button type="button" class="outline-btn" data-chooser-page="-1" ${page === 0 ? 'disabled' : ''}>Previous</button><span role="status">Page ${page + 1} of ${pages}</span><button type="button" class="outline-btn" data-chooser-page="1" ${page === pages - 1 ? 'disabled' : ''}>Next</button>`;
      clear.disabled = !input.value && !category.value;
      status.textContent = count ? `${count} of ${cards.length} ${kind}` : `No matching ${kind}. Try another search or clear it.`;
    };
    pager.addEventListener('click', event => {
      const button = event.target.closest('[data-chooser-page]');
      if (!button || button.disabled) return;
      page = Math.max(0, page + Number(button.dataset.chooserPage));
      filter();
      options.querySelector('button:not([hidden])')?.focus({preventScroll:true});
    });
    input.addEventListener("input", () => { page = 0; filter(); });
    category.addEventListener("change", () => { page = 0; filter(); });
    clear.addEventListener("click", () => { input.value = ""; category.value = ""; page = 0; filter(); input.focus(); });
    filter();
  }
  let guestMotion = true;
  let gearHideTimer;
  function scheduleGearHide(gear) {
    clearTimeout(gearHideTimer);
    gear.classList.remove("is-idle");
    gear.classList.add("is-recent");
    gearHideTimer = setTimeout(() => {
      if (!gear.isConnected || gear.getAttribute("aria-expanded") === "true" || gear.matches(":focus-visible")) return;
      gear.classList.remove("is-recent");
      gear.classList.add("is-idle");
      if (document.activeElement === gear) gear.blur();
    }, 3000);
  }
  function settleGear(keyboard) {
    const gear = document.getElementById("launchSceneSettings");
    if (!gear) return;
    gear.focus({ preventScroll: true });
    clearTimeout(gearHideTimer);
    if (keyboard) return; // Do not hide the control from a keyboard user.
    scheduleGearHide(gear);
  }
  const settings = session => ({
    id: session.authenticated && scenes.some(scene => scene.id === session.homeScene?.id) ? session.homeScene.id : "original",
    motion: session.authenticated ? session.homeScene?.motion !== false : guestMotion,
    frame: session.authenticated && frames.some(frame => frame.id === session.homeScene?.frame) ? session.homeScene.frame : "none"
  });
  function frameArt(id, deferred = false) {
    const frame = frames.find(item => item.id === id) || frames[0];
    if (frame.decorative) {
      const original = frame.artwork || `assets/scene-frame-${frame.id}-thin-v2.png`;
      const source = deferred
        ? `data-chooser-src="assets/chooser-previews/frames/${frame.id}.webp" data-original-image="${original}"`
        : `src="${original}"`;
      return `<span class="scene-frame-exterior" data-exterior-frame="${frame.id}" aria-hidden="true"><img class="scene-frame-artwork" ${source} alt="" decoding="async"></span>`;
    }
    return `<span class="scene-frame scene-frame-${frame.id}" data-scene-frame="${frame.id}" aria-hidden="true"><svg viewBox="0 0 320 320"><circle class="frame-track" cx="160" cy="160" r="153"/>${Array.from({ length: frame.id === "pearl" ? 48 : 12 }, (_, i) => {
      const angle = i * Math.PI * 2 / (frame.id === "pearl" ? 48 : 12);
      return `<circle class="frame-gem" cx="${160 + 153 * Math.cos(angle)}" cy="${160 + 153 * Math.sin(angle)}" r="${frame.id === "pearl" ? 5 : 2.5}"/>`;
    }).join("")}</svg></span>`;
  }
  function framedArtwork(scene, video, preview = true) {
    return `<div class="launch-scene-stage">${artwork(scene.id, scene.motion, video, preview)}${frameArt(scene.frame)}</div>`;
  }
  const disneyExpansionIds = new Set(["disney-imperial-palace","disney-toontown","disney-insect-meadow","disney-sugar-rush","disney-zootopia","disney-highland-castle","disney-casita","disney-element-city","disney-fireworks-castle","disney-galleon-harbor","disney-walle-wasteland","disney-adventure-falls"]);
  function globeSnow(count) {
    // Stable samples keep the preview and saved scene alike. Start every flake
    // at its own point in the water column, including on the very first frame.
    let seed = 24012;
    const sample = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const flakes = Array.from({ length: count }, (_, i) => {
      const x = 7 + sample() * 86;
      const halfHeight = Math.sqrt(44 ** 2 - (x - 50) ** 2);
      const top = 50 - halfHeight;
      const bed = Math.min(50 + halfHeight, 78 + sample() * 8);
      const span = bed - top;
      const depth = sample();
      const drift = (sample() - .5) * 15;
      const eddy = i % 6 === 0;
      const duration = span / (eddy ? 15 + sample() * 6 : 5 + depth * 8);
      const phase = sample();
      const path = eddy
        ? `M 0 ${span} C ${-drift*2} ${span*.72} ${drift*2} ${span*.78} ${drift} ${span*.47} S ${-drift} ${span*.18} 0 0`
        : `M 0 0 C ${drift} ${span*.16} ${-drift} ${span*.32} 0 ${span*.5} S ${drift} ${span*.83} ${-drift*.4} ${span}`;
      const radius = (.16 + depth ** 2 * .4).toFixed(2);
      return `<g transform="translate(${x.toFixed(2)} ${top.toFixed(2)})"><circle r="${radius}" style="offset-path:path('${path}');--duration:${duration.toFixed(2)}s;--delay:-${(phase*duration).toFixed(2)}s;--rest:${(phase*100).toFixed(2)}%;--alpha:${(.48+depth*.48).toFixed(2)}"/></g>`;
    });
    return '<svg class="snow-globe-flakes" viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+flakes.join('')+'</svg>';
  }
  function artwork(id, motion, video, preview = false) {
    const scene = scenes.find(item => item.id === id) || scenes[0];
    const paused = !motion || reduced.matches;
    const content = scene.image
      ? `<img class="launch-scene-image" src="${scene.image}" alt="${scene.name}" decoding="async">${scene.globeFlakes ? globeSnow(scene.globeFlakes) : `<span class="launch-scene-particles" aria-hidden="true">${Array.from({ length: 9 }, (_, index) => `<i style="--n:${index};--x:${9 + (index * 19) % 84}%;--y:${12 + (index * 23) % 72}%"></i>`).join("")}</span>`}${['disney-paris-rooftops','disney-halloween-town','disney-jungle-ruins','disney-haunted-mansion','disney-skull-lagoon','disney-radiator-springs','disney-river-valley'].includes(scene.id) ? '<span class="launch-scene-radiance" aria-hidden="true"></span>' : ''}`
      : `<video class="launch-scene-video" ${paused ? "" : "autoplay"} muted loop playsinline preload="metadata" aria-label="Mr. Nieves and Colt classroom video"><source ${preview ? "src" : "data-src"}="${video}?v=20260905-profile-optimized1" type="video/mp4"></video>`;
    const coins = scene.id === "pixel" ? `<span class="scene-coin-layer" aria-hidden="true">${[[56.6, 46.9, 2.3], [50.5, 53.1, 2.5], [53.3, 64.1, 3.1], [58.4, 71.9, 3.8]].map(([x, y, size], index) => `<span class="scene-pixel-coin" style="left:${x}%;top:${y}%;width:${size}%;--coin-delay:${index * -.45}s"><svg viewBox="0 0 12 16" shape-rendering="crispEdges"><path fill="#8d4000" d="M4 0h4v1h2v2h1v2h1v6h-1v2h-1v2H8v1H4v-1H2v-2H1v-2H0V5h1V3h1V1h2Z"/><path fill="#ffd12f" d="M4 1h4v1h2v3h1v6h-1v3H8v1H4v-1H2v-3H1V5h1V2h2Z"/><path fill="#ffef85" d="M4 2h3v1H4v10H3V4h1Z"/><path fill="#ed8b06" d="M8 3h1v10H7v1H5v-1h2V4h1Z"/><path fill="#ffef85" d="M5 4h1v7H5Z"/></svg></span>`).join("")}</span>` : "";
    const expansion = disneyExpansionIds.has(scene.id);
    const extraEffects = expansion ? '<span class="disney-extra-effects" aria-hidden="true"><b class="disney-light"></b><b class="disney-water"></b><b class="disney-detail"></b></span>' : '';
    const trackSun = scene.id === "minibike-track" ? '<span class="minibike-track-sun" aria-hidden="true"><b class="minibike-sun-glow"></b><b class="minibike-sun-rays"></b></span>' : '';
    const nuggetSteam = scene.id === 'chicken-nugget' ? '<span class="nugget-scene-steam" aria-hidden="true"><i></i><i></i><i></i></span>' : '';
    const needohSun = scene.id === "needoh" ? '<span class="needoh-sun" aria-hidden="true"><b class="needoh-sun-glow"></b><b class="needoh-sun-rays"></b></span>' : '';
    return `<div class="school-photo launch-scene scene-${scene.id}${expansion ? " scene-oct6" : ""}${paused ? " is-paused" : ""}" data-scene="${scene.id}" data-motion="${motion}">${content}${coins}${extraEffects}${trackSun}${needohSun}${nuggetSteam}</div>`;
  }
  function render(session, video, sessionReady = true) {
    // Do not create or fetch the default video before the saved account choice is known.
    if (!sessionReady) return `<section class="home-feature home-scene-feature" aria-busy="true"><div class="school-photo launch-scene scene-loading" role="status">Loading your scene…</div></section>`;
    const scene = settings(session);
    if ((scene.id !== 'original' || scene.frame !== 'none') && !stylesReady()) {
      if (!sceneStylesError) requestSceneStyles();
      return '<section class="home-feature home-scene-feature" aria-busy="'+(!sceneStylesError)+'"><div class="school-photo launch-scene scene-loading" role="status">'+(sceneStylesError ? 'Scene styles could not load. <button type="button" class="outline-btn" data-retry-scene-styles>Retry</button>' : 'Loading your scene…')+'</div></section>';
    }
    return `<section class="home-feature home-scene-feature">
      <div class="launch-scene-stage">${artwork(scene.id, scene.motion, video)}${frameArt(scene.frame)}
      <button type="button" id="launchSceneSettings" class="launch-scene-settings" aria-label="Scene settings" title="Scene settings" aria-expanded="false" aria-controls="launchSceneMenu" popovertarget="launchSceneMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3-.6 2.4-2 .9-2.2-.7-2 3.4 1.7 1.7v2.6L2.2 15l2 3.4 2.2-.7 2 .9L9 21h4l.6-2.4 2-.9 2.2.7 2-3.4-1.7-1.7v-2.6L19.8 9l-2-3.4-2.2.7-2-.9L13 3Z"/><circle cx="11" cy="12" r="3"/></svg></button>
      </div><div id="launchSceneMenu" class="launch-scene-controls" popover="auto" aria-label="Scene settings">
        ${session.authenticated ? '<button type="button" id="chooseLaunchScene">Choose scene</button>' : ""}
        ${session.authenticated ? '<button type="button" id="chooseLaunchFrame">Choose frame</button>' : ""}
        <button type="button" id="toggleLaunchScene" aria-pressed="${!scene.motion}">${reduced.matches ? "Motion reduced" : scene.motion ? "Pause scene" : "Resume scene"}</button>
      </div><span id="launchSceneStatus" class="launch-scene-status" role="status"></span>
    </section>`;
  }
  async function save(value) {
    const response = await fetch("/api/home-scene", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(value) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save your scene. Please try again.");
    return result.session;
  }
  function attach(session, video, onSave) {
    // Clean up only dialogs owned by scenes. Shelf/profile pickers share the
    // visual class and must survive another component's render/attach cycle.
    document.querySelectorAll('dialog[aria-labelledby="launchSceneTitle"], dialog[aria-labelledby="launchFrameTitle"]').forEach(dialog => dialog.remove());
    const toggle = document.getElementById("toggleLaunchScene");
    if (!toggle) return;
    const gear = document.getElementById("launchSceneSettings");
    const menu = document.getElementById("launchSceneMenu");
    clearTimeout(gearHideTimer);
    const revealGear = () => scheduleGearHide(gear);
    gear.closest(".launch-scene-stage").addEventListener("pointermove", revealGear);
    gear.closest(".launch-scene-stage").addEventListener("pointerdown", revealGear);
    gear.closest(".launch-scene-stage").addEventListener("pointerleave", () => {
      if (gear.getAttribute("aria-expanded") === "true" || gear.matches(":focus-visible")) return;
      clearTimeout(gearHideTimer);
      gear.classList.remove("is-recent");
      gear.classList.add("is-idle");
      if (document.activeElement === gear) gear.blur();
    });
    gear.addEventListener("focus", revealGear);
    menu.addEventListener("beforetoggle", event => {
      if (event.newState === "open") {
        clearTimeout(gearHideTimer);
        gear.classList.remove("is-idle", "is-recent");
        const rect = gear.getBoundingClientRect();
        menu.style.left = `${Math.max(8, Math.min(rect.right - 190, window.innerWidth - 198))}px`;
        menu.style.top = `${Math.max(8, Math.min(rect.top - 154, window.innerHeight - 162))}px`;
      }
      gear.setAttribute("aria-expanded", String(event.newState === "open"));
    });
    toggle.disabled = reduced.matches;
    toggle.addEventListener("click", async () => {
      menu.hidePopover();
      gear.focus();
      const next = settings(session);
      next.motion = !next.motion;
      toggle.disabled = true;
      const status = document.getElementById("launchSceneStatus");
      try {
        if (session.authenticated) onSave(await save(next));
        else {
          guestMotion = next.motion;
          const root = document.querySelector(".home-scene-feature");
          root.outerHTML = render(session, video);
          attach(session, video, onSave);
          const player = document.querySelector('.home-scene-feature video');
          if (player) { player.querySelector('source').src = `${video}?v=20260905-profile-optimized1`; player.load(); }
        }
        document.getElementById("launchSceneSettings")?.focus();
      } catch (error) { status.textContent = error.message; toggle.disabled = reduced.matches; }
    });
    document.getElementById("chooseLaunchScene")?.addEventListener("click", async event => {
      const openingButton = event.currentTarget;
      try { await ensureSceneStyles(); } catch (error) { document.getElementById("launchSceneStatus").textContent = error.message; return; }
      if (!openingButton.isConnected) return;
      menu.hidePopover();
      const draft = settings(session);
      const dialog = document.createElement("dialog");
      dialog.className = "launch-scene-dialog";
      dialog.setAttribute("aria-labelledby", "launchSceneTitle");
      dialog.innerHTML = `<div class="launch-scene-dialog-heading"><div><span class="feature-kicker">Your own little world</span><h2 id="launchSceneTitle">Choose your Launchpad scene</h2></div><button type="button" class="outline-btn" data-scene-close aria-label="Close scene chooser">✕</button></div>
        <p>Only your homepage changes. Your profile picture and classmates’ pages stay the same.</p>
        <div id="launchScenePreview">${framedArtwork(draft, video)}</div>
        <div class="launch-scene-options">${alphabetically(scenes).map(scene => `<button type="button" data-scene-choice="${scene.id}" aria-pressed="${draft.id === scene.id}">${scene.image ? `${scene.id.startsWith("disney-") ? '<span class="disney-scene-thumbnail">' : ''}<img data-chooser-src="assets/chooser-previews/scenes/${scene.id}.webp" data-original-image="${scene.image}" alt="" loading="lazy" decoding="async">${scene.id.startsWith("disney-") ? '</span>' : ''}` : '<span class="scene-original-thumb" aria-hidden="true">▶</span>'}<strong>${scene.name}</strong><small>${scene.description}</small></button>`).join("")}</div>
        <label class="launch-scene-motion"><input type="checkbox" id="launchSceneMotion" ${draft.motion ? "checked" : ""}> Gentle effects (or original video playback)</label>
        <p class="launch-scene-hint">Scene artwork stays still; only the silent effects move inside the circle. Reduced-motion preferences are always respected.</p>
        <p id="launchSceneSaveStatus" role="status"></p><div class="launch-scene-dialog-actions"><button type="button" class="outline-btn" data-scene-close>Cancel</button><button type="button" class="primary-btn" id="saveLaunchScene">Save Scene</button></div>`;
      document.body.append(dialog);
      const close = () => { dialog.close(); dialog.remove(); document.getElementById("launchSceneSettings")?.focus(); };
      dialog.querySelectorAll("[data-scene-close]").forEach(button => button.addEventListener("click", close));
      dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
      const refreshPreview = () => { dialog.querySelector("#launchScenePreview").innerHTML = framedArtwork(draft, video); };
      dialog.querySelectorAll("[data-scene-choice]").forEach(button => button.addEventListener("click", () => {
        draft.id = button.dataset.sceneChoice;
        dialog.querySelectorAll("[data-scene-choice]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        refreshPreview();
      }));
      dialog.querySelector("#launchSceneMotion").addEventListener("change", event => { draft.motion = event.target.checked; refreshPreview(); });
      attachChooserSearch(dialog, "scenes");
      dialog.querySelector("#saveLaunchScene").addEventListener("click", async event => {
        const keyboard = event.detail === 0;
        const button = dialog.querySelector("#saveLaunchScene");
        button.disabled = true;
        dialog.querySelector("#launchSceneSaveStatus").textContent = "Saving your scene…";
        try { const updated = await save(draft); close(); onSave(updated); settleGear(keyboard); }
        catch (error) { dialog.querySelector("#launchSceneSaveStatus").textContent = error.message; button.disabled = false; }
      });
      dialog.showModal();
    });
    document.getElementById("chooseLaunchFrame")?.addEventListener("click", async event => {
      const openingButton = event.currentTarget;
      try { await ensureSceneStyles(); } catch (error) { document.getElementById("launchSceneStatus").textContent = error.message; return; }
      if (!openingButton.isConnected) return;
      menu.hidePopover();
      const draft = settings(session);
      const dialog = document.createElement("dialog");
      dialog.className = "launch-scene-dialog launch-frame-dialog";
      dialog.setAttribute("aria-labelledby", "launchFrameTitle");
      const image = scenes.find(scene => scene.id === draft.id)?.image;
      dialog.innerHTML = `<div class="launch-scene-dialog-heading"><div><span class="feature-kicker">Make it yours</span><h2 id="launchFrameTitle">Choose your scene frame</h2></div><button type="button" class="outline-btn" data-frame-close aria-label="Close frame chooser">✕</button></div>
        <p>Every frame fits every scene. Your scene, effects, and small profile-picture frame stay unchanged.</p>
        <div id="launchScenePreview">${framedArtwork(draft, video)}</div>
        <div class="launch-scene-options launch-frame-options">${alphabetically(frames).map(frame => `<button type="button" data-frame-choice="${frame.id}" aria-pressed="${draft.frame === frame.id}"><span class="frame-swatch">${image ? `<span class="frame-scene-thumbnail${draft.id.startsWith('disney-') ? ' disney-scene-thumbnail' : ''}" data-scene-choice="${draft.id}"><img data-chooser-src="assets/chooser-previews/scenes/${draft.id}.webp" data-original-image="${image}" alt="" decoding="async"></span>` : '<span class="scene-original-thumb" aria-hidden="true">▶</span>'}${frameArt(frame.id, true)}</span><strong>${frame.name}</strong><small>${frame.description}</small></button>`).join("")}</div>
        <p id="launchFrameSaveStatus" role="status"></p><div class="launch-scene-dialog-actions"><button type="button" class="outline-btn" data-frame-close>Cancel</button><button type="button" class="primary-btn" id="saveLaunchFrame">Save frame</button></div>`;
      document.body.append(dialog);
      const close = () => { dialog.close(); dialog.remove(); document.getElementById("launchSceneSettings")?.focus(); };
      dialog.querySelectorAll("[data-frame-close]").forEach(button => button.addEventListener("click", close));
      dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
      dialog.querySelectorAll("[data-frame-choice]").forEach(button => button.addEventListener("click", () => {
        draft.frame = button.dataset.frameChoice;
        dialog.querySelectorAll("[data-frame-choice]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        dialog.querySelector("#launchScenePreview").innerHTML = framedArtwork(draft, video);
      }));
      dialog.querySelector("#saveLaunchFrame").addEventListener("click", async event => {
        const keyboard = event.detail === 0;
        event.currentTarget.disabled = true;
        dialog.querySelector("#launchFrameSaveStatus").textContent = "Saving your frame…";
        try { const updated = await save(draft); close(); onSave(updated); settleGear(keyboard); }
        catch (error) { dialog.querySelector("#launchFrameSaveStatus").textContent = error.message; dialog.querySelector("#saveLaunchFrame").disabled = false; }
      });
      attachChooserSearch(dialog, "frames");
      dialog.showModal();
    });
  }
  reduced.addEventListener("change", () => {
    document.querySelectorAll(".launch-scene").forEach(element => {
      const paused = reduced.matches || element.dataset.motion === "false";
      element.classList.toggle("is-paused", paused);
      const video = element.querySelector("video");
      if (video) { video.autoplay = !paused; if (paused) video.pause(); else video.play().catch(() => {}); }
    });
    const button = document.getElementById("toggleLaunchScene");
    if (button) { button.disabled = reduced.matches; button.textContent = reduced.matches ? "Motion reduced" : button.getAttribute("aria-pressed") === "true" ? "Resume scene" : "Pause scene"; }
  });
  window.LaunchpadScenes = { render, attach };
})();
