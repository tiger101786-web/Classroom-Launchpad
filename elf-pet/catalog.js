(() => {
  const catalog = {
    skins: {Toymaker: 'Workshop Toymaker', alpine: 'Alpine Guide', postmaster: 'North Pole Postmaster'},
    platforms: {workshop: 'Santa’s Workshop', 'candy-cane': 'Candy Cane', gingerbread: 'Gingerbread Bakery'},
    toys: {train: 'Wooden Train', drum: 'Parade Drum', 'music-box': 'Starlight Music Box'}
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = catalog;
  else window.elfWardrobe = catalog;
})();
