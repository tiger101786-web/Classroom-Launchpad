const elfMarkup=()=>`<svg viewBox="-28 0 416 459" role="img" aria-label="Seated Christmas workshop elf">
<defs><clipPath id="back-deck"><path d="M49 343H309L341 368H18Z"/></clipPath>
<clipPath id="pip-painted-deck"><path d="M66 358.5H280L286 364L317 378.5V383H32V377Z"/></clipPath>
<filter id="pip-spruce-paint" color-interpolation-filters="sRGB"><feColorMatrix values=".03 .05 .02 0 .035  .15 .22 .08 0 .065  .10 .15 .055 0 .060  0 0 0 1 0"/></filter>
</defs>
<g id="elf-platform"><g id="pip-original-bench"><image class="pip-back-planks" data-pet-href="elf-pet/deck-planks.webp" x="18" y="343" width="323" height="25" preserveAspectRatio="none" clip-path="url(#back-deck)"/>
<image id="pip-workbench-front" data-pet-href="elf-pet/workshop-platform.webp" x="-24" y="296" width="408" height="154.9921875"/>
<g class="pip-workshop-finish" display="none" clip-path="url(#pip-painted-deck)"><use href="#pip-workbench-front" filter="url(#pip-spruce-paint)"/><path d="M32 378.5Q176 376.5 317 378.5" fill="none" stroke="#e6bd75" stroke-width="1.8"/></g></g>
<image id="pip-alternate-bench" display="none" x="-24" width="408" preserveAspectRatio="none"/>
</g>
<defs>
  <svg id="rest-art" viewBox="0 0 362 362" width="362" height="362"><image data-pet-href="elf-pet/workshop-poses.webp" width="1448" height="1086"/></svg>
  <svg id="released-art" viewBox="362 0 362 362" width="362" height="362"><image data-pet-href="elf-pet/workshop-poses.webp" width="1448" height="1086"/></svg>
  <svg id="raised-art" viewBox="724 0 362 362" width="362" height="362"><image data-pet-href="elf-pet/workshop-poses.webp" width="1448" height="1086"/></svg>
  <radialGradient id="face-fade"><stop offset=".76" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient><mask id="features" maskUnits="userSpaceOnUse" x="135" y="63" width="125" height="87"><ellipse cx="200" cy="106" rx="61" ry="43" fill="url(#face-fade)"/></mask><clipPath id="clear-hand"><path d="M76 243Q103 222 140 232L150 238H189V297H115L79 262Z"/></clipPath>
  <clipPath id="cuff"><path d="M74 239Q78 223 89 205L98 198Q109 219 123 203L129 202Q138 219 133 233Q130 247 113 255Q92 265 79 253Z"/></clipPath>
  <clipPath id="rest-hand"><path d="M115 255Q117 247 125 246Q141 244 156 251Q172 254 180 266Q191 280 181 283Q179 292 170 289Q159 289 146 282Q131 278 121 269Q113 264 115 255Z"/></clipPath>
  <clipPath id="open-hand"><path transform="translate(82 118) scale(.16666667)" d="M60 350L57 152L121 111L139 49L316 35L332 106L297 227L286 245Q284 266 295 293Q300 306 311 300C329 289 352 256 374 245Q397 234 414 241Q423 245 416 257Q408 269 386 283C368 297 352 318 337 345Q311 391 271 411L249 424Q241 458 233 498Q232 535 205 566Q185 594 144 576Q106 564 91 538Q82 519 89 490L106 425Q104 402 93 385Z"/></clipPath>
</defs>
<g id="figure"><svg id="cel" x="4" y="41" width="335" height="335" viewBox="0 0 362 362" overflow="hidden">
<g id="seated-pose"><defs>
<clipPath id="pip-upper-clip"><rect width="362" height="194"/></clipPath>
<!-- Underlap the breathing layer so fractional scaling cannot expose the background. -->
<clipPath id="pip-lower-clip"><rect y="188" width="362" height="174"/></clipPath>
<svg id="resting-art" viewBox="0 0 362 362" width="362" height="362" overflow="hidden"><image data-pet-href="elf-pet/resting-poses.webp" width="724" height="362"/></svg>
<g id="pip-layers"><use id="pip-base" href="#rest-art"/><g id="pip-awake-details"><g id="pip-wave-arm" display="none"><use href="#released-art" clip-path="url(#clear-hand)"/>
<g id="forearm"><use href="#raised-art" clip-path="url(#cuff)"/><g id="wrist"><g id="curled"><use href="#rest-art" clip-path="url(#rest-hand)" transform="translate(109 209) rotate(-110) translate(-124 -256)"/></g><use id="palm" href="#raised-art" clip-path="url(#open-hand)"/></g></g>
</g><g id="expression-area" mask="url(#features)"><svg id="expression" viewBox="0 362 362 362" width="362" height="362" opacity="0" overflow="hidden"><image data-pet-href="elf-pet/workshop-poses.webp" width="1448" height="1086"/></svg></g></g></g></defs>
<use href="#pip-layers" clip-path="url(#pip-lower-clip)"/>
<g class="pip-breath"><use href="#pip-layers" clip-path="url(#pip-upper-clip)"/></g></g><foreignObject id="seated-cycle" width="362" height="362" display="none"><canvas xmlns="http://www.w3.org/1999/xhtml" width="362" height="362" style="display:block"></canvas></foreignObject></svg></g>
<g id="pip-music-symbols" opacity="0" fill="#ffe395" stroke="#6c3441" stroke-width="1" font-size="30"><text x="61" y="187">&#9835;</text><text x="273" y="234">&#9834;</text><text x="75" y="273">&#9834;</text></g>
<g id="pip-sleep-symbols" opacity="0" fill="#ffedbe" stroke="#764950" stroke-width=".7" font-family="Georgia" font-weight="bold"><text x="248" y="132" font-size="18">z</text><text x="264" y="111" font-size="24">Z</text><text x="286" y="84" font-size="30">Z</text></g>
</svg>
<svg class="pip-plaque-overlay" viewBox="-28 0 416 459" aria-hidden="true"><text id="workshop-name" x="178" y="434" text-anchor="middle" fill="#fff0c4" stroke="#34210d" stroke-width="1.3" paint-order="stroke" font-family="Georgia,serif" font-weight="bold" font-size="23">Pip</text>
</svg>`;
