async function loadCustomFont() {
  const font = new FontFace("Black-Chancery", "url('src/font/BLKCHCRY.TTF')", {
    style: "normal",
    weight: "100",
  });

  // Wait for the font to download and parse
  await font.load();

  // Add the font to the document so CSS and Canvas can use it
  document.fonts.add(font);

  // Apply it to an element (or use it on an HTML5 <canvas>)
  //document.body.style.fontFamily = "'Black-Chancery', sans-serif";
}

loadCustomFont();