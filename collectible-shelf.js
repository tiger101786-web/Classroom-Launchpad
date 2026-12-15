(function (root) {
  'use strict';
  const themes = [
    {id:'blue-lock',name:'Anime • Blue Lock'},
    {id:'bleach',name:'Anime • Bleach Soul Society'},
    {id:'pokemon',name:'Pokémon • Poké Ball'},
    {id:'needoh',name:'NeeDoh Nice Cube'},
    {id:'audubon-zoo',name:'Audubon Zoo'},
    {id:'demon-slayer-wisteria',name:'Anime • Demon Slayer Wisteria'},
    {id:'squishy-dumplings',name:'Squishy Dumpling'},
    {id:'chicken-nuggets',name:'Chicken Nuggets'},
    {id:'disney-castle',name:'Disney Storybook Castle'},
    {id:'stars-stripes',name:'Stars & Stripes'},
    {id:'angel-wings',name:'Angel Wings'},
    {id:'wild-west',name:'Wild West'},
    {id:'egyptian-gold',name:'Egyptian Gold'},
    {id:'jungle-ruins',name:'Jungle Ruins'},
    {id:'tropical-paradise',name:'Tropical Paradise'},
    {id:'ice-cream-parlor',name:'Ice Cream Parlor'},
    {id:'music-hall',name:'Music Hall'},
    {id:'comic-hero',name:'Comic Hero'},
    {id:'strawberry-garden',name:'Strawberry Garden'},
    {id:'crimson',name:'Crimson Original'},
    {id:'christian',name:'Christian Grace'},
    {id:'dinosaur-dig',name:"Dinosaur Dig"},
    {id:'wizard-library',name:"Wizard’s Library"},
    {id:'candy-kingdom',name:"Candy Kingdom"},
    {id:'storm-fortress',name:"Storm Fortress"},
    {id:'stained-glass',name:"Stained Glass"},
    {id:'clockwork-observatory',name:"Clockwork Observatory"},
    {id:'bamboo-panda',name:"Bamboo Panda"},
    {id:'racing-garage',name:"Racing Garage"},
    {id:'firefly-bayou',name:"Firefly Bayou"},
    {id:'origami-garden',name:"Origami Garden"},
    {id:'anime-spirit',name:'Hokage Mountain'},
    {id:'aurora',name:'Arctic Aurora'},
    {id:'honeybee',name:'Honeybee Garden'},
    {id:'volcanic',name:'Volcanic Forge'},
    {id:'amethyst',name:'Amethyst Crystal'},
    {id:'temple',name:'Ancient Temple'},
    {id:'art-deco',name:'Art Deco'},
    {id:'celestial',name:'Celestial Night'},
    {id:'blossom',name:'Cherry Blossom'},
    {id:'autumn',name:'Copper Autumn'},
    {id:'crimson-bastion',name:'Crimson Bastion'},
    {id:'crimson-spire',name:'Crimson Spire'},
    {id:'cyber',name:'Cyber Circuit'},
    {id:'desert',name:'Desert Sunset'},
    {id:'dragon',name:'Dragon Obsidian'},
    {id:'forest',name:'Enchanted Forest'},
    {id:'ice',name:'Frost Crystal'},
    {id:'cathedral',name:'Gothic Cathedral'},
    {id:'halloween',name:'Halloween Glow'},
    {id:'mardi-gras',name:'Mardi Gras'},
    {id:'ocean',name:'Ocean Pearl'},
    {id:'peacock',name:'Peacock Palace'},
    {id:'pirate',name:'Pirate Cove'},
    {id:'porcelain',name:'Porcelain Garden'},
    {id:'royal',name:'Royal Gold'},
    {id:'sakura-moon',name:'Sakura Moon'},
    {id:'steampunk',name:'Steampunk Brass'},
    {id:'reindeer-stable',name:'Christmas • Reindeer Stable'},
    {id:'clockwork-toyshop',name:'Christmas • Clockwork Toyshop'},
    {id:'polar-express',name:'Christmas • North Pole Express'},
    {id:'gingerbread-bakery',name:'Christmas • Gingerbread Bakery'},
    {id:'holiday',name:'Winter Holiday'}
  ];
  const themeIds = new Set(themes.map(theme => theme.id));
  // IDs and row order are stable: each row maps to the six-column artwork atlas.
  const rows = [
    ['Sports', ['trophy','Gold Trophy'], ['basketball','Basketball'], ['soccer','Soccer Ball'], ['baseball','Baseball & Glove'], ['helmet','Colt Football Helmet'], ['tanjiro','Tanjiro Bust']],
    ['Space', ['astronaut','Astronaut'], ['rocket','Rocket'], ['planet','Ringed Planet'], ['ufo','UFO'], ['alien','Friendly Alien'], ['moon','Moon Globe']],
    ['Creatures & Colt Pride', ['dragon','Baby Dragon'], ['dinosaur','Dinosaur'], ['owl','Owl'], ['turtle','Sea Turtle'], ['horse','Colt Horse'], ['horseshoe','Golden Horseshoe']],
    ['Technology', ['robot','Robot'], ['computer','Retro Computer'], ['controller','Game Controller'], ['arcade','Arcade Cabinet'], ['camera','Camera'], ['headphones','Headphones']],
    ['Nature', ['crystal','Amethyst Crystal'], ['bonsai','Bonsai Tree'], ['cactus','Cactus'], ['sunflower','Sunflower'], ['shell','Seashell'], ['butterfly','Butterfly Dome']],
    ['Culture, Faith & Books', ['mask','Mardi Gras Mask'], ['fleur','Fleur-de-lis'], ['crawfish','Crawfish'], ['church','Little Church'], ['cross','Golden Cross'], ['books','Book Stack']],
    ['Anime', ['all-might','All Might Statue'], ['naruto','Naruto Sage Mode Bust'], ['goku','Goku Statue'], ['pikachu','Pikachu'], ['eevee','Eevee'], ['nezuko','Nezuko Statue'], ['luffy','Luffy Bust'], ['sailor-moon','Sailor Moon Figurine'], ['rumi','Rumi Statue']],
    ['Display Pieces', ['crystal-dragon','Crystal Dragon'], ['moon-astronaut','Moon Astronaut'], ['ship-bottle','Ship in a Bottle'], ['knight-helmet','Knight Helmet'], ['streetcar','New Orleans Streetcar'], ['saxophone','Jazz Saxophone'], ['pinball','Pinball Machine'], ['snow-globe','Mountain Snow Globe'], ['owl-books','Spellbook Owl']],
    ['Music', ['trumpet','Golden Trumpet']],
    ['Shelf Decorations', ['ceramic-fox','Ceramic Fox'], ['succulent','Succulent Pot'], ['hourglass','Brass Hourglass'], ['mantel-clock','Vintage Mantel Clock']],
    ['Science', ['microscope','Microscope'], ['telescope','Brass Telescope'], ['dna','DNA Model'], ['atom','Atom Sculpture'], ['earth-globe','Antique Earth Globe']],
    ['Travel & Adventure', ['hot-air-balloon','Hot Air Balloon'], ['compass','Nautical Compass'], ['lighthouse','Lighthouse'], ['biplane','Vintage Biplane'], ['steam-train','Steam Locomotive']],
    ['Fantasy & Treats', ['treasure-chest','Treasure Chest'], ['phoenix','Phoenix Statue'], ['potion','Enchanted Potion'], ['beignets','Beignet Plate'], ['cupcake','Rose Cupcake']],
    ['Little Animals', ['red-panda','Red Panda Figurine'], ['penguin','Penguin Figurine'], ['axolotl','Axolotl Figurine'], ['hedgehog','Hedgehog Figurine'], ['lucky-cat','Lucky Cat']],
    ['Cozy Keepsakes', ['terrarium','Glass Terrarium'], ['mushroom-house','Mushroom Cottage'], ['lantern','Mini Lantern'], ['music-box','Ballerina Music Box'], ['teacup','Floral Teacup']],
    ['Curios & Ornaments', ['rubber-duck','Rubber Duck'], ['origami-crane','Origami Crane'], ['ammonite','Ammonite Fossil'], ['geode','Blue Geode'], ['message-bottle','Message in a Bottle'], ['jewelry-box','Jeweled Trinket Box'], ['pumpkin-lantern','Pumpkin Lantern'], ['daisy-vase','Daisy Vase'], ['sandcastle','Sandcastle Keepsake']]
  ];
  rows.push(
    ['Disney', ['enchanted-rose','Enchanted Rose']],
    ['Christian Faith', ["open-bible","Open Bible"], ["praying-hands","Praying Hands"], ["peace-dove","Dove of Peace"], ["holy-family","Holy Family Nativity"], ["good-shepherd","Jesus Good Shepherd"]],
    ['Squishy Toys', ['squishy-pink','Pink Squishy Dumpling'], ['squishy-blue','Blue Squishy Dumpling'], ['squishy-gold','Gold Squishy Dumpling']],
    ['Animal Friends', ['highland-cow','Highland Cow Statue']],
    ['Anime', ['itachi','Itachi Uchiha Bust']],
    ['Anime', ['sasuke','Sasuke Uchiha Bust'], ['madara','Madara Uchiha Bust'], ['kakashi','Kakashi Hatake Bust'], ['sakura','Sakura Haruno Bust']],
    ['Anime', ['muzan','Muzan Kibutsuji Bust'], ['rengoku','Kyojuro Rengoku Bust'], ['mitsuri','Mitsuri Kanroji Bust'], ['muichiro','Muichiro Tokito Bust']],
    ['Anime', ['anya','Anya Forger Statue'], ['frieren','Frieren Statue'], ['gojo','Satoru Gojo Bust']],
    ['Character Collectibles', ['peppa','Peppa Pig Statue']],
    ['Character Collectibles', ['bluey','Bluey Statue'], ['sonic','Sonic Statue'], ['hello-kitty','Hello Kitty Statue']],
    ["Fall & Halloween",["harvest-gnome","Harvest Gnome"],["scarecrow","Scarecrow Figurine"],["acorn-house","Acorn Cottage"],["apple-basket","Apple Harvest Basket"],["pumpkin-pie","Pumpkin Pie Keepsake"],["friendly-ghost","Friendly Ghost"],["witch-cat","Witch Cat Figurine"],["candy-cauldron","Candy Cauldron"],["haunted-cottage","Haunted Cottage"],["bat-figurine","Little Bat Figurine"]],
    ["Animal Friends",["capybara","Capybara Figurine"],["otter","Otter Figurine"],["frog-prince","Frog Prince"],["sleeping-cat","Sleeping Cat"],["hummingbird","Hummingbird Sculpture"]],
    ["Miniature Treasures",["gumball-machine","Mini Gumball Machine"],["retro-radio","Mini Retro Radio"],["typewriter","Mini Typewriter"],["lava-lamp","Mini Lava Lamp"],["rotary-phone","Mini Rotary Phone"]],
    ["Tiny Wonders",["seahorse","Seahorse Sculpture"],["kraken","Tiny Kraken"],["unicorn","Unicorn Figurine"],["wizard-hat","Wizard Hat Keepsake"],["dragon-egg","Dragon Egg"]],
    ["Sweet & Playful",["macaron-tower","Macaron Tower"],["honey-pot","Honey Pot"],["rubiks-cube","Puzzle Cube"],["nesting-doll","Nesting Doll"],["paperweight","Galaxy Paperweight"]],
    ["Woodland Companions",["sloth","Sloth Figurine"],["koala","Koala Figurine"],["dachshund","Dachshund Figurine"],["raccoon","Raccoon Figurine"],["flamingo","Flamingo Figurine"],["chameleon","Chameleon Figurine"]],
    ["Vintage Miniatures",["jukebox","Mini Jukebox"],["sewing-machine","Mini Sewing Machine"],["gramophone","Mini Gramophone"],["vintage-tv","Mini Television"]],
    ["Artful Keepsakes",["carousel-horse","Carousel Horse"],["koi","Koi Sculpture"],["lotus-bowl","Lotus Trinket Bowl"],["chess-knight","Chess Knight"],["ornate-key","Ornate Key Keepsake"]],
    ["Little Delights",["coffee-grinder","Mini Coffee Grinder"],["ramen-bowl","Ramen Bowl Keepsake"],["sushi-plate","Sushi Plate Keepsake"],["windmill","Dutch Windmill"]],
  );
  rows.push(['New Orleans', ['nola-snowball','New Orleans Snowball'], ['nola-king-cake','Mardi Gras King Cake'], ['nola-second-line','Second-Line Umbrella'], ['nola-pelican','Louisiana Pelican']]);
  rows.push(['Character Collectibles', ['bingo','Bingo Statue'], ['chilli','Chilli (Bluey Mom) Statue'], ['bandit','Bandit (Bluey Dad) Statue']]);
  rows.push(['Character Collectibles', ['labubu-cream','Cream Labubu'], ['labubu-pink','Pink Labubu'], ['labubu-sage','Sage Green Labubu']]);
  rows.push(['USA Patriotic', ['usa-eagle','Bald Eagle Statue'], ['usa-liberty','Statue of Liberty'], ['usa-bell','Liberty Bell'], ['usa-top-hat','Stars & Stripes Top Hat']]);
  rows.push(['Christian Faith', ['archangel-michael','Archangel Michael Statue'], ['archangel-gabriel','Archangel Gabriel Statue']]);
  rows.push(['USA Patriotic', ['uncle-sam','Uncle Sam Statue']]);
  rows.push(['Anime', ['sukuna','Ryomen Sukuna Bust'], ['midoriya','Izuku Midoriya (Deku) Bust']]);
  rows.push(['Anime', ['asta','Asta Bust'], ['zoro','Roronoa Zoro Bust'], ['sung-jin-woo','Sung Jin-woo Bust']]);
  rows.push(['Display Pieces', ['six-seven','67 Hands Statue']]);
  rows.push(['Disney', ['disney-snow-white-bust','Snow White Bust'], ['disney-ariel-bust','Ariel Bust'], ['disney-tiana-bust','Tiana Bust'], ['disney-cinderella-bust','Cinderella Bust'], ['disney-rapunzel-bust','Rapunzel Bust'], ['disney-belle-bust','Belle Bust'], ['disney-anna-bust','Anna Bust'], ['disney-jasmine-bust','Jasmine Bust'], ['disney-mulan-bust','Mulan Bust'], ['disney-aurora-bust','Aurora Bust']]);
  rows.push(['Pokémon', ['pokemon-mew-statue','Mew Statue'], ['pokemon-mimikyu-statue','Mimikyu Statue'], ['pokemon-umbreon-statue','Umbreon Statue'], ['pokemon-snorlax-statue','Snorlax Statue'], ['pokemon-lucario-statue','Lucario Statue'], ['pokemon-gardevoir-statue','Gardevoir Statue'], ['pokemon-dragonite-statue','Dragonite Statue'], ['pokemon-rayquaza-statue','Rayquaza Statue'], ['pokemon-mewtwo-statue','Mewtwo Statue'], ['pokemon-garchomp-statue','Garchomp Statue'], ['pokemon-arcanine-statue','Arcanine Statue'], ['pokemon-squirtle-statue','Squirtle Statue'], ['pokemon-gengar-statue','Gengar Statue'], ['pokemon-bulbasaur-statue','Bulbasaur Statue'], ['pokemon-charizard-statue','Charizard Statue'], ['pokemon-charmander-statue','Charmander Statue'], ['pokemon-gyarados-statue','Gyarados Statue']]);

  rows.push(['JDM Model Cars', ['jdm-purple-green-supra','Purple & Green Supra'], ['jdm-anime-supra','Purple Anime Supra'], ['jdm-red-skyline','Red LBWK Skyline'], ['jdm-blue-skyline','Blue Skyline GT-R'], ['jdm-black-red-nsx','Black & Red NSX'], ['jdm-neon-gtr','Neon Anime GT-R']]);
  rows.push(['Animal Friends', ['highland-pumpkin','Highland Cow Pumpkin Glow'], ['highland-sunflower-bow','Highland Cow Sunflower Bow'], ['highland-sunflower-bouquet','Highland Cow Sunflower Bouquet'], ['highland-lavender-basket','Highland Cow Lavender Basket'], ['highland-lavender-bow','Highland Cow Lavender Bow']]);
  rows.push(['Disney', ['disney-elsa-bust','Elsa Bust'], ['disney-maleficent-bust','Maleficent Bust'], ['disney-evil-queen-bust','Evil Queen Bust'], ['disney-ursula-bust','Ursula Bust'], ['disney-jafar-bust','Jafar Bust'], ['disney-hans-bust','Hans Bust'], ['disney-gaston-bust','Gaston Bust'], ['disney-aladdin-bust','Aladdin Bust'], ['disney-beast-bust','Beast Bust'], ['disney-hercules-bust','Hercules Bust'], ['disney-kristoff-bust','Kristoff Bust']]);
  rows.push(['Disney', ['disney-prince-eric-bust','Prince Eric Bust'], ['disney-pocahontas-bust','Pocahontas Bust'], ['disney-genie-bust','Genie Bust']]);
  rows.push(['Superheroes', ['superhero-winter-soldier-bust','Winter Soldier Bust'], ['superhero-iron-man-bust','Iron Man Bust'], ['superhero-black-widow-bust','Black Widow Bust'], ['superhero-captain-america-bust','Captain America Bust'], ['superhero-juggernaut-bust','Juggernaut Bust'], ['superhero-sabretooth-bust','Sabretooth Bust'], ['superhero-spider-man-bust','Spider-Man Bust'], ['superhero-wolverine-bust','Wolverine Bust'], ['superhero-loki-bust','Loki Bust'], ['superhero-hulk-bust','Hulk Bust'], ['superhero-thor-bust','Thor Bust']]);
  rows.push(['Music', ['michael-jackson-blue-bust','Michael Jackson Blue Base Bust'], ['michael-jackson-gold-bust','Michael Jackson Gold Base Bust']]);
  rows.push(['Music', ['music-pop-singer-statue','Pop Singer Guitar Statue']]);
  rows.push(['Anime', ['anime-ichigo-statue','Bleach • Ichigo Statue']]);
  rows.push(['Anime', ['anime-luck-voltia-statue','Luck Voltia Statue'], ['anime-megumi-statue','Megumi Fushiguro Statue']]);
  rows.push(['Pokémon', ["pokemon-meowth-statue","Meowth Statue"], ["pokemon-tyranitar-statue","Tyranitar Statue"], ["pokemon-blastoise-statue","Blastoise Statue"], ["pokemon-vileplume-statue","Vileplume Statue"], ["pokemon-poliwrath-statue","Poliwrath Statue"]]);
  rows.push(['Anime', ["anime-mikasa-statue","Mikasa Ackerman Statue"], ["anime-armored-titan-statue","Armored Titan Statue"], ["anime-attack-titan-statue","Attack Titan Statue"], ["anime-eren-statue","Eren Yeager Statue"], ["anime-colossal-titan-statue","Colossal Titan Statue"]]);
  rows.push(['Anime', ["anime-akaza-statue","Akaza Statue"], ["anime-zenitsu-statue","Zenitsu Agatsuma Statue"], ["anime-shinobu-statue","Shinobu Kocho Statue"], ["anime-tanjiro-statue","Tanjiro Kamado Statue"], ["anime-inosuke-statue","Inosuke Hashibira Statue"], ["anime-giyu-statue","Giyu Tomioka Statue"]]);
  rows.push(['Pokémon', ["pokemon-espeon-statue","Espeon Statue"], ["pokemon-arceus-statue","Arceus Statue"], ["pokemon-machamp-statue","Machamp Statue"], ["pokemon-ninetales-statue","Ninetales Statue"]]);
  rows.push(['Anime', ["anime-kirishima-statue","Eijiro Kirishima Statue"], ["anime-bakugo-statue","Katsuki Bakugo Statue"], ["anime-iida-statue","Tenya Iida Statue"], ["anime-uraraka-statue","Ochaco Uraraka Statue"], ["anime-tsuyu-statue","Tsuyu Asui Statue"], ["anime-todoroki-statue","Shoto Todoroki Statue"], ["anime-kaminari-statue","Denki Kaminari Statue"], ["anime-toga-statue","Himiko Toga Statue"]]);
  rows.push(['Anime', ["anime-pain-statue","Pain Statue"], ["anime-levi-statue","Levi Ackerman Statue"], ["anime-guts-statue","Guts Statue"], ["anime-orochimaru-statue","Orochimaru Statue"], ["anime-light-yagami-statue","Light Yagami Statue"], ["anime-naruto-six-paths-statue","Naruto Six Paths Statue"], ["anime-sasuke-susanoo-statue","Sasuke Susanoo Statue"], ["anime-naruto-kurama-statue","Naruto & Kurama Statue"]]);
  rows.push(['Anime', ["anime-gon-statue","Gon Freecss Statue"], ["anime-hinata-statue","Shoyo Hinata Statue"], ["anime-obanai-statue","Obanai Iguro Statue"], ["anime-tengen-statue","Tengen Uzui Statue"], ["anime-isagi-statue","Blue Lock • Yoichi Isagi Statue"], ["anime-gray-statue","Yuno Grinberryall Statue"], ["anime-nobara-statue","Nobara Kugisaki Statue"], ["anime-kirito-statue","Kirito Statue"], ["anime-natsu-statue","Natsu Dragneel Statue"], ["anime-gyomei-statue","Gyomei Himejima Statue"], ["anime-sanemi-statue","Sanemi Shinazugawa Statue"]]);
  rows.push(['Character Collectibles', ['peace-sign-girl','Peace Sign Girl Statue'], ['verity-statue','Verity Statue'], ['toy-story-buzz','Buzz Lightyear Statue'], ['toy-story-rex','Rex Statue'], ['toy-story-woody','Woody Statue']]);
  rows.push(['Anime', ['anime-asuna-knight-bust','Asuna Knight Bust']]);
  rows.push(['Squishy Toys', ['nee-doh-stack-statue','Nee Doh Stack Statue']]);
  rows.push(['Disney', ['disney-lilo-stitch-statue','Lilo & Stitch Surfing Statue'], ['disney-moana-statue','Moana Statue']]);
  rows.push(['Superheroes', ['superhero-captain-marvel-statue','Captain Marvel Statue'], ['superhero-black-panther-statue','Black Panther Statue'], ['superhero-batman-statue','Batman Statue'], ['superhero-thanos-statue','Thanos Statue'], ['superhero-wonder-woman-statue','Wonder Woman Statue'], ['superhero-green-lantern-statue','Green Lantern Statue'], ['superhero-flash-statue','The Flash Statue'], ['superhero-superman-statue','Superman Statue'], ['superhero-hawkeye-statue','Hawkeye Statue'], ['superhero-deadpool-statue','Deadpool Statue']]);
  rows.push(['Disney', ['disney-camp-rock-statue','Camp Rock Statue']]);
  rows.push(['Pokémon', ['pokemon-lugia-statue','Lugia Statue'], ['pokemon-ash-statue','Ash Ketchum Statue'], ['pokemon-ho-oh-statue','Ho-Oh Statue'], ['pokemon-jigglypuff-statue','Jigglypuff Statue'], ['pokemon-groudon-statue','Groudon Statue'], ['pokemon-entei-statue','Entei Statue']]);
  rows.push(['Superheroes', ["superhero-harley-quinn-statue","Harley Quinn Statue"], ["superhero-joker-statue","Joker Statue"]]);
  rows.push(['Nintendo', ["luigi-statue","Luigi Statue"], ["mario-statue","Mario Statue"]]);
  rows.push(['Disney', ["merida-statue","Merida Statue"], ["simba-statue","Simba Statue"]]);
  rows.push(['Nintendo', ['nintendo-bowser-statue','Bowser Statue'], ['nintendo-link-statue','Link Statue'], ['nintendo-peach-statue','Princess Peach Statue'], ['nintendo-yoshi-statue','Yoshi Statue'], ['nintendo-zelda-statue','Princess Zelda Statue']]);
  rows.push(['Nintendo', ['nintendo-fox-statue','Fox McCloud Statue'], ['nintendo-samus-statue','Samus Aran Statue']]);
  rows.push(['Music', ['music-prince-purple-bust','Prince Purple Suit Bust'], ['music-prince-purple-rain','Prince Purple Rain Guitar Statue']]);
  rows.push(['Squishy Toys', ['squishy-butter-stack','Squishy Butter Stack']]);
  rows.push(['Disney', ['disney-mirabel-bust','Mirabel Bust'], ['disney-dumbo-statue','Dumbo Statue'], ['disney-mickey-wave-statue','Mickey Mouse Waving Statue'], ['disney-mickey-minnie-statue','Mickey & Minnie Statue'], ['disney-joy-statue','Joy Statue'], ['disney-oogie-boogie-bust','Oogie Boogie Bust'], ['disney-sally-bust','Sally Bust'], ['disney-jack-skellington-bust','Jack Skellington Pumpkin Bust'], ['disney-scar-bust','Scar Bust'], ['disney-remy-statue','Remy Chef Statue'], ['disney-miguel-statue','Miguel Guitar Statue'], ['disney-ember-wade-statue','Ember & Wade Statue'], ['disney-jack-sally-zero-statue','Jack, Sally & Zero Statue'], ['disney-bruno-bust','Bruno Bust']]);
  rows.push(['Anime', ['anime-doma-bust','Doma Bust']]);
  rows.push(['Disney', ['disney-mufasa-bust','Mufasa Bust']]);
  rows.push(['Anime', ['anime-kaigaku-bust','Kaigaku Bust'], ['anime-chainsaw-man-statue','Chainsaw Man Statue'], ['anime-gyokko-statue','Gyokko Statue']]);
  rows.push(['Disney', ['disney-dr-facilier-statue','Dr. Facilier Bust'], ['disney-hades-bust','Hades Bust']]);
  rows.push(['Minibikes', ['minibike-pink-statue','Blue Flame Minibike Statue'], ['minibike-rust-statue','Rust Custom Minibike Statue'], ['minibike-usa-statue','USA Minibike Statue'], ['minibike-red-flame-statue','Red Flame Minibike Statue']]);
  rows.push(['Dogs', ['dog-husky-bust','Husky Bust'], ['dog-golden-retriever-bust','Golden Retriever Bust'], ['dog-black-labrador-bust','Black Labrador Bust']]);
  rows.push(['Disney', ['disney-figment-painter-statue','Figment Painter Statue'], ['disney-figment-rainbow-statue','Figment Rainbow Statue']]);
  rows.push(['Character Collectibles', ['avatar-aang-air-statue','Aang Airbending Statue'], ['avatar-aang-fire-statue','Aang Firebending Statue']]);
  rows.push(['Music', ['music-bass-clarinet-statue','Bass Clarinet Sculpture']]);
  rows.push(['Squishy Toys', ['squishy-lime','Lime Glitter Squishy Dumpling'], ['squishy-pearl','Pearl Squishy Dumpling'], ['squishy-monster','Monster Squishy Dumpling'], ['squishy-pumpkin','Pumpkin Squishy Dumpling'], ['squishy-purple-glitter','Purple Glitter Squishy Dumpling'], ['squishy-bat','Bat Squishy Dumpling'], ['squishy-ghost','Ghost Squishy Dumpling'], ['squishy-liberty','Liberty Squishy Dumpling']]);
  // Category changes retain catalog order and IDs used by existing saved shelves.
  rows.push(['Animal Friends', ['giraffe-statue','Giraffe Statue']]);
  rows.push(['Minibikes', ['minibike-magenta-statue','Pink Custom Minibike Statue']]);
  rows.push(['Animal Friends', ['giraffe-family-statue','Giraffe Family Statue']]);
  rows.push(['Dogs', ['dog-chihuahua-bust','Chihuahua Bust'], ['dog-boston-terrier-bust','Boston Terrier Bust'], ['dog-shih-tzu-bust','Shih Tzu Bust'], ['dog-dalmatian-bust','Dalmatian Bust'], ['dog-goldendoodle-bust','Goldendoodle Bust'], ['dog-german-shepherd-bust','German Shepherd Bust'], ['dog-yorkshire-terrier-bust','Yorkshire Terrier Bust'], ['dog-pit-bull-bust','Pit Bull Bust'], ['dog-rottweiler-bust','Rottweiler Bust']]);
  rows.push(['Dogs', ['dog-corgi-statue','Corgi Statue'], ['dog-shiba-inu-bust','Shiba Inu Bust'], ['dog-beagle-bust','Beagle Bust'], ['dog-boxer-bust','Boxer Bust']]);
  rows.push(['Superheroes', ['superhero-falcon-statue','Falcon Statue']]);
  const dogIds = new Set(['dachshund','bluey','bingo','chilli','bandit']);
  rows.push(['Cats', ['cat-ragdoll-bust','Ragdoll Cat Bust'], ['cat-sphynx-bust','Sphynx Cat Bust'], ['cat-exotic-shorthair-bust','Exotic Shorthair Cat Bust']]);
  rows.push(['Dogs', ['dog-bulldog-bust','Bulldog Bust']]);
  const catIds = new Set(['lucky-cat','witch-cat','sleeping-cat']);
  rows.push(['Disney', ['disney-nick-wilde-statue','Nick Wilde Statue'], ['disney-judy-hopps-statue','Judy Hopps Statue']]);
  rows.push(['Character Collectibles', ['avatar-zuko-statue','Zuko Firebending Statue'], ['avatar-appa-statue','Appa Statue'], ['avatar-sokka-statue','Sokka Statue'], ['avatar-toph-statue','Toph Earthbending Statue'], ['avatar-katara-statue','Katara Waterbending Statue']]);
  rows.push(['Anime', ['hatsune-miku-statue','Hatsune Miku Statue']]);
  rows.push(['Anime', ['blue-lock-rin-itoshi','Blue Lock • Rin Itoshi Statue'], ['blue-lock-chigiri','Blue Lock • Hyoma Chigiri Statue'], ['blue-lock-bachira','Blue Lock • Meguru Bachira Statue'], ['blue-lock-nagi','Blue Lock • Seishiro Nagi Statue'], ['blue-lock-kunigami-ready','Blue Lock • Rensuke Kunigami Statue'], ['blue-lock-shidou','Blue Lock • Ryusei Shidou Statue'], ['blue-lock-sae-itoshi','Blue Lock • Sae Itoshi Statue']]);
  rows.push(['Anime', ['bleach-kenpachi','Bleach • Kenpachi Zaraki Statue'], ['bleach-uryu','Bleach • Uryu Ishida Statue'], ['bleach-byakuya','Bleach • Byakuya Kuchiki Statue'], ['bleach-toshiro','Bleach • Toshiro Hitsugaya Statue'], ['bleach-kisuke','Bleach • Kisuke Urahara Statue'], ['bleach-aizen','Bleach • Sosuke Aizen Statue'], ['bleach-rukia','Bleach • Rukia Kuchiki Statue'], ['bleach-grimmjow','Bleach • Grimmjow Jaegerjaquez Statue'], ['blue-lock-reo','Blue Lock • Reo Mikage Statue'], ['blue-lock-barou','Blue Lock • Shoei Barou Statue'], ['blue-lock-hiori','Blue Lock • Hiori Yo Statue']]);
  rows.push(['Anime', ['blue-lock-kaiser','Blue Lock • Michael Kaiser Statue'], ['jjk-nanami','Jujutsu Kaisen • Kento Nanami Statue']]);
  rows.push(['Squishy Toys', ['squishy-cheese','Squishy Cheese Toy']]);
  rows.push(['Music', ['music-dolly-rhinestone','Dolly Rhinestone Guitar Statue'], ['music-dolly-classic','Dolly Classic Guitar Statue']]);
  rows.push(['Music', ['music-freya-skye','Freya Skye Guitar Statue'], ['music-katseye','Katseye Group Statue']]);
  rows.push(['Anime', ["madoka-sayaka","Madoka Magica • Sayaka Miki Statue"], ["madoka-mami","Madoka Magica • Mami Tomoe Statue"], ["madoka-madoka","Madoka Magica • Madoka Kaname Statue"], ["madoka-homura","Madoka Magica • Homura Akemi Statue"], ["madoka-kyoko","Madoka Magica • Kyoko Sakura Statue"], ["madoka-kyubey","Madoka Magica • Kyubey Statue"]]);
  rows.push(['Pokémon', ["pokemon-caterpie-statue","Caterpie Statue"], ["pokemon-charmeleon-statue","Charmeleon Statue"], ["pokemon-venusaur-statue","Venusaur Statue"], ["pokemon-wartortle-statue","Wartortle Statue"], ["pokemon-ivysaur-statue","Ivysaur Statue"]]);
  rows.push(['Squishy Toys', ['squishy-aqua-waves','Aqua Waves Squishy Dumpling'], ['squishy-peach-hearts','Peach Hearts Squishy Dumpling'], ['squishy-cherry-dots','Cherry Red Polka Dots Squishy Dumpling'], ['squishy-tangerine-swirl','Tangerine Swirl Squishy Dumpling']]);
  rows.push(['Music', ['music-ariana-grande-bust','Ariana Grande Pink Microphone Bust'], ['music-olivia-rodrigo-bust','Olivia Rodrigo SOUR Bust']]);
  rows.push(['Cats', ['cat-calico-persian-bust','Calico Persian Cat Bust'], ['cat-tortoiseshell-bust','Tortoiseshell Cat Bust']]);
  rows.push(['Christmas', ['christmas-nutcracker','Christmas Nutcracker'], ['christmas-toy-engine','Christmas Toy Engine'], ['christmas-cookie-cottage','Gingerbread Cookie Cottage'], ['christmas-cocoa','Gingerbread Cocoa Mug']]);
  rows.push(['Christmas', ['christmas-reindeer-calf','Scarfed Reindeer Calf'], ['christmas-santa-sleigh','Santa’s Gift Sleigh'], ['christmas-rocking-horse','Clockwork Rocking Horse'], ['christmas-elf-box','Pop-up Christmas Elf']]);
  rows.push(['Christmas', ['snowman','Snowman Figurine'], ['christmas-mini-tree','Mini Christmas Tree'], ['christmas-santa','Santa and His Toy Sack'], ['christmas-mailbox','Letters to Santa Mailbox'], ['christmas-gift-stack','Wrapped Christmas Presents'], ['christmas-candle-lantern','Christmas Candle Lantern'], ['christmas-teddy','Christmas Sweater Teddy']]);
  rows.push(['Jujutsu Kaisen', ['jjk-jogo','Jogo Statue'], ['jjk-yuji','Yuji Itadori Statue'], ['jjk-dagon','Dagon Statue'], ['jjk-kenjaku','Kenjaku (Suguru Geto) Bust'], ['jjk-kashimo','Hajime Kashimo Statue'], ['jjk-mahoraga','Mahoraga Statue']]);
  const jjkIds = new Set(['gojo', 'sukuna', 'anime-megumi-statue', 'anime-nobara-statue', 'jjk-nanami']);
  const items = rows.flatMap(([category, ...entries], row) => entries.map(([id, name], column) => ({ id, name, category: jjkIds.has(id) ? 'Jujutsu Kaisen' : catIds.has(id) ? 'Cats' : dogIds.has(id) ? 'Dogs' : ['toy-story-rex','toy-story-buzz','toy-story-woody'].includes(id) ? 'Disney' : ['pikachu','eevee'].includes(id) ? 'Pokémon' : id === 'tanjiro' ? 'Anime' : ['cross','church'].includes(id) ? 'Christian Faith' : category, row, column })));
  // Individual artwork bounds avoid neighboring sprites leaking into uneven atlas cells.
  // These are viewport crops only; the original transparent PNG is unmodified.
  const bounds = [
    [27,16,160,190],[223,38,165,163],[435,30,165,167],[651,32,181,174],[867,29,183,176],[1093,14,117,188],
    [28,215,159,199],[254,218,107,195],[408,232,219,183],[631,240,212,173],[896,214,114,201],[1078,215,155,199],
    [15,420,186,197],[205,420,213,199],[449,429,146,191],[623,446,231,173],[854,417,209,203],[1092,428,146,185],
    [16,625,186,209],[207,655,195,164],[432,668,193,152],[666,627,141,199],[851,658,194,160],[1085,627,148,197],
    [17,836,179,188],[224,833,192,197],[458,837,138,194],[660,832,153,198],[874,834,159,197],[1073,834,166,197],
    [16,1025,181,211],[242,1033,147,203],[415,1032,226,206],[654,1028,176,205],[896,1041,115,194],[1075,1062,164,170]
  ];
  // Preserve saved shelves when a collectible is replaced.
  const replacements = { 'charizard-flames':'pokemon-charizard-statue', 'bulbasaur-vines':'pokemon-bulbasaur-statue', 'gengar-flames':'pokemon-gengar-statue', 'dragonite-pillow':'pokemon-dragonite-statue', growlithe:'none', 'ash-pikachu':'none', 'mew-console':'pokemon-mew-statue', medal:'tanjiro', 'electric-guitar':'ceramic-fox', 'drum-kit':'succulent', violin:'hourglass', 'grand-piano':'mantel-clock', 'race-car':'none', 'superhero-falcon-bust':'none', 'superhero-hawkeye-bust':'none', elsa:'none', beast:'none', anna:'disney-anna-bust', jasmine:'disney-jasmine-bust', belle:'disney-belle-bust', ariel:'disney-ariel-bust' };
  replacements['christmas-bells'] = 'christmas-gift-stack';
  replacements['avatar-aang-water-statue'] = 'none';
  replacements['superhero-falcon-bust'] = 'superhero-falcon-statue';
  const ids = new Set(['none', ...Object.keys(replacements), ...items.map(item => item.id)]);
  const valid = value => !!value && typeof value.enabled === 'boolean' && Array.isArray(value.slots) && value.slots.length === 3 && value.slots.every(id => ids.has(id)) && (value.theme === undefined || themeIds.has(value.theme));
  const clean = value => valid(value) ? { enabled: value.enabled, slots: value.slots.map(id => replacements[id] || id), theme:value.theme || 'crimson' } : { enabled: true, slots: ['horse', 'crystal', 'planet'], theme:'crimson' };
  const name = id => items.find(item => item.id === id)?.name || 'Empty spot';
  const standalone = {
    'christmas-mini-tree': {source:'assets/shelf-christmas-mantel.png',width:1536,height:1024,bounds:[101,3,329,491],displaySize:240},
    'christmas-santa': {source:'assets/shelf-christmas-mantel.png',width:1536,height:1024,bounds:[577,0,391,495]},
    'christmas-mailbox': {source:'assets/shelf-christmas-mantel.png',width:1536,height:1024,bounds:[1140,0,280,493]},
    'christmas-gift-stack': {source:'assets/shelf-christmas-gift-stack.png',width:1254,height:1254,bounds:[182,27,879,1188],displaySize:250},
    'christmas-candle-lantern': {source:'assets/shelf-christmas-mantel.png',width:1536,height:1024,bounds:[618,515,299,502]},
    'christmas-teddy': {source:'assets/shelf-christmas-mantel.png',width:1536,height:1024,bounds:[1098,519,393,497]},
    'christmas-reindeer-calf': {source:'assets/shelf-christmas-workshop-keepsakes.png',width:1254,height:1254,bounds:[162,4,349,582]},
    'christmas-santa-sleigh': {source:'assets/shelf-christmas-workshop-keepsakes.png',width:1254,height:1254,bounds:[628,52,589,477]},
    'christmas-rocking-horse': {source:'assets/shelf-christmas-workshop-keepsakes.png',width:1254,height:1254,bounds:[38,637,584,585]},
    'christmas-elf-box': {source:'assets/shelf-christmas-workshop-keepsakes.png',width:1254,height:1254,bounds:[714,593,478,627]},
    'christmas-nutcracker': {source:'assets/shelf-christmas-keepsakes.png',width:1254,height:1254,bounds:[199,9,240,607]},
    'christmas-toy-engine': {source:'assets/shelf-christmas-keepsakes.png',width:1254,height:1254,bounds:[642,104,588,457]},
    'christmas-cookie-cottage': {source:'assets/shelf-christmas-keepsakes.png',width:1254,height:1254,bounds:[83,660,491,562]},
    'christmas-cocoa': {source:'assets/shelf-christmas-keepsakes.png',width:1254,height:1254,bounds:[659,646,567,562]},
    "music-ariana-grande-bust": {"source":"assets/shelf-music-ariana-grande-bust.png","width":1408,"height":1408,"bounds":[246,36,948,1334],"displaySize":330,"displayWidth":240,"directImage":true},
    "music-olivia-rodrigo-bust": {"source":"assets/shelf-music-olivia-rodrigo-bust.png","width":1408,"height":1408,"bounds":[287,25,861,1352],"displaySize":330,"displayWidth":240,"directImage":true},
    "cat-calico-persian-bust": {"source":"assets/shelf-cat-calico-persian-bust.png","width":1168,"height":1696,"bounds":[162,100,878,1500],"displaySize":330,"displayWidth":240,"directImage":true},
    "cat-tortoiseshell-bust": {"source":"assets/shelf-cat-tortoiseshell-bust.png","width":1632,"height":1216,"bounds":[424,4,804,1174],"displaySize":330,"displayWidth":240,"directImage":true},
    'pokemon-caterpie-statue': {"source":"assets/shelf-pokemon-caterpie-statue.png","width":1408,"height":1408,"bounds":[204,26,1033,1347],"displaySize":330,"displayWidth":280,"directImage":true},
    'pokemon-charmeleon-statue': {"source":"assets/shelf-pokemon-charmeleon-statue.png","width":1408,"height":1408,"bounds":[200,12,1053,1369],"displaySize":330,"displayWidth":280,"directImage":true},
    'pokemon-venusaur-statue': {"source":"assets/shelf-pokemon-venusaur-statue.png","width":1024,"height":1024,"bounds":[90,37,866,959],"displaySize":330,"displayWidth":280,"directImage":true},
    'pokemon-wartortle-statue': {"source":"assets/shelf-pokemon-wartortle-statue.png","width":1408,"height":1408,"bounds":[159,27,1103,1333],"displaySize":330,"displayWidth":280,"directImage":true},
    'pokemon-ivysaur-statue': {"source":"assets/shelf-pokemon-ivysaur-statue.png","width":1408,"height":1408,"bounds":[141,55,1183,1283],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-sayaka': {"source":"assets/shelf-madoka-sayaka.png","width":1126,"height":1397,"bounds":[157,28,874,1294],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-mami': {"source":"assets/shelf-madoka-mami.png","width":846,"height":1860,"bounds":[101,81,680,1683],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-madoka': {"source":"assets/shelf-madoka-madoka.png","width":1126,"height":1397,"bounds":[196,14,728,1339],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-homura': {"source":"assets/shelf-madoka-homura.png","width":969,"height":1624,"bounds":[138,22,782,1561],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-kyoko': {"source":"assets/shelf-madoka-kyoko.png","width":1024,"height":1536,"bounds":[159,44,753,1384],"displaySize":330,"displayWidth":280,"directImage":true},
    'madoka-kyubey': {"source":"assets/shelf-madoka-kyubey.png","width":1670,"height":942,"bounds":[371,32,901,875],"displaySize":330,"displayWidth":280,"directImage":true},
    'squishy-cheese': {source:'assets/shelf-squishy-cheese-front-v2.png',width:1254,height:1254,bounds:[101,91,1059,1050],displaySize:230,displayWidth:220,directImage:true},
    'music-dolly-rhinestone': {source:'assets/shelf-music-dolly-rhinestone.png',width:1600,height:1200,bounds:[336,5,1062,1182],displaySize:330,displayWidth:280,directImage:true},
    'music-dolly-classic': {source:'assets/shelf-music-dolly-classic.png',width:1200,height:1600,bounds:[192,20,1008,1551],displaySize:330,displayWidth:280,directImage:true},
    'music-freya-skye': {source:'assets/shelf-music-freya-skye.png',width:912,height:1136,bounds:[83,11,822,1110],displaySize:330,displayWidth:280,directImage:true},
    'music-katseye': {source:'assets/shelf-music-katseye.png',width:1728,height:1152,bounds:[171,12,1448,1117],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-kaiser': {source:'assets/shelf-blue-lock-kaiser.png',width:1200,height:1600,bounds:[162,33,968,1533],displaySize:330,displayWidth:280,directImage:true},
    'jjk-jogo': {source:'assets/shelf-jjk-jogo.png',width:1408,height:1408,bounds:[85,21,1261,1344],displaySize:330,displayWidth:280,directImage:true},
    'jjk-yuji': {source:'assets/shelf-jjk-yuji.png',width:1680,height:1168,bounds:[376,6,898,1142],displaySize:330,displayWidth:280,directImage:true},
    'jjk-dagon': {source:'assets/shelf-jjk-dagon.png',width:1232,height:1600,bounds:[152,19,973,1538],displaySize:330,displayWidth:280,directImage:true},
    'jjk-kenjaku': {source:'assets/shelf-jjk-kenjaku.png',width:1408,height:1408,bounds:[259,12,929,1370],displaySize:330,displayWidth:280,directImage:true},
    'jjk-kashimo': {source:'assets/shelf-jjk-kashimo.png',width:1136,height:1744,bounds:[49,19,1037,1688],displaySize:330,displayWidth:280,directImage:true},
    'jjk-mahoraga': {source:'assets/shelf-jjk-mahoraga.png',width:1568,height:1264,bounds:[296,8,980,1251],displaySize:330,displayWidth:280,directImage:true},
    'jjk-nanami': {source:'assets/shelf-jjk-nanami.png',width:1008,height:1792,bounds:[120,40,748,1680],displaySize:330,displayWidth:280,directImage:true},
    'bleach-kenpachi': {source:'assets/shelf-bleach-kenpachi.png',width:1152,height:1712,bounds:[61,4,1075,1647],displaySize:330,displayWidth:280,directImage:true},
    'bleach-uryu': {source:'assets/shelf-bleach-uryu.png',width:1136,height:1744,bounds:[75,64,999,1604],displaySize:330,displayWidth:280,directImage:true},
    'bleach-byakuya': {source:'assets/shelf-bleach-byakuya.png',width:1632,height:1216,bounds:[170,5,1181,1191],displaySize:330,displayWidth:280,directImage:true},
    'bleach-toshiro': {source:'assets/shelf-bleach-toshiro.png',width:1408,height:1408,bounds:[374,9,748,1362],displaySize:330,displayWidth:280,directImage:true},
    'bleach-kisuke': {source:'assets/shelf-bleach-kisuke.png',width:1424,height:1376,bounds:[370,21,727,1323],displaySize:330,displayWidth:280,directImage:true},
    'bleach-aizen': {source:'assets/shelf-bleach-aizen.png',width:1616,height:1232,bounds:[439,3,810,1209],displaySize:330,displayWidth:280,directImage:true},
    'bleach-rukia': {source:'assets/shelf-bleach-rukia.png',width:1152,height:1712,bounds:[170,14,855,1641],displaySize:330,displayWidth:280,directImage:true},
    'bleach-grimmjow': {source:'assets/shelf-bleach-grimmjow.png',width:1152,height:1728,bounds:[2,0,1150,1697],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-reo': {source:'assets/shelf-blue-lock-reo.png',width:1184,height:1680,bounds:[65,45,1092,1585],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-barou': {source:'assets/shelf-blue-lock-barou.png',width:1200,height:1600,bounds:[18,20,1171,1516],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-hiori': {source:'assets/shelf-blue-lock-hiori.png',width:1168,height:1696,bounds:[187,43,819,1600],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-rin-itoshi': {source:'assets/shelf-blue-lock-rin-itoshi.png',width:1264,height:1568,bounds:[202,21,901,1526],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-chigiri': {source:'assets/shelf-blue-lock-chigiri.png',width:1408,height:1408,bounds:[397,39,700,1325],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-bachira': {source:'assets/shelf-blue-lock-bachira.png',width:1248,height:1584,bounds:[214,32,840,1506],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-nagi': {source:'assets/shelf-blue-lock-nagi.png',width:1408,height:1408,bounds:[290,49,868,1295],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-kunigami-ready': {source:'assets/shelf-blue-lock-kunigami-ready.png',width:1408,height:1408,bounds:[330,45,764,1298],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-shidou': {source:'assets/shelf-blue-lock-shidou.png',width:1184,height:1664,bounds:[143,44,926,1536],displaySize:330,displayWidth:280,directImage:true},
    'blue-lock-sae-itoshi': {source:'assets/shelf-blue-lock-sae-itoshi.png',width:1056,height:1872,bounds:[104,18,845,1801],displaySize:330,displayWidth:280,directImage:true},
    'hatsune-miku-statue': {source:'assets/shelf-hatsune-miku-statue.png',width:1152,height:1728,bounds:[130,47,967,1619],displaySize:330,displayWidth:280,directImage:true},
    'avatar-zuko-statue': {source:'assets/shelf-avatar-zuko-statue.png',width:1280,height:1552,bounds:[108,30,1112,1494],displaySize:375,displayWidth:285,directImage:true},
    'avatar-appa-statue': {source:'assets/shelf-avatar-appa-statue.png',width:1536,height:1296,bounds:[152,0,1246,1268],displaySize:330,displayWidth:330,directImage:true},
    'avatar-sokka-statue': {source:'assets/shelf-avatar-sokka-statue.png',width:1280,height:1536,bounds:[208,34,1003,1455],displaySize:330,displayWidth:280,directImage:true},
    'avatar-toph-statue': {source:'assets/shelf-avatar-toph-statue.png',width:1088,height:1808,bounds:[70,14,1015,1745],displaySize:330,displayWidth:280,directImage:true},
    'avatar-katara-statue': {source:'assets/shelf-avatar-katara-statue.png',width:1056,height:1872,bounds:[22,33,1011,1771],displaySize:350,displayWidth:280,directImage:true},
    'disney-nick-wilde-statue': {source:'assets/shelf-disney-nick-wilde-statue.png',width:1056,height:1872,bounds:[206,0,809,1825],displaySize:330,displayWidth:280,directImage:true},
    'disney-judy-hopps-statue': {source:'assets/shelf-disney-judy-hopps-statue.png',width:896,height:2208,bounds:[15,4,869,2185],displaySize:330,displayWidth:280,directImage:true},
    'dog-bulldog-bust': {source:'assets/shelf-dog-bulldog-bust.png',width:1664,height:1184,bounds:[444,22,865,1114],displaySize:330,displayWidth:280,directImage:true},
    'cat-ragdoll-bust': {source:'assets/shelf-cat-ragdoll-bust.png',width:1264,height:1568,bounds:[277,79,759,1404],displaySize:330,displayWidth:280,directImage:true},
    'cat-sphynx-bust': {source:'assets/shelf-cat-sphynx-bust.png',width:960,height:2064,bounds:[74,53,846,1933],displaySize:330,displayWidth:280,directImage:true},
    'cat-exotic-shorthair-bust': {source:'assets/shelf-cat-exotic-shorthair-bust.png',width:1376,height:1440,bounds:[290,36,843,1360],displaySize:330,displayWidth:280,directImage:true},
    'dog-corgi-statue': {source:'assets/shelf-dog-corgi-statue.png',width:1408,height:1408,bounds:[378,38,670,1319],displaySize:330,displayWidth:280,directImage:true},
    'dog-shiba-inu-bust': {source:'assets/shelf-dog-shiba-inu-bust.png',width:1296,height:1520,bounds:[239,22,867,1470],displaySize:330,displayWidth:280,directImage:true},
    'dog-beagle-bust': {source:'assets/shelf-dog-beagle-bust.png',width:1728,height:1152,bounds:[466,19,791,1104],displaySize:330,displayWidth:280,directImage:true},
    'dog-boxer-bust': {source:'assets/shelf-dog-boxer-bust.png',width:1424,height:1392,bounds:[324,3,797,1371],displaySize:330,displayWidth:280,directImage:true},
    // Like Charizard, allow wings past the slot. Head-to-base height is ~320
    // units at this scale, matching the 330-unit superhero busts; no stretching.
    'superhero-falcon-statue': {source:'assets/shelf-superhero-falcon-statue.png',width:1728,height:1152,bounds:[24,20,1686,1096],displaySize:580,displayWidth:580,directImage:true},
    'dog-chihuahua-bust': {source:'assets/shelf-dog-chihuahua-bust.png',width:1728,height:1152,bounds:[538,6,706,1101],displaySize:330,displayWidth:280,directImage:true},
    'dog-boston-terrier-bust': {source:'assets/shelf-dog-boston-terrier-bust.png',width:1728,height:1152,bounds:[520,18,683,1086],displaySize:330,displayWidth:280,directImage:true},
    'dog-shih-tzu-bust': {source:'assets/shelf-dog-shih-tzu-bust.png',width:1728,height:1152,bounds:[492,18,800,1108],displaySize:330,displayWidth:280,directImage:true},
    'dog-dalmatian-bust': {source:'assets/shelf-dog-dalmatian-bust.png',width:1408,height:1408,bounds:[324,51,748,1311],displaySize:330,displayWidth:280,directImage:true},
    'dog-goldendoodle-bust': {source:'assets/shelf-dog-goldendoodle-bust.png',width:1200,height:1648,bounds:[249,9,777,1603],displaySize:330,displayWidth:280,directImage:true},
    'dog-german-shepherd-bust': {source:'assets/shelf-dog-german-shepherd-bust.png',width:1408,height:1408,bounds:[409,28,659,1331],displaySize:330,displayWidth:280,directImage:true},
    'dog-yorkshire-terrier-bust': {source:'assets/shelf-dog-yorkshire-terrier-bust.png',width:1408,height:1408,bounds:[272,43,894,1294],displaySize:330,displayWidth:280,directImage:true},
    'dog-pit-bull-bust': {source:'assets/shelf-dog-pit-bull-bust.png',width:1728,height:1152,bounds:[528,25,728,1096],displaySize:330,displayWidth:280,directImage:true},
    'dog-rottweiler-bust': {source:'assets/shelf-dog-rottweiler-bust.png',width:1600,height:1232,bounds:[401,16,809,1192],displaySize:330,displayWidth:280,directImage:true},
    'giraffe-family-statue': {source:'assets/shelf-giraffe-family-statue.png',width:1728,height:1152,bounds:[520,22,690,1107],displaySize:330,displayWidth:280,directImage:true},
    'minibike-magenta-statue': {source:'assets/shelf-minibike-magenta-statue.png',width:1424,height:1392,bounds:[24,249,1394,854],displaySize:330,displayWidth:280,directImage:true},
    'giraffe-statue': {source:'assets/shelf-giraffe-statue.png',width:1234,height:1275,bounds:[291,12,650,1233],displaySize:330,displayWidth:280,directImage:true},
    'squishy-lime': {source:'assets/shelf-squishy-lime.png',width:1254,height:1254,bounds:[23,85,1213,1164],directImage:true},
    'squishy-pearl': {source:'assets/shelf-squishy-pearl.png',width:1254,height:1254,bounds:[13,77,1234,1177],directImage:true},
    'squishy-monster': {source:'assets/shelf-squishy-monster.png',width:1254,height:1254,bounds:[28,81,1198,1137],directImage:true},
    'squishy-pumpkin': {source:'assets/shelf-squishy-pumpkin.png',width:1254,height:1254,bounds:[28,75,1199,1142],directImage:true},
    'squishy-purple-glitter': {source:'assets/shelf-squishy-purple-glitter.png',width:1254,height:1254,bounds:[25,66,1205,1152],directImage:true},
    'squishy-bat': {source:'assets/shelf-squishy-bat.png',width:1254,height:1254,bounds:[25,63,1205,1154],directImage:true},
    'squishy-ghost': {source:'assets/shelf-squishy-ghost.png',width:1254,height:1254,bounds:[26,68,1202,1149],directImage:true},
    'squishy-liberty': {source:'assets/shelf-squishy-liberty.png',width:1254,height:1254,bounds:[22,67,1213,1178],directImage:true},
    'disney-dr-facilier-statue': {source:'assets/shelf-disney-dr-facilier-bust.png',width:1040,height:1904,bounds:[103,25,937,1792],displaySize:330,displayWidth:280,directImage:true},
    // Shared visible width and contact baseline keep every minibike at matching scale.
    // Retain the former pink bike's ID so saved shelves receive its blue replacement.
    'minibike-pink-statue': {source:'assets/shelf-minibike-blue-statue.png',width:1728,height:1152,bounds:[187,21,1362,1079],displaySize:330,displayWidth:280,directImage:true},
    'minibike-rust-statue': {source:'assets/shelf-minibike-rust-statue.png',width:1792,height:1008,bounds:[182,32,1440,950],displaySize:330,displayWidth:280,directImage:true},
    'minibike-usa-statue': {source:'assets/shelf-minibike-usa-statue.png',width:1440,height:1376,bounds:[31,192,1384,977],displaySize:330,displayWidth:280,directImage:true},
    'minibike-red-flame-statue': {source:'assets/shelf-minibike-red-flame-statue.png',width:1600,height:1200,bounds:[96,47,1418,1099],displaySize:330,displayWidth:280,directImage:true},
    'dog-husky-bust': {source:'assets/shelf-dog-husky-bust.png',width:1408,height:1408,bounds:[359,14,717,1342],displaySize:330,displayWidth:280,directImage:true},
    'dog-golden-retriever-bust': {source:'assets/shelf-dog-golden-retriever-bust.png',width:1408,height:1408,bounds:[376,40,719,1319],displaySize:330,displayWidth:280,directImage:true},
    'dog-black-labrador-bust': {source:'assets/shelf-dog-black-labrador-bust.png',width:1168,height:1680,bounds:[202,116,798,1465],displaySize:330,displayWidth:280,directImage:true},
    'disney-figment-painter-statue': {source:'assets/shelf-disney-figment-painter-statue.png',width:1200,height:1600,bounds:[120,9,1024,1554],displaySize:330,displayWidth:280,directImage:true},
    'disney-figment-rainbow-statue': {source:'assets/shelf-disney-figment-rainbow-statue.png',width:1408,height:1408,bounds:[238,18,947,1353],displaySize:330,displayWidth:280,directImage:true},
    'avatar-aang-air-statue': {source:'assets/shelf-avatar-aang-air-statue.png',width:1792,height:1008,bounds:[70,20,1618,970],displaySize:330,displayHeight:280,directImage:true},
    'avatar-aang-fire-statue': {source:'assets/shelf-avatar-aang-fire-statue.png',width:1712,height:1152,bounds:[413,8,911,1129],displaySize:330,displayWidth:280,directImage:true},
    'music-bass-clarinet-statue': {source:'assets/shelf-music-bass-clarinet-statue.png',width:880,height:2256,bounds:[97,25,652,2198],displaySize:430,displayWidth:280,directImage:true},
    'disney-hades-bust': {source:'assets/shelf-disney-hades-bust.png',width:1184,height:1680,bounds:[168,30,857,1595],displaySize:330,displayWidth:280,directImage:true},
    'anime-kaigaku-bust': {source:'assets/shelf-anime-kaigaku-bust.png',width:1376,height:1440,bounds:[68,4,1114,1398],displaySize:330,displayWidth:280,directImage:true},
    'anime-chainsaw-man-statue': {source:'assets/shelf-anime-chainsaw-man-statue.png',width:1168,height:1696,bounds:[76,76,1078,1540],displaySize:330,displayWidth:280,directImage:true},
    'anime-gyokko-statue': {source:'assets/shelf-anime-gyokko-statue.png',width:1104,height:1792,bounds:[8,3,1093,1743],displaySize:330,displayWidth:280,directImage:true},
    'anime-doma-bust': {source:'assets/shelf-anime-doma-bust.png',width:1440,height:1376,bounds:[372,6,745,1338],displaySize:330,displayWidth:280,directImage:true},
    'disney-mufasa-bust': {source:'assets/shelf-disney-mufasa-bust.png',width:1392,height:1424,bounds:[364,2,683,1412],displaySize:330,displayWidth:280,directImage:true},
    'music-prince-purple-bust': {source:'assets/shelf-music-prince-purple-bust-oct8.png',width:1904,height:1040,bounds:[637,0,653,1020],displaySize:330,displayWidth:280,directImage:true},
    'music-prince-purple-rain': {source:'assets/shelf-music-prince-purple-rain-oct8.png',width:1408,height:1408,bounds:[303,31,1079,1335],displaySize:330,displayWidth:280,directImage:true},
    'squishy-butter-stack': {source:'assets/shelf-squishy-butter-stack-oct8.png',width:1408,height:1408,bounds:[62,111,1295,1171],displaySize:330,displayWidth:280,directImage:true},
    'disney-mirabel-bust': {source:'assets/shelf-disney-mirabel-bust-oct8.png',width:1360,height:1456,bounds:[359,69,771,1294],displaySize:330,displayWidth:280,directImage:true},
    'disney-dumbo-statue': {source:'assets/shelf-disney-dumbo-statue-oct8.png',width:1584,height:1248,bounds:[261,40,1190,1172],displaySize:330,displayWidth:280,directImage:true},
    'disney-mickey-wave-statue': {source:'assets/shelf-disney-mickey-wave-statue-oct8.png',width:1296,height:1520,bounds:[174,27,1005,1448],displaySize:330,displayWidth:280,directImage:true},
    'disney-mickey-minnie-statue': {source:'assets/shelf-disney-mickey-minnie-statue-oct8.png',width:1376,height:1424,bounds:[178,31,1056,1349],displaySize:330,displayWidth:280,directImage:true},
    'disney-joy-statue': {source:'assets/shelf-disney-joy-statue-oct8.png',width:928,height:2112,bounds:[21,41,888,1992],displaySize:330,displayWidth:280,directImage:true},
    'disney-oogie-boogie-bust': {source:'assets/shelf-disney-oogie-boogie-bust-oct8.png',width:944,height:1088,bounds:[96,8,760,1064],displaySize:330,displayWidth:280,directImage:true},
    'disney-sally-bust': {source:'assets/shelf-disney-sally-bust-oct8.png',width:1152,height:1728,bounds:[236,51,700,1617],displaySize:330,displayWidth:280,directImage:true},
    'disney-jack-skellington-bust': {source:'assets/shelf-disney-jack-skellington-bust-oct8.png',width:1056,height:1856,bounds:[65,60,991,1726],displaySize:330,displayWidth:280,directImage:true},
    'disney-scar-bust': {source:'assets/shelf-disney-scar-bust-oct8.png',width:1408,height:1408,bounds:[371,8,735,1375],displaySize:330,displayWidth:280,directImage:true},
    'disney-remy-statue': {source:'assets/shelf-disney-remy-statue-oct8.png',width:1408,height:1408,bounds:[299,14,856,1374],displaySize:330,displayWidth:280,directImage:true},
    'disney-miguel-statue': {source:'assets/shelf-disney-miguel-statue-oct8.png',width:1312,height:1504,bounds:[283,1,955,1479],displaySize:330,displayWidth:280,directImage:true},
    'disney-ember-wade-statue': {source:'assets/shelf-disney-ember-wade-statue-oct8.png',width:1152,height:1712,bounds:[109,36,948,1629],displaySize:330,displayWidth:280,directImage:true},
    'disney-jack-sally-zero-statue': {source:'assets/shelf-disney-jack-sally-zero-statue-oct8.png',width:1520,height:1296,bounds:[214,38,1127,1225],displaySize:330,displayWidth:280,directImage:true},
    'disney-bruno-bust': {source:'assets/shelf-disney-bruno-bust-oct8.png',width:864,height:2288,bounds:[11,79,853,2133],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-bowser-statue': {source:'assets/shelf-nintendo-bowser-statue.png',width:1584,height:1248,bounds:[40,4,1511,1187],displaySize:370,displayWidth:370,directImage:true},
    'nintendo-fox-statue': {source:'assets/shelf-nintendo-fox-statue.png',width:1040,height:1904,bounds:[60,4,980,1835],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-samus-statue': {source:'assets/shelf-nintendo-samus-statue.png',width:1360,height:1456,bounds:[263,7,834,1397],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-link-statue': {source:'assets/shelf-nintendo-link-statue.png',width:1232,height:1600,bounds:[190,9,835,1553],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-peach-statue': {source:'assets/shelf-nintendo-peach-statue.png',width:1040,height:1888,bounds:[4,4,1029,1869],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-yoshi-statue': {source:'assets/shelf-nintendo-yoshi-statue.png',width:1216,height:1616,bounds:[168,0,987,1598],displaySize:330,displayWidth:280,directImage:true},
    'nintendo-zelda-statue': {source:'assets/shelf-nintendo-zelda-statue.png',width:1056,height:1888,bounds:[45,11,955,1861],displaySize:330,displayWidth:280,directImage:true},
    'superhero-harley-quinn-statue': {"source":"assets/shelf-superhero-harley-quinn-statue-oct8.png","width":1728,"height":1152,"bounds":[384,4,984,1114],"displaySize":330,"displayWidth":330,"displayOffsetX":-15,"directImage":true},
    'superhero-joker-statue': {"source":"assets/shelf-superhero-joker-statue.png","width":1264,"height":1568,"bounds":[166,2,978,1534],"displaySize":330,"displayWidth":280,"directImage":true},
    'luigi-statue': {"source":"assets/shelf-luigi-statue.png","width":1232,"height":1600,"bounds":[261,26,731,1518],"displaySize":330,"displayWidth":280,"directImage":true},
    'mario-statue': {"source":"assets/shelf-mario-statue.png","width":960,"height":2064,"bounds":[52,36,870,1956],"displaySize":330,"displayWidth":280,"directImage":true},
    'simba-statue': {"source":"assets/shelf-simba-statue.png","width":1600,"height":1232,"bounds":[324,17,1039,1189],"displaySize":330,"displayWidth":280,"directImage":true},
    'merida-statue': {"source":"assets/shelf-merida-statue.png","width":1152,"height":1712,"bounds":[192,60,880,1580],"displaySize":330,"displayWidth":280,"directImage":true},
    'peace-sign-girl': {source:'assets/shelf-peace-sign-girl.png',width:1122,height:1402,bounds:[134,2,877,1396],displaySize:330,displayWidth:280},
    'verity-statue': {source:'assets/shelf-verity-statue.png',width:1152,height:1728,bounds:[70,21,1046,1672],displaySize:330,displayWidth:280},
    'toy-story-buzz': {source:'assets/shelf-toy-story-buzz.png',width:1600,height:1200,bounds:[271,25,1110,1148],displaySize:330,displayWidth:280},
    'toy-story-rex': {source:'assets/shelf-toy-story-rex.png',width:1344,height:1472,bounds:[224,37,837,1376],displaySize:330,displayWidth:280},
    'toy-story-woody': {source:'assets/shelf-toy-story-woody.png',width:1264,height:1568,bounds:[249,13,780,1537],displaySize:330,displayWidth:280},
    'anime-gon-statue': {"source":"assets/shelf-anime-gon-statue.png","width":896,"height":2208,"bounds":[35,43,824,2049],"displaySize":330,"displayWidth":280},
    'anime-hinata-statue': {"source":"assets/shelf-anime-hinata-statue.png","width":1152,"height":1712,"bounds":[216,22,738,1625],"displaySize":330,"displayWidth":280},
    'anime-obanai-statue': {"source":"assets/shelf-anime-obanai-statue.png","width":1696,"height":1168,"bounds":[545,9,626,1150],"displaySize":330,"displayWidth":280},
    'anime-tengen-statue': {"source":"assets/shelf-anime-tengen-statue.png","width":1552,"height":1280,"bounds":[265,7,1039,1252],"displaySize":330,"displayWidth":280},
    'anime-isagi-statue': {"source":"assets/shelf-anime-isagi-statue.png","width":1200,"height":1648,"bounds":[279,15,724,1572],"displaySize":330,"displayWidth":280},
    'anime-gray-statue': {"source":"assets/shelf-anime-gray-statue.png","width":1152,"height":1728,"bounds":[181,9,816,1660],"displaySize":330,"displayWidth":280},
    'anime-nobara-statue': {"source":"assets/shelf-anime-nobara-statue.png","width":992,"height":1984,"bounds":[38,0,954,1916],"displaySize":330,"displayWidth":280},
    'anime-kirito-statue': {"source":"assets/shelf-anime-kirito-statue.png","width":832,"height":2368,"bounds":[30,216,802,1909],"displaySize":330,"displayWidth":280},
    'anime-natsu-statue': {"source":"assets/shelf-anime-natsu-statue.png","width":1152,"height":1728,"bounds":[208,18,792,1677],"displaySize":330,"displayWidth":280},
    'anime-gyomei-statue': {"source":"assets/shelf-anime-gyomei-statue.png","width":1168,"height":1680,"bounds":[113,14,959,1617],"displaySize":330,"displayWidth":280},
    'anime-sanemi-statue': {"source":"assets/shelf-anime-sanemi-statue.png","width":1072,"height":1856,"bounds":[64,24,976,1792],"displaySize":330,"displayWidth":280},
    'anime-pain-statue': {"source":"assets/shelf-anime-pain-statue.png","width":896,"height":2224,"bounds":[21,35,875,2101],"displaySize":330,"displayWidth":280},
    'anime-levi-statue': {"source":"assets/shelf-anime-levi-statue.png","width":1056,"height":1872,"bounds":[43,61,975,1736],"displaySize":330,"displayWidth":280},
    'anime-guts-statue': {"source":"assets/shelf-anime-guts-statue.png","width":1152,"height":1728,"bounds":[47,65,1105,1595],"displaySize":330,"displayWidth":280},
    'anime-orochimaru-statue': {"source":"assets/shelf-anime-orochimaru-statue.png","width":1264,"height":1568,"bounds":[87,47,1107,1478],"displaySize":330,"displayWidth":280},
    'anime-light-yagami-statue': {"source":"assets/shelf-anime-light-yagami-statue.png","width":1152,"height":1728,"bounds":[126,20,946,1673],"displaySize":330,"displayWidth":280},
    'anime-naruto-six-paths-statue': {"source":"assets/shelf-anime-naruto-six-paths-statue.png","width":1424,"height":1392,"bounds":[43,18,1368,1345],"displaySize":330,"displayWidth":315},
    'anime-asuna-knight-bust': {source:'assets/shelf-anime-asuna-knight-bust.png',width:1220,height:1289,bounds:[95,2,1039,1277],displaySize:330,displayWidth:280},
    'anime-sasuke-susanoo-statue': {"source":"assets/shelf-anime-sasuke-susanoo-statue.png","width":1264,"height":1552,"bounds":[70,35,1146,1477],"displaySize":330,"displayWidth":280},
    'anime-naruto-kurama-statue': {"source":"assets/shelf-anime-naruto-kurama-statue.png","width":832,"height":1248,"bounds":[31,11,778,1225],"displaySize":330,"displayWidth":280},
    'anime-kirishima-statue': {"source":"assets/shelf-anime-kirishima-statue.png","width":880,"height":1184,"bounds":[22,0,855,1156],"displaySize":330,"displayWidth":280},
    'anime-bakugo-statue': {"source":"assets/shelf-anime-bakugo-statue.png","width":1504,"height":1312,"bounds":[384,0,792,1276],"displaySize":330,"displayWidth":280},
    'anime-iida-statue': {"source":"assets/shelf-anime-iida-statue.png","width":1408,"height":1408,"bounds":[207,30,1091,1346],"displaySize":330,"displayWidth":280},
    'anime-uraraka-statue': {"source":"assets/shelf-anime-uraraka-statue.png","width":1408,"height":1408,"bounds":[278,22,833,1356],"displaySize":330,"displayWidth":280},
    'anime-tsuyu-statue': {"source":"assets/shelf-anime-tsuyu-statue.png","width":992,"height":1984,"bounds":[16,0,958,1941],"displaySize":330,"displayWidth":280},
    'anime-todoroki-statue': {"source":"assets/shelf-anime-todoroki-statue.png","width":1136,"height":1744,"bounds":[159,6,857,1724],"displaySize":330,"displayWidth":280},
    'anime-kaminari-statue': {"source":"assets/shelf-anime-kaminari-statue.png","width":1152,"height":1728,"bounds":[27,0,1098,1709],"displaySize":330,"displayWidth":280},
    'anime-toga-statue': {"source":"assets/shelf-anime-toga-statue.png","width":880,"height":2240,"bounds":[10,87,869,2048],"displaySize":330,"displayWidth":280},
    'pokemon-meowth-statue': {"source":"assets/shelf-pokemon-meowth-statue.png","width":1408,"height":1408,"bounds":[261,5,895,1387],"displaySize":330,"displayWidth":280},
    'pokemon-tyranitar-statue': {"source":"assets/shelf-pokemon-tyranitar-statue.png","width":1296,"height":1520,"bounds":[135,19,1066,1455],"displaySize":330,"displayWidth":280},
    'pokemon-blastoise-statue': {"source":"assets/shelf-pokemon-blastoise-statue.png","width":1360,"height":1456,"bounds":[127,64,1142,1328],"displaySize":330,"displayWidth":280},
    'pokemon-vileplume-statue': {"source":"assets/shelf-pokemon-vileplume-statue.png","width":1408,"height":1408,"bounds":[100,28,1246,1351],"displaySize":330,"displayWidth":280},
    'pokemon-poliwrath-statue': {"source":"assets/shelf-pokemon-poliwrath-statue.png","width":1408,"height":1408,"bounds":[68,120,1298,1207],"displaySize":330,"displayWidth":280},
    'anime-mikasa-statue': {"source":"assets/shelf-anime-mikasa-statue.png","width":1200,"height":1648,"bounds":[270,15,680,1581],"displaySize":330,"displayWidth":280},
    'anime-armored-titan-statue': {"source":"assets/shelf-anime-armored-titan-statue.png","width":1376,"height":1440,"bounds":[249,0,892,1425],"displaySize":330,"displayWidth":280},
    'anime-attack-titan-statue': {"source":"assets/shelf-anime-attack-titan-statue.png","width":1408,"height":1408,"bounds":[285,28,820,1349],"displaySize":330,"displayWidth":280},
    'anime-eren-statue': {"source":"assets/shelf-anime-eren-statue.png","width":1008,"height":1968,"bounds":[116,44,892,1822],"displaySize":330,"displayWidth":280},
    'anime-colossal-titan-statue': {"source":"assets/shelf-anime-colossal-titan-statue.png","width":1056,"height":1872,"bounds":[20,35,995,1770],"displaySize":330,"displayWidth":280},
    'anime-akaza-statue': {"source":"assets/shelf-anime-akaza-statue.png","width":1312,"height":1504,"bounds":[91,6,1182,1444],"displaySize":330,"displayWidth":280},
    'anime-zenitsu-statue': {"source":"assets/shelf-anime-zenitsu-statue.png","width":1424,"height":1392,"bounds":[189,17,1186,1297],"displaySize":330,"displayWidth":280},
    'anime-shinobu-statue': {"source":"assets/shelf-anime-shinobu-statue.png","width":1168,"height":1680,"bounds":[35,46,1105,1571],"displaySize":330,"displayWidth":280},
    'anime-tanjiro-statue': {"source":"assets/shelf-anime-tanjiro-statue.png","width":1200,"height":1648,"bounds":[163,10,1037,1614],"displaySize":330,"displayWidth":280},
    'anime-inosuke-statue': {"source":"assets/shelf-anime-inosuke-statue.png","width":1168,"height":1680,"bounds":[156,49,889,1600],"displaySize":330,"displayWidth":280},
    'anime-giyu-statue': {"source":"assets/shelf-anime-giyu-statue.png","width":992,"height":2000,"bounds":[17,26,969,1892],"displaySize":330,"displayWidth":280},
    'pokemon-espeon-statue': {"source":"assets/shelf-pokemon-espeon-statue.png","width":1440,"height":1376,"bounds":[197,15,1051,1327],"displaySize":330,"displayWidth":280},
    'pokemon-arceus-statue': {"source":"assets/shelf-pokemon-arceus-statue.png","width":1408,"height":1408,"bounds":[320,18,848,1352],"displaySize":330,"displayWidth":280},
    'pokemon-machamp-statue': {"source":"assets/shelf-pokemon-machamp-statue.png","width":1408,"height":1408,"bounds":[189,1,1020,1380],"displaySize":330,"displayWidth":280},
    'pokemon-ninetales-statue': {"source":"assets/shelf-pokemon-ninetales-statue.png","width":1408,"height":1408,"bounds":[140,25,1196,1344],"displaySize":330,"displayWidth":280},
    'anime-luck-voltia-statue': {"source":"assets/shelf-anime-luck-voltia-statue-v2.png","width":1376,"height":1440,"bounds":[122,0,1201,1411],"displaySize":330,"displayWidth":280},
    'nee-doh-stack-statue': {"source":"assets/shelf-nee-doh-stack-statue.png","width":1408,"height":1408,"bounds":[317,40,817,1288],"displaySize":330,"displayWidth":280},
    'anime-megumi-statue': {"source":"assets/shelf-anime-megumi-statue-v2.png","width":1408,"height":1408,"bounds":[253,1,926,1377],"displaySize":330,"displayWidth":280},
    'anime-ichigo-statue': {"source":"assets/shelf-anime-ichigo-statue.png","width":1104,"height":1776,"bounds":[1,132,1103,1552],"displaySize":330,"displayWidth":280},
    'music-pop-singer-statue': {"source":"assets/shelf-music-pop-singer-statue.png","width":1680,"height":1184,"bounds":[300,10,949,1153],"displaySize":330,"displayWidth":280},
    'disney-lilo-stitch-statue': {"source":"assets/shelf-disney-lilo-stitch-statue.png","width":1504,"height":1312,"bounds":[130,46,1247,1230],"displaySize":330,"displayWidth":280},
    'disney-moana-statue': {"source":"assets/shelf-disney-moana-statue.png","width":992,"height":1984,"bounds":[25,53,967,1831],"displaySize":330,"displayWidth":280},
    'superhero-captain-marvel-statue': {"source":"assets/shelf-superhero-captain-marvel-statue.png","width":1296,"height":1520,"bounds":[19,11,1272,1455],"displaySize":330,"displayWidth":280},
    'superhero-black-panther-statue': {"source":"assets/shelf-superhero-black-panther-statue.png","width":1360,"height":1456,"bounds":[255,17,904,1401],"displaySize":330,"displayWidth":280},
    'superhero-batman-statue': {"source":"assets/shelf-superhero-batman-statue.png","width":1136,"height":1744,"bounds":[51,41,1042,1645],"displaySize":330,"displayWidth":280},
    'superhero-thanos-statue': {"source":"assets/shelf-superhero-thanos-statue.png","width":1200,"height":1600,"bounds":[82,51,1077,1472],"displaySize":330,"displayWidth":280},
    'superhero-wonder-woman-statue': {"source":"assets/shelf-superhero-wonder-woman-statue.png","width":1136,"height":1744,"bounds":[127,56,846,1618],"displaySize":330,"displayWidth":280},
    'superhero-green-lantern-statue': {"source":"assets/shelf-superhero-green-lantern-statue.png","width":1136,"height":1728,"bounds":[46,66,1005,1579],"displaySize":330,"displayWidth":280},
    'disney-camp-rock-statue': {"source":"assets/shelf-disney-camp-rock-statue.png","width":1600,"height":1200,"bounds":[265,5,1076,1178],"displaySize":330,"displayWidth":280},
    'superhero-flash-statue': {"source":"assets/shelf-superhero-flash-statue.png","width":2000,"height":992,"bounds":[510,0,1029,962],"displaySize":330,"displayWidth":280},
    'superhero-superman-statue': {"source":"assets/shelf-superhero-superman-statue.png","width":1792,"height":1008,"bounds":[319,0,1329,983],"displaySize":440,"displayWidth":440,"displayOffsetX":80},
    'superhero-hawkeye-statue': {"source":"assets/shelf-superhero-hawkeye-statue.png","width":1200,"height":1600,"bounds":[53,43,1038,1484],"displaySize":330,"displayWidth":280},
    'superhero-deadpool-statue': {"source":"assets/shelf-superhero-deadpool-statue.png","width":1232,"height":1600,"bounds":[199,82,859,1442],"displaySize":330,"displayWidth":280},
    'pokemon-lugia-statue': {"source":"assets/shelf-pokemon-lugia-statue.png","width":1408,"height":1408,"bounds":[209,17,1015,1360],"displaySize":330,"displayWidth":280},
    'pokemon-ash-statue': {"source":"assets/shelf-pokemon-ash-statue.png","width":1200,"height":1600,"bounds":[130,34,982,1516],"displaySize":330,"displayWidth":280},
    'pokemon-ho-oh-statue': {"source":"assets/shelf-pokemon-ho-oh-statue.png","width":1408,"height":1408,"bounds":[259,0,907,1385],"displaySize":330,"displayWidth":280},
    'pokemon-jigglypuff-statue': {"source":"assets/shelf-pokemon-jigglypuff-statue.png","width":1440,"height":1360,"bounds":[308,22,923,1283],"displaySize":330,"displayWidth":280},
    'pokemon-groudon-statue': {"source":"assets/shelf-pokemon-groudon-statue.png","width":1408,"height":1408,"bounds":[103,109,1241,1223],"displaySize":330,"displayWidth":280},
    'pokemon-entei-statue': {"source":"assets/shelf-pokemon-entei-statue.png","width":1344,"height":1472,"bounds":[67,15,1242,1403],"displaySize":330,"displayWidth":280},
    'michael-jackson-blue-bust': {source:'assets/shelf-michael-jackson-blue-bust.png',width:1152,height:1728,bounds:[203,44,749,1598],displaySize:330,displayWidth:280},
    'michael-jackson-gold-bust': {source:'assets/shelf-michael-jackson-gold-bust.png',width:1152,height:1728,bounds:[35,49,1100,1631],displaySize:330,displayWidth:280},
    'pokemon-mew-statue': {"source":"assets/shelf-pokemon-mew-statue.png","width":1392,"height":1424,"bounds":[202,8,992,1391],"displaySize":330,"displayWidth":280},
    'pokemon-mimikyu-statue': {"source":"assets/shelf-pokemon-mimikyu-statue.png","width":1248,"height":1584,"bounds":[247,1,866,1559],"displaySize":330,"displayWidth":280},
    'pokemon-umbreon-statue': {"source":"assets/shelf-pokemon-umbreon-statue.png","width":1280,"height":1536,"bounds":[101,18,1099,1468],"displaySize":330,"displayWidth":280},
    'pokemon-snorlax-statue': {"source":"assets/shelf-pokemon-snorlax-statue.png","width":1408,"height":1408,"bounds":[207,52,1016,1305],"displaySize":330,"displayWidth":280},
    'pokemon-lucario-statue': {"source":"assets/shelf-pokemon-lucario-statue.png","width":1136,"height":1744,"bounds":[93,24,963,1678],"displaySize":330,"displayWidth":280},
    'pokemon-gardevoir-statue': {"source":"assets/shelf-pokemon-gardevoir-statue.png","width":1104,"height":1792,"bounds":[59,93,1020,1648],"displaySize":330,"displayWidth":280},
    'pokemon-dragonite-statue': {"source":"assets/shelf-pokemon-dragonite-statue.png","width":1232,"height":1600,"bounds":[5,44,1227,1498],"displaySize":330,"displayWidth":280},
    'pokemon-rayquaza-statue': {"source":"assets/shelf-pokemon-rayquaza-statue.png","width":1408,"height":1408,"bounds":[160,19,1090,1362],"displaySize":330,"displayWidth":280},
    'pokemon-mewtwo-statue': {"source":"assets/shelf-pokemon-mewtwo-statue.png","width":1264,"height":1552,"bounds":[111,23,1084,1504],"displaySize":330,"displayWidth":280},
    'pokemon-garchomp-statue': {"source":"assets/shelf-pokemon-garchomp-statue.png","width":1408,"height":1408,"bounds":[101,50,1244,1292],"displaySize":330,"displayWidth":280},
    'pokemon-arcanine-statue': {"source":"assets/shelf-pokemon-arcanine-statue.png","width":1408,"height":1408,"bounds":[119,20,1204,1357],"displaySize":330,"displayWidth":280},
    'pokemon-squirtle-statue': {"source":"assets/shelf-pokemon-squirtle-statue.png","width":1408,"height":1408,"bounds":[107,80,1227,1275],"displaySize":330,"displayWidth":280},
    'pokemon-gengar-statue': {"source":"assets/shelf-pokemon-gengar-statue.png","width":1328,"height":1488,"bounds":[194,45,973,1392],"displaySize":330,"displayWidth":280},
    'pokemon-bulbasaur-statue': {"source":"assets/shelf-pokemon-bulbasaur-statue.png","width":1456,"height":1360,"bounds":[181,53,1124,1265],"displaySize":330,"displayWidth":280},
    'pokemon-charizard-statue': {"source":"assets/shelf-pokemon-charizard-statue.png","width":1552,"height":1264,"bounds":[49,17,1480,1232],"displaySize":430,"displayWidth":430},
    'pokemon-charmander-statue': {"source":"assets/shelf-pokemon-charmander-statue.png","width":1328,"height":1504,"bounds":[77,41,1187,1414],"displaySize":330,"displayWidth":280},
    'pokemon-gyarados-statue': {"source":"assets/shelf-pokemon-gyarados-statue.png","width":1408,"height":1408,"bounds":[268,7,923,1338],"displaySize":330,"displayWidth":280},
    pikachu: {source:'assets/shelf-collectibles-expansion.png',width:1254,height:1254,bounds:[368,28,238,284],displaySize:330,displayWidth:280},
    eevee: {source:'assets/shelf-collectibles-expansion.png',width:1254,height:1254,bounds:[667,13,229,303],displaySize:330,displayWidth:280},
    'superhero-winter-soldier-bust': {source:'assets/shelf-superhero-winter-soldier-bust.png',width:1152,height:1728,bounds:[34,50,1062,1604],displaySize:330,displayWidth:280},
    'superhero-hawkeye-bust': {source:'assets/shelf-superhero-hawkeye-bust.png',width:1264,height:1568,bounds:[184,8,946,1480],displaySize:330,displayWidth:280},
    'superhero-iron-man-bust': {source:'assets/shelf-superhero-iron-man-bust.png',width:1392,height:1424,bounds:[133,46,1046,1324],displaySize:330,displayWidth:280},
    'superhero-black-widow-bust': {source:'assets/shelf-superhero-black-widow-bust.png',width:1504,height:1312,bounds:[438,24,721,1248],displaySize:330,displayWidth:280},
    'superhero-captain-america-bust': {source:'assets/shelf-superhero-captain-america-bust.png',width:1264,height:1568,bounds:[128,13,998,1520],displaySize:330,displayWidth:280},
    'superhero-juggernaut-bust': {source:'assets/shelf-superhero-juggernaut-bust-v2.png',width:1248,height:1584,bounds:[31,15,1207,1534],displaySize:330,displayWidth:280},
    'sung-jin-woo': {source:'assets/shelf-sung-jin-woo-bust.png',width:1040,height:1888,bounds:[87,28,946,1800],displaySize:330,displayWidth:280},
    'superhero-sabretooth-bust': {source:'assets/shelf-superhero-sabretooth-bust.png',width:1408,height:1408,bounds:[130,12,1117,1358],displaySize:330,displayWidth:280},
    'superhero-spider-man-bust': {source:'assets/shelf-superhero-spider-man-bust.png',width:1408,height:1408,bounds:[339,49,827,1267],displaySize:330,displayWidth:280},
    'superhero-wolverine-bust': {source:'assets/shelf-superhero-wolverine-bust.png',width:1408,height:1408,bounds:[64,44,1022,1291],displaySize:330,displayWidth:280},
    'superhero-loki-bust': {source:'assets/shelf-superhero-loki-bust-v2.png',width:1152,height:1728,bounds:[59,20,1063,1660],displaySize:330,displayWidth:280},
    'superhero-hulk-bust': {source:'assets/shelf-superhero-hulk-bust-v2.png',width:1136,height:1728,bounds:[109,43,940,1619],displaySize:330,displayWidth:280},
    'superhero-thor-bust': {source:'assets/shelf-superhero-thor-bust-v2.png',width:1136,height:1728,bounds:[94,39,940,1630],displaySize:330,displayWidth:280},
    'disney-genie-bust': {source:'assets/shelf-disney-genie-bust.png',width:1312,height:1504,bounds:[228,41,858,1405]},
    'disney-prince-eric-bust': {source:'assets/shelf-disney-prince-eric-bust.png',width:1408,height:1408,bounds:[253,44,889,1290]},
    'disney-pocahontas-bust': {source:'assets/shelf-disney-pocahontas-bust.png',width:1600,height:1200,bounds:[414,26,730,1124]},
    'disney-elsa-bust': {source:'assets/shelf-disney-elsa-bust.png',width:1408,height:1408,bounds:[317,44,919,1318]},
    'disney-maleficent-bust': {source:'assets/shelf-disney-maleficent-bust.png',width:1408,height:1408,bounds:[322,10,757,1365],displaySize:330},
    'disney-evil-queen-bust': {source:'assets/shelf-disney-evil-queen-bust.png',width:1408,height:1408,bounds:[370,21,688,1348]},
    'disney-ursula-bust': {source:'assets/shelf-disney-ursula-bust.png',width:1408,height:1408,bounds:[447,49,815,1281]},
    'disney-jafar-bust': {source:'assets/shelf-disney-jafar-bust.png',width:1408,height:1408,bounds:[311,16,788,1325]},
    'disney-hans-bust': {source:'assets/shelf-disney-hans-bust.png',width:1408,height:1408,bounds:[192,37,1002,1303]},
    'disney-gaston-bust': {source:'assets/shelf-disney-gaston-bust.png',width:1408,height:1408,bounds:[78,43,1259,1288],displayWidth:300},
    'disney-aladdin-bust': {source:'assets/shelf-disney-aladdin-bust.png',width:1408,height:1408,bounds:[318,50,808,1299]},
    'disney-beast-bust': {source:'assets/shelf-disney-beast-bust.png',width:1408,height:1408,bounds:[215,20,952,1348]},
    'disney-hercules-bust': {source:'assets/shelf-disney-hercules-bust.png',width:1408,height:1408,bounds:[185,34,948,1335]},
    'disney-kristoff-bust': {source:'assets/shelf-disney-kristoff-bust.png',width:1408,height:1408,bounds:[237,44,947,1302]},
    'disney-snow-white-bust': {source:'assets/shelf-disney-snow-white-bust.png',width:1408,height:1408,bounds:[369,60,728,1268]},
    'disney-ariel-bust': {source:'assets/shelf-disney-ariel-bust.png',width:1408,height:1408,bounds:[286,88,861,1173]},
    'disney-tiana-bust': {source:'assets/shelf-disney-tiana-bust-v2.png',width:1408,height:1408,bounds:[365,40,955,1304]},
    'disney-cinderella-bust': {source:'assets/shelf-disney-cinderella-bust.png',width:1408,height:1408,bounds:[344,29,764,1338]},
    'disney-rapunzel-bust': {source:'assets/shelf-disney-rapunzel-bust.png',width:1408,height:1408,bounds:[289,26,801,1305],displaySize:330},
    'disney-belle-bust': {source:'assets/shelf-disney-belle-bust.png',width:1408,height:1408,bounds:[221,50,918,1300]},
    'disney-anna-bust': {source:'assets/shelf-disney-anna-bust.png',width:1408,height:1408,bounds:[217,35,940,1329]},
    'disney-jasmine-bust': {source:'assets/shelf-disney-jasmine-bust.png',width:1408,height:1408,bounds:[305,46,927,1311]},
    'disney-mulan-bust': {source:'assets/shelf-disney-mulan-bust.png',width:1408,height:1408,bounds:[344,40,844,1313]},
    'disney-aurora-bust': {source:'assets/shelf-disney-aurora-bust.png',width:1408,height:1408,bounds:[159,38,1115,1310],displayWidth:280},
    'growlithe': {source:'assets/shelf-growlithe.png',width:1200,height:1200,bounds:[249,87,708,1017]},
    'ash-pikachu': {source:'assets/shelf-ash-pikachu.png',width:896,height:1152,bounds:[106,58,732,1052]},
    'mew-console': {source:'assets/shelf-mew-console.png',width:1621,height:1280,bounds:[359,131,779,1048]},
    'charizard-flames': {source:'assets/shelf-charizard-flames.png',width:753,height:1285,bounds:[0,0,750,1257],displaySize:445,displayWidth:270},
    'bulbasaur-vines': {source:'assets/shelf-bulbasaur-vines.png',width:570,height:712,bounds:[39,22,516,652]},
    // Exclude the detached upper-right logo in the SVG presentation, preserving the supplied PNG.
    'gengar-flames': {source:'assets/shelf-gengar-flames.png',width:1080,height:1350,bounds:[105,172,853,1046],clip:'polygon(0 0, 77.777778% 0, 77.777778% 17.777778%, 100% 17.777778%, 100% 100%, 0 100%)'},
    'dragonite-pillow': {source:'assets/shelf-dragonite-pillow.png',width:1200,height:1200,bounds:[208,163,774,929]},
    'jdm-anime-supra': {source:'assets/shelf-jdm-anime-supra.png',width:1774,height:887,bounds:[7,116,1756,737]},
    'jdm-black-red-nsx': {source:'assets/shelf-jdm-black-red-nsx.png',width:1810,height:869,bounds:[12,82,1788,709]},
    'jdm-blue-skyline': {source:'assets/shelf-jdm-blue-skyline.png',width:1672,height:941,bounds:[27,179,1614,629]},
    'jdm-neon-gtr': {source:'assets/shelf-jdm-neon-gtr.png',width:1890,height:832,bounds:[19,108,1857,654]},
    'jdm-purple-green-supra': {source:'assets/shelf-jdm-purple-green-supra.png',width:1536,height:1024,bounds:[24,39,1508,900]},
    'jdm-red-skyline': {source:'assets/shelf-jdm-red-skyline.png',width:1871,height:841,bounds:[12,107,1858,646]},
    'six-seven': {source:'assets/shelf-six-seven.png',width:1403,height:1121,bounds:[195,62,1010,1025]},
    'asta': {source:'assets/shelf-asta.png',width:1146,height:1372,bounds:[157,0,833,1347]},
    'zoro': {source:'assets/shelf-zoro.png',width:1045,height:1505,bounds:[42,61,960,1398]},
    'sukuna': {source:'assets/shelf-sukuna.png',width:1131,height:1391,bounds:[70,18,1000,1364]},
    'midoriya': {source:'assets/shelf-midoriya.png',width:1199,height:1312,bounds:[62,15,1077,1282]},
    'highland-pumpkin': {source:'assets/shelf-highland-pumpkin.png',width:1145,height:1374,bounds:[121,13,894,1288]},
    'highland-sunflower-bow': {source:'assets/shelf-highland-sunflower-bow.png',width:1243,height:1266,bounds:[131,49,990,1176]},
    'highland-sunflower-bouquet': {source:'assets/shelf-highland-sunflower-bouquet.png',width:1237,height:1271,bounds:[76,26,1085,1206]},
    'highland-lavender-basket': {source:'assets/shelf-highland-lavender-basket.png',width:1236,height:1273,bounds:[121,21,1016,1210]},
    'highland-lavender-bow': {source:'assets/shelf-highland-lavender-bow.png',width:1234,height:1274,bounds:[103,9,1031,1247]},
    'archangel-michael': {source:'assets/shelf-archangel-michael.png',width:1254,height:1254,bounds:[283,17,689,1180]},
    'archangel-gabriel': {source:'assets/shelf-archangel-gabriel.png',width:1254,height:1254,bounds:[309,12,636,1228]},
    'uncle-sam': {source:'assets/shelf-uncle-sam.png',width:1254,height:1254,bounds:[395,14,487,1215]},
    'usa-eagle': {source:'assets/shelf-usa-eagle.png',width:1254,height:1254,bounds:[290,0,674,1254]},
    'usa-liberty': {source:'assets/shelf-usa-liberty.png',width:1254,height:1254,bounds:[408,5,443,1245]},
    'usa-bell': {source:'assets/shelf-usa-bell.png',width:1254,height:1254,bounds:[13,13,1231,1223]},
    'usa-top-hat': {source:'assets/shelf-usa-top-hat.png',width:1254,height:1254,bounds:[16,48,1226,1161]},
    'labubu-cream': {source:'assets/shelf-labubu-cream-front.png',width:1024,height:1536,bounds:[100,39,826,1456]},
    'labubu-pink': {source:'assets/shelf-labubu-pink-front.png',width:1024,height:1536,bounds:[120,32,784,1473]},
    'labubu-sage': {source:'assets/shelf-labubu-sage-front.png',width:1024,height:1536,bounds:[104,31,816,1465]},
    bingo: {source:'assets/shelf-bingo-reference.png',width:1024,height:1536,bounds:[60,34,907,1455]},
    chilli: {source:'assets/shelf-chilli.png',width:1254,height:1254,bounds:[278,6,689,1237]},
    bandit: {source:'assets/shelf-bandit.png',width:1254,height:1254,bounds:[291,9,662,1237]},
    'nola-snowball': {source:'assets/shelf-nola-snowball.png',width:1254,height:1254,bounds:[240,17,821,1222]},
    'nola-king-cake': {source:'assets/shelf-nola-king-cake-flat.png',width:1897,height:829,bounds:[37,93,1823,661],displayWidth:280},
    'nola-second-line': {source:'assets/shelf-nola-second-line.png',width:1254,height:1254,bounds:[77,9,1113,1235]},
    'nola-pelican': {source:'assets/shelf-nola-pelican.png',width:1254,height:1254,bounds:[229,20,840,1218]},
    'enchanted-rose': {source:'assets/shelf-enchanted-rose.png',width:1254,height:1254,bounds:[265,18,723,1165]},
    'open-bible': {"source":"assets/shelf-open-bible.png","width":1254,"height":1254,"bounds":[39,114,1180,1046]},
    'praying-hands': {"source":"assets/shelf-praying-hands.png","width":1254,"height":1254,"bounds":[245,23,767,1210]},
    'peace-dove': {"source":"assets/shelf-peace-dove.png","width":1254,"height":1254,"bounds":[150,12,977,1229]},
    'holy-family': {"source":"assets/shelf-holy-family.png","width":1254,"height":1254,"bounds":[93,3,1068,1223]},
    'good-shepherd': {"source":"assets/shelf-good-shepherd.png","width":1254,"height":1254,"bounds":[142,11,974,1232]},
    "squishy-aqua-waves": {"source":"assets/shelf-squishy-aqua-waves.png?v=20261111-patterns-v4","width":1126,"height":1397,"bounds":[30,251,1051,877],"directImage":true},
    "squishy-peach-hearts": {"source":"assets/shelf-squishy-peach-hearts.png?v=20261111-patterns-v4","width":1287,"height":1222,"bounds":[32,103,1218,1027],"directImage":true},
    "squishy-cherry-dots": {"source":"assets/shelf-squishy-cherry-dots.png?v=20261111-patterns-v4","width":1312,"height":1199,"bounds":[51,89,1209,1021],"directImage":true},
    "squishy-tangerine-swirl": {"source":"assets/shelf-squishy-tangerine-swirl.png?v=20261111-patterns-v4","width":1126,"height":1397,"bounds":[31,249,1053,883],"directImage":true},
    'squishy-pink': {source:'assets/shelf-squishy-pink.png',width:1254,height:1254,bounds:[29,62,1196,1153],directImage:true},
    'squishy-blue': {source:'assets/shelf-squishy-blue.png',width:1254,height:1254,bounds:[24,37,1207,1185],directImage:true},
    'squishy-gold': {source:'assets/shelf-squishy-gold.png',width:1254,height:1254,bounds:[13,17,1229,1219],directImage:true},
    'highland-cow': {source:'assets/shelf-highland-cow.png',width:1254,height:1254,bounds:[152,32,986,1189]},
    itachi: {source:'assets/shelf-itachi-bust.png',width:977,height:1609,bounds:[30,68,920,1489]},
    sasuke: {source:'assets/shelf-sasuke-bust.png',width:1145,height:1374,bounds:[176,11,782,1333]},
    madara: {source:'assets/shelf-madara-bust.png',width:1254,height:1254,bounds:[193,5,951,1243]},
    kakashi: {source:'assets/shelf-kakashi-bust.png',width:1054,height:1492,bounds:[88,10,844,1467]},
    sakura: {source:'assets/shelf-sakura-bust.png',width:1254,height:1254,bounds:[270,8,729,1235]},
    muzan: {source:'assets/shelf-muzan-bust.png',width:1254,height:1254,bounds:[115,25,1067,1206]},
    rengoku: {source:'assets/shelf-rengoku-bust.png',width:1254,height:1254,bounds:[78,16,1130,1227]},
    mitsuri: {source:'assets/shelf-mitsuri-bust.png',width:1188,height:1324,bounds:[12,8,1159,1300]},
    muichiro: {source:'assets/shelf-muichiro-bust.png',width:1254,height:1254,bounds:[72,30,1110,1197]},
    gojo: {source:'assets/shelf-gojo.png',width:1254,height:1254,bounds:[244,31,748,1189]},
    peppa: {source:'assets/shelf-peppa.png',width:1254,height:1254,bounds:[257,22,729,1207]},
    anya: {source:'assets/shelf-anya.png',width:1254,height:1254,bounds:[279,4,677,1228]},
    frieren: {source:'assets/shelf-frieren.png',width:1254,height:1254,bounds:[295,6,682,1237]},
    bluey: {source:'assets/shelf-bluey.png',width:1254,height:1254,bounds:[280,6,781,1242]},
    sonic: {source:'assets/shelf-sonic.png',width:1254,height:1254,bounds:[299,29,763,1193]},
    'hello-kitty': {source:'assets/shelf-hello-kitty.png',width:1254,height:1254,bounds:[255,52,799,1159]},
    'harvest-gnome': {"source":"assets/shelf-harvest-gnome.png","width":1254,"height":1254,"bounds":[292,18,683,1219]},
    'scarecrow': {"source":"assets/shelf-scarecrow.png","width":1254,"height":1254,"bounds":[226,0,867,1254]},
    'acorn-house': {"source":"assets/shelf-acorn-house.png","width":1254,"height":1254,"bounds":[180,25,922,1192]},
    'apple-basket': {"source":"assets/shelf-apple-basket.png","width":1254,"height":1254,"bounds":[129,48,1060,1158]},
    'pumpkin-pie': {"source":"assets/shelf-pumpkin-pie.png","width":1254,"height":1254,"bounds":[116,207,1023,873]},
    'friendly-ghost': {"source":"assets/shelf-friendly-ghost.png","width":1254,"height":1254,"bounds":[220,70,839,1119]},
    'witch-cat': {"source":"assets/shelf-witch-cat.png","width":1254,"height":1254,"bounds":[285,20,731,1209]},
    'candy-cauldron': {"source":"assets/shelf-candy-cauldron.png","width":1254,"height":1254,"bounds":[152,55,938,1143]},
    'haunted-cottage': {"source":"assets/shelf-haunted-cottage.png","width":1254,"height":1254,"bounds":[155,15,1014,1199]},
    'bat-figurine': {"source":"assets/shelf-bat-figurine.png","width":1254,"height":1254,"bounds":[254,9,791,1230]},
    'sloth': {"source":"assets/shelf-sloth.png","width":1254,"height":1254,"bounds":[186,12,935,1224]},
    'koala': {"source":"assets/shelf-koala.png","width":1254,"height":1254,"bounds":[106,8,1053,1239]},
    'dachshund': {"source":"assets/shelf-dachshund.png","width":1254,"height":1254,"bounds":[36,68,1191,1122]},
    'raccoon': {"source":"assets/shelf-raccoon.png","width":1254,"height":1254,"bounds":[117,5,1047,1227]},
    'flamingo': {"source":"assets/shelf-flamingo.png","width":1254,"height":1254,"bounds":[367,13,623,1228]},
    'chameleon': {"source":"assets/shelf-chameleon.png","width":1254,"height":1254,"bounds":[201,14,927,1227]},
    'jukebox': {"source":"assets/shelf-jukebox.png","width":1254,"height":1254,"bounds":[203,5,853,1240]},
    'sewing-machine': {"source":"assets/shelf-sewing-machine.png","width":1254,"height":1254,"bounds":[5,15,1248,1216]},
    'gramophone': {"source":"assets/shelf-gramophone.png","width":1254,"height":1254,"bounds":[154,8,995,1239]},
    'vintage-tv': {"source":"assets/shelf-vintage-tv.png","width":1254,"height":1254,"bounds":[61,10,1141,1235]},
    'carousel-horse': {"source":"assets/shelf-carousel-horse.png","width":1254,"height":1254,"bounds":[130,3,999,1241]},
    'koi': {"source":"assets/shelf-koi.png","width":1254,"height":1254,"bounds":[278,10,812,1234]},
    'lotus-bowl': {"source":"assets/shelf-lotus-bowl.png","width":1254,"height":1254,"bounds":[17,152,1221,956]},
    'chess-knight': {"source":"assets/shelf-chess-knight.png","width":1254,"height":1254,"bounds":[293,7,674,1240]},
    'ornate-key': {"source":"assets/shelf-ornate-key.png","width":1254,"height":1254,"bounds":[375,7,501,1242]},
    'coffee-grinder': {"source":"assets/shelf-coffee-grinder.png","width":1254,"height":1254,"bounds":[54,7,1171,1247]},
    'ramen-bowl': {"source":"assets/shelf-ramen-bowl.png","width":1254,"height":1254,"bounds":[34,150,1209,987]},
    'sushi-plate': {"source":"assets/shelf-sushi-plate.png","width":1254,"height":1254,"bounds":[4,262,1247,777]},
    'windmill': {"source":"assets/shelf-windmill.png","width":1254,"height":1254,"bounds":[162,11,927,1232]},
    'capybara': {"source":"assets/shelf-capybara.png","width":1254,"height":1254,"bounds":[271,83,708,1095]},
    'otter': {"source":"assets/shelf-otter.png","width":1254,"height":1254,"bounds":[334,64,632,1130]},
    'frog-prince': {"source":"assets/shelf-frog-prince.png","width":1254,"height":1254,"bounds":[206,49,847,1157]},
    'sleeping-cat': {"source":"assets/shelf-sleeping-cat.png","width":1254,"height":1254,"bounds":[54,197,1167,891]},
    'hummingbird': {"source":"assets/shelf-hummingbird.png","width":1254,"height":1254,"bounds":[333,58,740,1142]},
    'gumball-machine': {"source":"assets/shelf-gumball-machine.png","width":1254,"height":1254,"bounds":[309,19,633,1202]},
    'retro-radio': {"source":"assets/shelf-retro-radio.png","width":1254,"height":1254,"bounds":[37,176,1187,924]},
    'typewriter': {"source":"assets/shelf-typewriter.png","width":1254,"height":1254,"bounds":[61,81,1158,1114]},
    'lava-lamp': {"source":"assets/shelf-lava-lamp.png","width":1254,"height":1254,"bounds":[432,46,386,1163]},
    'rotary-phone': {"source":"assets/shelf-rotary-phone.png","width":1254,"height":1254,"bounds":[38,130,1194,999]},
    'seahorse': {"source":"assets/shelf-seahorse.png","width":1254,"height":1254,"bounds":[410,45,475,1165]},
    'kraken': {"source":"assets/shelf-kraken.png","width":1254,"height":1254,"bounds":[148,129,968,997]},
    'unicorn': {"source":"assets/shelf-unicorn.png","width":1254,"height":1254,"bounds":[251,32,755,1149]},
    'wizard-hat': {"source":"assets/shelf-wizard-hat.png","width":1254,"height":1254,"bounds":[213,60,832,1102]},
    'dragon-egg': {"source":"assets/shelf-dragon-egg.png","width":1254,"height":1254,"bounds":[280,62,707,1122]},
    'macaron-tower': {"source":"assets/shelf-macaron-tower.png","width":1254,"height":1254,"bounds":[205,66,845,1129]},
    'honey-pot': {"source":"assets/shelf-honey-pot.png","width":1254,"height":1254,"bounds":[124,109,1064,1060]},
    'rubiks-cube': {"source":"assets/shelf-rubiks-cube.png","width":1254,"height":1254,"bounds":[92,77,1070,1111]},
    'nesting-doll': {"source":"assets/shelf-nesting-doll.png","width":1254,"height":1254,"bounds":[288,43,698,1167]},
    'paperweight': {"source":"assets/shelf-paperweight.png","width":1254,"height":1254,"bounds":[153,132,948,983]},
    'sailor-moon': {source:'assets/shelf-sailor-moon.png',width:1254,height:1254,bounds:[237,10,785,1236]},
    rumi: {source:'assets/shelf-rumi-bust.png',width:1024,height:1536,bounds:[218,25,594,1462]},
    'nezuko': {"source":"assets/shelf-nezuko.png","width":1254,"height":1254,"bounds":[137,36,982,1189]},
    'red-panda': {"source":"assets/shelf-red-panda.png","width":1254,"height":1254,"bounds":[217,68,818,1092]},
    'penguin': {"source":"assets/shelf-penguin.png","width":1254,"height":1254,"bounds":[258,89,741,1083]},
    'axolotl': {"source":"assets/shelf-axolotl.png","width":1254,"height":1254,"bounds":[135,122,993,1020]},
    'hedgehog': {"source":"assets/shelf-hedgehog.png","width":1254,"height":1254,"bounds":[186,143,883,977]},
    'lucky-cat': {"source":"assets/shelf-lucky-cat.png","width":1254,"height":1254,"bounds":[280,95,800,1059]},
    'terrarium': {"source":"assets/shelf-terrarium.png","width":1254,"height":1254,"bounds":[265,110,724,1031]},
    'mushroom-house': {"source":"assets/shelf-mushroom-house.png","width":1254,"height":1254,"bounds":[203,94,852,1061]},
    'lantern': {"source":"assets/shelf-lantern.png","width":1254,"height":1254,"bounds":[330,53,603,1102]},
    'music-box': {"source":"assets/shelf-music-box.png","width":1254,"height":1254,"bounds":[265,75,757,1090]},
    'teacup': {"source":"assets/shelf-teacup.png","width":1254,"height":1254,"bounds":[78,283,1098,769]},
    'rubber-duck': {"source":"assets/shelf-rubber-duck.png","width":1254,"height":1254,"bounds":[245,190,763,895]},
    'origami-crane': {"source":"assets/shelf-origami-crane.png","width":1254,"height":1254,"bounds":[199,123,958,1016]},
    'ammonite': {"source":"assets/shelf-ammonite.png","width":1254,"height":1254,"bounds":[241,98,791,1075]},
    'geode': {"source":"assets/shelf-geode.png","width":1254,"height":1254,"bounds":[306,123,687,1023]},
    'message-bottle': {"source":"assets/shelf-message-bottle.png","width":1254,"height":1254,"bounds":[378,73,508,1109]},
    'jewelry-box': {"source":"assets/shelf-jewelry-box.png","width":1254,"height":1254,"bounds":[149,193,963,891]},
    'snowman': {"source":"assets/shelf-snowman.png","width":1254,"height":1254,"bounds":[266,85,696,1085]},
    'pumpkin-lantern': {"source":"assets/shelf-pumpkin-lantern.png","width":1254,"height":1254,"bounds":[192,120,876,991]},
    'sandcastle': {"source":"assets/shelf-sandcastle.png","width":1254,"height":1254,"bounds":[141,86,977,1065]},
    'luffy': {"source":"assets/shelf-luffy.png","width":1254,"height":1254,"bounds":[234,55,771,1155]},
    'daisy-vase': {"source":"assets/shelf-daisy-vase.png","width":1254,"height":1254,"bounds":[266,146,743,990]},
    'ceramic-fox': { source:'assets/shelf-ceramic-fox.png', width:1254, height:1254, bounds:[301,74,690,1093] },
    succulent: { source:'assets/shelf-succulent.png', width:1254, height:1254, bounds:[249,108,765,1044] },
    hourglass: { source:'assets/shelf-hourglass.png', width:1254, height:1254, bounds:[343,75,574,1086] },
    'mantel-clock': { source:'assets/shelf-mantel-clock.png', width:1254, height:1254, bounds:[64,156,1146,943] },
    tanjiro: { source:'assets/shelf-tanjiro-bust.png', width:1254, height:1254, bounds:[228,22,835,1215] },
    'all-might': {"source":"assets/shelf-all-might-v2.png","width":1136,"height":1744,"bounds":[132,23,909,1640],"displaySize":330,"displayWidth":280},
    naruto: { source:'assets/shelf-naruto.png', width:1120, height:1405, bounds:[44,7,1066,1376] }
  };
  // Individually framed viewports retain transparent gutters between the new sprites.
  const expansion = {
    goku:[40,8,227,306], pikachu:[368,28,238,284], eevee:[667,13,229,303],
    'crystal-dragon':[977,6,243,309], 'moon-astronaut':[40,319,241,306],
    'race-car':[298,412,317,183], 'ship-bottle':[629,378,352,237],
    'knight-helmet':[1004,314,237,318], streetcar:[20,680,304,240],
    saxophone:[386,602,169,326], pinball:[653,622,234,310],
    'snow-globe':[972,634,251,297], 'owl-books':[25,924,264,320]
  };
  const discovery = {
    trumpet:[506,54,285,277],
    microscope:[29,338,189,310], telescope:[249,341,242,307], dna:[536,340,167,309],
    atom:[752,341,245,309], 'earth-globe':[1016,340,222,310],
    'hot-air-balloon':[16,653,211,304], compass:[252,651,225,291],
    lighthouse:[505,651,209,306], biplane:[718,696,296,241], 'steam-train':[1014,681,240,257],
    'treasure-chest':[8,961,245,279], phoenix:[268,938,236,303], potion:[523,955,190,288],
    beignets:[718,988,299,252], cupcake:[1026,943,213,299]
  };
  function sprite(id, thumbnail = false, original = false) {
    const item = items.find(item => item.id === id);
    if (!item) return '<span class="shelf-empty" aria-label="Empty spot"></span>';
    const asset = standalone[item.id] || (expansion[item.id] ? { source:'assets/shelf-collectibles-expansion.png', width:1254, height:1254, bounds:expansion[item.id] } : null) || (discovery[item.id] ? { source:'assets/shelf-collectibles-discovery.png', width:1254, height:1254, bounds:discovery[item.id] } : null);
    const [sourceX,sourceY,w,h] = asset ? asset.bounds : bounds[item.row * 6 + item.column];
    // Card files contain just this collectible, including its transparent edges.
    // Keep using the native bounds below so its scale and baseline match the full-size art.
    const cropped = thumbnail && !original && !asset?.clip;
    const source = cropped ? 'assets/chooser-previews/objects/' + id + '.webp' : asset?.source || 'assets/shelf-collectibles.png';
    const x = cropped ? 0 : sourceX, y = cropped ? 0 : sourceY;
    const sheetWidth = cropped ? w : (asset?.width || 1254);
    const sheetHeight = cropped ? h : (asset?.height || 1254);
    const car = item.category === 'JDM Model Cars';
    if (car && thumbnail) return `<svg class="shelf-object shelf-car-thumbnail" role="img" aria-label="${item.name}" viewBox="${x} ${y} ${w} ${h}"><image href="${source}" width="${sheetWidth}" height="${sheetHeight}"/></svg>`;
    const anime = item.category === 'Anime' || item.category === 'Jujutsu Kaisen';
    // Every collectible shares the statue sizing and bottom baseline. Wide pieces
    // retain their proportions and stay inside the space between neighboring slots.
    // The low-profile cake uses more of its slot's horizontal gap, without
    // stretching the plate or moving its contact point off the shared baseline.
    // Dumplings share a smaller basket width, while retaining bitmap proportions
    // and a slightly lower contact point so the rounded basket sits on the ledge.
    const dumpling = item.category === 'Squishy Toys' && id.startsWith('squishy-') && id !== 'squishy-butter-stack';
    const scale = asset?.displayHeight ? asset.displayHeight / h : Math.min((thumbnail ? 330 : (asset?.displaySize || 330)) / Math.max(w,h), (dumpling ? 160 : (asset?.displayWidth || (car ? 270 : 240))) / w);
    const height = 350;
    const bottom = dumpling && !thumbnail ? -8 : 4;
    if (asset?.directImage || anime || item.category === 'Superheroes' || id === 'peace-sign-girl' || id === 'verity-statue' || id.startsWith('toy-story-')) {
      // Render the original bitmap directly at its final layout size, without SVG/filter rasterization.
      return `<div class="shelf-object shelf-direct-image${anime ? ' shelf-object-anime' : ''}${asset?.displaySize && !thumbnail ? ' shelf-tall-object' : ''}" role="img" aria-label="${item.name}" style="position:relative;filter:none;aspect-ratio:220 / 350"><div style="position:absolute;overflow:hidden;left:${((220-w*scale)/2 + (thumbnail ? 0 : (asset?.displayOffsetX || 0)))/220*100}%;bottom:${bottom/350*100}%;width:${w*scale/220*100}%;height:${h*scale/350*100}%"><img alt="" src="${source}" style="position:absolute;max-width:none;width:${sheetWidth/w*100}%;height:${sheetHeight/h*100}%;left:${-x/w*100}%;top:${-y/h*100}%;image-rendering:auto${asset?.clip ? `;clip-path:${asset.clip};clip-rule:nonzero` : ''}"></div></div>`;
    }
    return `<svg class="shelf-object${anime ? ' shelf-object-anime' : ''}${asset?.displaySize && !thumbnail ? ' shelf-tall-object' : ''}" style="aspect-ratio:220 / ${height}" role="img" aria-label="${item.name}" viewBox="0 0 220 ${height}"><svg x="${(220-w*scale)/2 + (thumbnail ? 0 : (asset?.displayOffsetX || 0))}" y="${height-4-h*scale}" width="${w*scale}" height="${h*scale}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image href="${source}" width="${sheetWidth}" height="${sheetHeight}"${asset?.clip ? ` style="clip-path:${asset.clip};clip-rule:nonzero"` : ''}/></svg></svg>`;
  }
  function art(value, interactive = false, active = 0) {
    const state = clean(value);
    return `<div class="collectible-shelf${interactive ? ' shelf-preview' : ''}${state.slots.some(id => id.startsWith('jdm-')) ? ' shelf-has-cars' : ''}${state.slots.some(id => id.startsWith('michael-jackson-') || id.startsWith('superhero-') || id.startsWith('pokemon-') || ['pikachu','eevee'].includes(id)) ? ' shelf-has-superheroes' : ''}" data-shelf-theme="${state.theme}"><div class="shelf-objects">${state.slots.map((id, index) => interactive
      ? `<button type="button" data-shelf-slot="${index}" aria-pressed="${index === active}" aria-label="${['Left','Middle','Right'][index]} spot: ${name(id)}">${sprite(id)}<span class="shelf-slot-label">${['Left','Middle','Right'][index]}</span></button>`
      : `<div class="shelf-display-slot">${sprite(id)}</div>`).join('')}</div><div class="shelf-board" aria-hidden="true"></div></div>`;
  }
  function render(session, side = 'left') {
    if (!session?.authenticated) return '';
    side = side === 'right' ? 'right' : 'left';
    const value = side === 'right' ? session.homeShelfRight : session.homeShelf;
    const suffix = side === 'right' ? 'Right' : '';
    const label = side === 'right' ? 'Right' : 'Left';
    // Keep a hover/touch target in the same position when a shelf is hidden.
    const visibility = enabled => `<div class="shelf-visibility-zone"><div class="shelf-visibility-controls"><button type="button" class="outline-btn" data-shelf-side="${side}" data-action="${enabled ? 'hide' : 'show'}CollectibleShelf">${enabled ? 'Hide' : 'Show'} ${label.toLowerCase()} shelf</button><span role="status"></span></div></div>`;
    if (!clean(value).enabled) return `<div class="shelf-restore" data-shelf-side="${side}">${visibility(false)}</div>`;
    return `<section class="home-collectible-shelf" data-shelf-side="${side}" aria-label="Your ${side} collectible shelf">${art(value)}${visibility(true)}<button class="shelf-customize" type="button" popovertarget="shelfSettingsMenu${suffix}" aria-label="${label} shelf settings" title="${label} shelf settings" aria-expanded="false" aria-controls="shelfSettingsMenu${suffix}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3-.6 2.4-2 .9-2.2-.7-2 3.4 1.7 1.7v2.6L2.2 15l2 3.4 2.2-.7 2 .9L9 21h4l.6-2.4 2-.9 2.2.7 2-3.4-1.7-1.7v-2.6L19.8 9l-2-3.4-2.2.7-2-.9L13 3Z"/><circle cx="11" cy="12" r="3"/></svg></button><div id="shelfSettingsMenu${suffix}" class="shelf-settings-menu" popover="auto" aria-label="${label} shelf settings"><button type="button" data-shelf-side="${side}" data-action="collectibleShelf">Customize shelf</button></div></section>`;
  }
  const gearHideTimers = new WeakMap();
  function scheduleGearHide(gear) {
    clearTimeout(gearHideTimers.get(gear));
    gear.classList.remove('is-idle');
    gear.classList.add('is-recent');
    gearHideTimers.set(gear, setTimeout(() => {
      if (!gear.isConnected || document.querySelector('.shelf-dialog') || gear.getAttribute('aria-expanded') === 'true' || gear.matches(':focus-visible')) return;
      gear.classList.remove('is-recent'); gear.classList.add('is-idle');
      if (document.activeElement === gear) gear.blur();
    },3000));
  }
  function restoreGear(keyboard, side = 'left') {
    const gear = document.querySelector('.home-collectible-shelf[data-shelf-side="'+side+'"] .shelf-customize');
    if (!gear) { document.querySelector('.header-account-summary')?.focus(); return; }
    gear.focus({ preventScroll:true });
    clearTimeout(gearHideTimers.get(gear));
    if (keyboard) return;
    scheduleGearHide(gear);
  }
  function open({ selected, save, onSave, side = 'left' }) {
    if (document.querySelector('.shelf-dialog')) return;
    document.querySelectorAll('.shelf-settings-menu:popover-open').forEach(menu => menu.hidePopover());
    let draft=clean(selected), active=0, saving=false, tab='objects';
    const pages={objects:0,styles:0}, searches={objects:'',styles:''};
    const pageSizes={objects:0,styles:0}, anchors={objects:null,styles:null};
    const opener=document.activeElement, keyboard=!!opener?.matches(':focus-visible');
    const dialog=document.createElement('dialog');
    dialog.className='launch-scene-dialog shelf-dialog';
    dialog.setAttribute('aria-labelledby','shelfTitle');
    dialog.innerHTML='<div class="launch-scene-dialog-heading"><h2 id="shelfTitle">Your collectible shelf</h2><button type="button" class="outline-btn" data-shelf-close aria-label="Close shelf chooser">✕</button></div><div class="shelf-preview-area"><div id="shelfPreview"></div><div class="shelf-preview-controls"><p>Choose a spot, then pick an object.</p><button type="button" class="outline-btn" id="shelfClearSlot">Clear selected spot</button><label class="shelf-show"><input id="shelfEnabled" type="checkbox"> Show shelf</label></div></div><div class="shelf-tabs" role="tablist" aria-label="Customize shelf"><button type="button" id="shelfObjectsTab" role="tab" data-shelf-tab="objects" aria-controls="shelfObjectsPanel">Objects</button><button type="button" id="shelfStylesTab" role="tab" data-shelf-tab="styles" aria-controls="shelfStylesPanel">Shelf Styles</button></div><div class="shelf-filters"><label><span id="shelfSearchLabel">Search objects</span><input id="shelfSearch" type="search" autocomplete="off"></label><label id="shelfCategoryLabel">Category<select id="shelfCategory"><option value="">All categories</option>'+[...new Set(rows.map(([category])=>category))].sort().map(category=>'<option>'+category+'</option>').join('')+'</select></label></div><p id="shelfResults" role="status"></p><div class="shelf-browse-area"><section id="shelfObjectsPanel" role="tabpanel" aria-labelledby="shelfObjectsTab"><div id="shelfChoices" class="shelf-choice-grid"></div></section><section id="shelfStylesPanel" role="tabpanel" aria-labelledby="shelfStylesTab" hidden><div class="shelf-theme-grid"></div></section></div><nav class="shelf-pagination" aria-label="Choice pages"><button type="button" class="outline-btn" id="shelfPrevious">Previous</button><span id="shelfPageStatus" role="status"></span><button type="button" class="outline-btn" id="shelfNext">Next</button></nav><div class="shelf-dialog-actions"><span id="shelfSaveStatus" role="status"></span><button type="button" class="outline-btn" data-shelf-close>Cancel</button><button type="button" class="primary-btn" id="saveShelf">Save shelf</button></div>';
    dialog.querySelector('#shelfTitle').textContent = side === 'right' ? 'Your right collectible shelf' : 'Your left collectible shelf';
    document.body.append(dialog);
    const preview=dialog.querySelector('#shelfPreview'), choices=dialog.querySelector('#shelfChoices'), themeChoices=dialog.querySelector('.shelf-theme-grid'), search=dialog.querySelector('#shelfSearch'), category=dialog.querySelector('#shelfCategory');
    dialog.querySelector('#shelfEnabled').checked=draft.enabled;
    choices.addEventListener('error', event => {
      const card = event.target.closest?.('[data-shelf-item]');
      if (!card || card.dataset.originalArt) return;
      card.dataset.originalArt = 'true';
      card.querySelector('.shelf-object').outerHTML = sprite(card.dataset.shelfItem, true, true);
    }, true);
    const browse=dialog.querySelector('.shelf-browse-area');
    // Measure the space left after real fonts, controls, zoom and preview layout.
    const pageSize=()=>{
      const style=getComputedStyle(browse);
      const cardHeight=parseFloat(style.getPropertyValue('--shelf-card-height')) || 154;
      const columns=Math.max(1,Math.min(tab==='styles'?3:4,Math.floor((browse.clientWidth-8+8)/(tab==='styles'?178:120))));
      const rowCount=Math.max(1,Math.min(3,Math.floor((browse.clientHeight-8+8)/(cardHeight+8))));
      browse.style.setProperty('--shelf-columns',columns);
      return columns*rowCount;
    };
    const update=({layoutOnly=false}={})=>{
      const focused=document.activeElement;
      const focusedId=focused?.dataset?.shelfItem || focused?.dataset?.shelfThemeChoice;
      const scrollTop=browse.scrollTop, dialogScrollTop=dialog.scrollTop;
      if(!layoutOnly)preview.innerHTML=art(draft,true,active);
      dialog.querySelectorAll('[data-shelf-tab]').forEach(button=>{
        const selected=button.dataset.shelfTab===tab;
        button.setAttribute('aria-selected',String(selected)); button.tabIndex=selected?0:-1;
      });
      dialog.querySelector('#shelfObjectsPanel').hidden=tab!=='objects';
      dialog.querySelector('#shelfStylesPanel').hidden=tab!=='styles';
      dialog.querySelector('#shelfCategoryLabel').hidden=tab!=='objects';
      dialog.querySelector('#shelfSearchLabel').textContent=tab==='objects'?'Search objects':'Search shelves';
      search.placeholder=tab==='objects'?'Search '+items.length+' collectibles…':'Search shelf styles…';
      const terms=searches[tab].toLowerCase().trim().split(/\s+/).filter(Boolean);
      const pool=tab==='objects'?items.filter(item=>!category.value || item.category===category.value || (category.value==='Christmas' && item.id==='holy-family')).sort((a,b)=>a.name.localeCompare(b.name)):[...themes].sort((a,b)=>a.name.localeCompare(b.name));
      const matches=pool.filter(item=>terms.every(term=>(item.name+' '+(item.category||'')+(item.id==='holy-family'?' Christmas':'')).toLowerCase().includes(term)));
      const size=pageSize(), count=Math.max(1,Math.ceil(matches.length/size));
      // A page number is not a stable browsing position when capacity changes.
      // Keep the focused object (or the original leading object) on screen.
      if(layoutOnly || (pageSizes[tab] && pageSizes[tab]!==size)){
        const anchor=layoutOnly && focusedId ? focusedId : anchors[tab];
        const index=matches.findIndex(item=>item.id===anchor);
        if(index>=0)pages[tab]=Math.floor(index/size);
        if(layoutOnly && focusedId)anchors[tab]=focusedId;
      }
      pageSizes[tab]=size;
      pages[tab]=Math.min(pages[tab],count-1);
      const visible=matches.slice(pages[tab]*size,(pages[tab]+1)*size);
      if(!layoutOnly)anchors[tab]=visible[0]?.id || null;
      choices.innerHTML=tab==='objects'?visible.map(item=>'<button type="button" data-shelf-item="'+item.id+'" aria-pressed="'+(draft.slots[active]===item.id)+'">'+sprite(item.id,true)+'<strong>'+item.name+'</strong></button>').join(''):'';
      themeChoices.innerHTML=tab==='styles'?visible.map(theme=>'<button type="button" data-shelf-theme-choice="'+theme.id+'" aria-pressed="'+(draft.theme===theme.id)+'"><span class="collectible-shelf" data-shelf-theme="'+theme.id+'" aria-hidden="true"><span class="shelf-board" style="background-image:url(assets/chooser-previews/shelves/'+theme.id+'.webp)"></span></span><strong>'+theme.name+'</strong></button>').join(''):'';
      dialog.querySelector('#shelfResults').textContent=matches.length?matches.length+' '+(tab==='objects'?'objects · '+['Left','Middle','Right'][active]+' spot':'shelf styles'):'No matches. Try another search or category.';
      dialog.querySelector('#shelfPageStatus').textContent='Page '+(pages[tab]+1)+' of '+count;
      dialog.querySelector('#shelfPrevious').disabled=saving || pages[tab]===0;
      dialog.querySelector('#shelfNext').disabled=saving || pages[tab]===count-1;
      dialog.querySelector('#shelfClearSlot').disabled=saving || draft.slots[active]==='none';
      if(layoutOnly){
        if(focusedId){
          const attribute=tab==='objects'?'data-shelf-item':'data-shelf-theme-choice';
          browse.querySelector('['+attribute+'="'+focusedId+'"]')?.focus({preventScroll:true});
        }
        browse.scrollTop=scrollTop;
        dialog.scrollTop=dialogScrollTop;
      }else browse.scrollTop=0;
    };
    const switchTab=value=>{if(saving)return;tab=value;search.value=searches[tab];update();};
    dialog.querySelector('.shelf-tabs').addEventListener('click',event=>{
      const button=event.target.closest('[data-shelf-tab]');if(button)switchTab(button.dataset.shelfTab);
    });
    dialog.querySelector('.shelf-tabs').addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();switchTab(event.key==='Home'?'objects':event.key==='End'?'styles':tab==='objects'?'styles':'objects');
      dialog.querySelector('[aria-selected="true"]').focus();
    });
    preview.addEventListener('click',event=>{
      const button=event.target.closest('[data-shelf-slot]');if(!button || saving)return;
      active=Number(button.dataset.shelfSlot);update();preview.querySelector('[data-shelf-slot="'+active+'"]').focus();
    });
    choices.addEventListener('click',event=>{
      const button=event.target.closest('[data-shelf-item]');if(!button || saving)return;
      const id=button.dataset.shelfItem;draft.slots[active]=id;update();choices.querySelector('[data-shelf-item="'+id+'"]')?.focus();
    });
    themeChoices.addEventListener('click',event=>{
      const button=event.target.closest('[data-shelf-theme-choice]');if(!button || saving)return;
      draft.theme=button.dataset.shelfThemeChoice;update();themeChoices.querySelector('[data-shelf-theme-choice="'+draft.theme+'"]')?.focus();
    });
    search.addEventListener('input',()=>{searches[tab]=search.value;pages[tab]=0;anchors[tab]=null;update();});
    category.addEventListener('change',()=>{pages.objects=0;anchors.objects=null;update();});
    for(const [id,delta] of [['shelfPrevious',-1],['shelfNext',1]])dialog.querySelector('#'+id).addEventListener('click',()=>{if(saving)return;pages[tab]+=delta;update();});
    dialog.querySelector('#shelfClearSlot').addEventListener('click',()=>{if(saving)return;draft.slots[active]='none';update();preview.querySelector('[data-shelf-slot="'+active+'"]').focus();});
    dialog.querySelector('#shelfEnabled').addEventListener('change',event=>{draft.enabled=event.target.checked;});
    let resizeFrame;
    const resize=()=>{
      cancelAnimationFrame(resizeFrame);
      resizeFrame=requestAnimationFrame(()=>{
        // Browser resize and ResizeObserver often describe the same change.
        // Leave DOM, focus and scroll untouched when capacity is unchanged.
        if(!saving && dialog.isConnected && pageSize()!==pageSizes[tab])update({layoutOnly:true});
      });
    };
    window.addEventListener('resize',resize);
    const observer=new ResizeObserver(resize);
    const close=()=>{
      if(saving)return;
      window.removeEventListener('resize',resize);observer.disconnect();cancelAnimationFrame(resizeFrame);dialog.close();dialog.remove();
      if(opener?.closest('.shelf-settings-menu'))restoreGear(keyboard, side);
      else if(opener?.isConnected)opener.focus();
      else document.querySelector('.header-account-summary')?.focus();
    };
    dialog.querySelectorAll('[data-shelf-close]').forEach(button=>button.addEventListener('click',close));
    dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
    dialog.querySelector('#saveShelf').addEventListener('click',async()=>{
      saving=true;dialog.querySelectorAll('button,input,select').forEach(control=>{control.disabled=true;});
      dialog.querySelector('#shelfSaveStatus').textContent='Saving your shelf…';
      try{const result=await save(clean(draft));saving=false;close();onSave(result);restoreGear(keyboard, side);}
      catch(error){saving=false;dialog.querySelectorAll('button,input,select').forEach(control=>{control.disabled=false;});update();dialog.querySelector('#shelfSaveStatus').textContent=error.message||'Could not save. Please try again.';}
    });
    dialog.showModal();update();observer.observe(browse);
  }
  const api = { items, themes, valid, clean, render, open, art };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.CollectibleShelf = api;
    const visibilityTimers = new WeakMap();
    for (const name of ['pointermove','pointerdown','focusin']) document.addEventListener(name, event => {
      const region = event.target.closest?.('.shelf-visibility-zone');
      const controls = region?.querySelector('.shelf-visibility-controls');
      if (!controls) return;
      clearTimeout(visibilityTimers.get(controls));
      controls.classList.remove('is-idle');
      controls.classList.add('is-active');
      visibilityTimers.set(controls, setTimeout(() => {
        controls.classList.remove('is-active');
        controls.classList.add('is-idle');
      }, 3000));
    });
    document.addEventListener('pointerout', event => {
      const zone = event.target.closest?.('.shelf-visibility-zone');
      if (!zone || zone.contains(event.relatedTarget)) return;
      const controls = zone.querySelector('.shelf-visibility-controls');
      clearTimeout(visibilityTimers.get(controls));
      controls.classList.remove('is-active');
      controls.classList.add('is-idle');
    });
    document.addEventListener('toggle', event => {
      if (!event.target.classList?.contains('shelf-settings-menu')) return;
      const gear = event.target.closest('.home-collectible-shelf')?.querySelector('.shelf-customize');
      if (!gear) return;
      gear.setAttribute('aria-expanded', String(event.newState === 'open'));
      if (event.newState !== 'open') {
        if (!document.querySelector('.shelf-dialog')) restoreGear(gear.matches(':focus-visible'), event.target.closest('.home-collectible-shelf').dataset.shelfSide);
        return;
      }
      clearTimeout(gearHideTimers.get(gear));
      gear.classList.remove('is-idle');
      const box = gear.getBoundingClientRect(), menu = event.target;
      menu.style.left = `${Math.max(8,Math.min(box.right-menu.offsetWidth,innerWidth-menu.offsetWidth-8))}px`;
      menu.style.top = `${Math.max(8,Math.min(box.bottom+6,innerHeight-menu.offsetHeight-8))}px`;
    },true);
    for (const event of ['pointermove','pointerdown','focusin']) document.addEventListener(event, e => {
      const gear = e.target.closest?.('.home-collectible-shelf')?.querySelector('.shelf-customize');
      if (gear) scheduleGearHide(gear);
    });
    document.addEventListener('pointerout', event => {
      const shelf = event.target.closest?.('.home-collectible-shelf');
      if (!shelf || shelf.contains(event.relatedTarget)) return;
      const gear = shelf.querySelector('.shelf-customize');
      if (!gear || gear.getAttribute('aria-expanded') === 'true' || gear.matches(':focus-visible')) return;
      clearTimeout(gearHideTimers.get(gear));
      gear.classList.remove('is-recent');
      gear.classList.add('is-idle');
      if (document.activeElement === gear) gear.blur();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
