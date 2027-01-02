async function loadCustomFont() {
  const font = new FontFace("Black-Chancery", "url('src/font/BLKCHCRY.TTF')", {
    style: "normal",
    weight: "100",
  });
  await font.load();
  document.fonts.add(font);
}

loadCustomFont();