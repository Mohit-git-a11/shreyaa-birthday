/* ==========================================================================
   EDIT ME — everything personal lives in this one file.
   Change the words, captions, photos, candle count... then refresh the page.
   (Keep the quotes and commas exactly as they are.)
   ========================================================================== */
window.SHREYAA_CONFIG = {

  /* ---- Screen 2: Birthday greeting ---------------------------------- */
  birthdayText:
    "Another year of you, and the world got a little softer and a little brighter. " +
    "I made this tiny world just to say it out loud: I'm so glad you exist.",

  /* ---- Teddy reactions: shown in a little bubble when a teddy is tapped */
  teddyLines: [
    "Hehe! 🧸",
    "Happy Birthday, Shreyaa!",
    "Boop!",
    "You are so loved ❤️",
    "Hug time!",
    "Make a wish!",
    "Smile for me?"
  ],

  /* ---- Screen 3: Photos ----------------------------------------------
     Put your photos in  assets/photos/  using these names (or change `src`).
     Add or remove entries — 6 to 15 photos look best.
     shape: "portrait" | "landscape" | "square"
     Tip: run  python3 tools/optimize_photos.py  to shrink big phone photos.
  ---------------------------------------------------------------------- */
  hideMissingPhotos: false, // set to true to hide any photo whose file isn't found
  photos: [
    {"src": "assets/photos/photo-01.jpg", "shape": "portrait", "caption": "A little evening glow"},
    {"src": "assets/photos/photo-02.jpg", "shape": "portrait", "caption": "Side by side, out in the world"},
    {"src": "assets/photos/photo-03.jpg", "shape": "portrait", "caption": "Little detours and good company"},
    {"src": "assets/photos/photo-04.jpg", "shape": "portrait", "caption": "Your own kind of sparkle"},
    {"src": "assets/photos/photo-05.jpg", "shape": "portrait", "caption": "Dressed up and glowing"},
    {"src": "assets/photos/photo-06.jpg", "shape": "portrait", "caption": "A favourite kind of together"},
    {"src": "assets/photos/photo-07.jpg", "shape": "portrait", "caption": "Window-seat daydreams"},
    {"src": "assets/photos/photo-08.jpg", "shape": "portrait", "caption": "A quiet little moment"},
    {"src": "assets/photos/photo-09.jpg", "shape": "portrait", "caption": "A smile that stays"},
    {"src": "assets/photos/photo-10.jpg", "shape": "portrait", "caption": "Coffee, company, and us"},
    {"src": "assets/photos/photo-11.jpg", "shape": "portrait", "caption": "A table for two"},
    {"src": "assets/photos/photo-12.jpg", "shape": "portrait", "caption": "A slow moment to savour"},
    {"src": "assets/photos/photo-13.jpg", "shape": "landscape", "caption": "Green views, even better company"},
    {"src": "assets/photos/photo-14.jpg", "shape": "landscape", "caption": "A view worth sharing"},
    {"src": "assets/photos/photo-15.jpg", "shape": "portrait", "caption": "A cosy corner together"},
    {"src": "assets/photos/photo-16.jpg", "shape": "portrait", "caption": "A little adventure together"},
    {"src": "assets/photos/photo-17.jpg", "shape": "portrait", "caption": "Under the blossoms"},
    {"src": "assets/photos/photo-18.jpg", "shape": "portrait", "caption": "Errands feel sweeter together"},
    {"src": "assets/photos/photo-19.jpg", "shape": "portrait", "caption": "Sunshine and side-by-side steps"},
    {"src": "assets/photos/photo-20.jpg", "shape": "portrait", "caption": "A little colour in the evening"}
  ],

  /* ---- Screen 4: The love letter ------------------------------------
     Each line in `paragraphs` is one paragraph. */
  letter: {
    greeting: "My dearest Shreyaa,",
    paragraphs: [
      "Happy Birthday, my love.",
      "Thank you for being my comfort, my happiness and one of the most beautiful parts of my life.",
      "I hope you never stop believing in yourself and chasing all your dreams. I want to celebrate your little victories, support you through difficult days and create countless beautiful memories with you.",
      "You deserve all the happiness in the world.",
      "I hope this little surprise makes you smile, because you deserve something special. I am so lucky to celebrate you."
    ],
    closing: ["Forever yours,", "From Mohit ❤️"]
  },

  /* ---- Screen 5: The secret message --------------------------------- */
  secretTitle: "A secret wish",
  secretMessage:
    "If I could make one wish today, it would be to see you happy, loved and smiling every single day. " +
    "And I hope I get to be part of those smiles. ❤️",

  /* ---- Screen 6: Finale ---------------------------------------------- */
  finale: {
    candles: 5,                 // 1 to 7
    message: "Happy Birthday, My Favourite Person!",
    signature: "From Mohit ❤️"
  },

  /* ---- Music ---------------------------------------------------------- */
  music: { volume: 0.55 }       // 0 (silent) to 1 (loudest). Starting volume.
};
