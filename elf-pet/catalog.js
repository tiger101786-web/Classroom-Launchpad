(() => {
  const catalog = {
    skins: {
      Toymaker: 'Workshop Toymaker',
      alpine: 'Alpine Guide',
      postmaster: 'North Pole Postmaster',
      nutcracker: 'Nutcracker',
      grinch: 'Grinch',
      'shelf-elf': 'Elf on the Shelf',
      frosty: 'Frosty the Snowman',
      rudolph: 'Rudolph the Red-Nosed Reindeer'
    },
    platforms: {workshop: 'Santa’s Workshop', 'candy-cane': 'Candy Cane', gingerbread: 'Gingerbread Bakery'},
    toys: {train: 'Wooden Train', drum: 'Parade Drum', 'music-box': 'Starlight Music Box'}
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = catalog;
  else window.elfWardrobe = catalog;
})();
