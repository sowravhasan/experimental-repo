let themeChangeId = 0;

function setPictureSource(picture, theme) {
  picture.querySelectorAll(":scope > source[data-theme-source]").forEach((source) => {
    source.media = source.dataset.themeSource === theme ? "all" : "not all";
  });
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
    if (image.complete) resolve(image.naturalWidth > 0);
  });
}

async function switchPicture(picture, theme, requestId, immediate) {
  const image = picture.querySelector(":scope > img");
  const sources = picture.querySelectorAll(":scope > source[data-theme-source]");
  const targetSource = [...sources].find((source) => source.dataset.themeSource === theme);
  if (!image || !targetSource) return;

  if (immediate || !image.complete || !image.naturalWidth) {
    setPictureSource(picture, theme);
    return;
  }

  const targetUrl = image.dataset[`theme${theme === "dark" ? "Dark" : "Light"}Src`];
  if (!targetUrl) return;

  const sourceIsActive = targetSource.media === "all";
  if (sourceIsActive && !image.classList.contains("theme-image-fading")) return;

  const loaded = await preloadImage(targetUrl);
  if (!loaded) {
    console.error(`Could not load ${theme}-theme image: ${targetUrl}`);
    return;
  }
  if (requestId !== themeChangeId) return;

  image.classList.add("theme-image-fading");
  const fadeDuration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
  if (fadeDuration) await new Promise((resolve) => window.setTimeout(resolve, fadeDuration));
  if (requestId !== themeChangeId) return;

  setPictureSource(picture, theme);
  try {
    await image.decode();
  } catch (error) {
    console.error(`Could not decode ${theme}-theme image: ${targetUrl}`, error);
  }
  if (requestId === themeChangeId) image.classList.remove("theme-image-fading");
}

export function setThemeImageMode(dark, { immediate = false } = {}) {
  const theme = dark ? "dark" : "light";
  const requestId = ++themeChangeId;
  document.querySelectorAll("picture").forEach((picture) => {
    if (picture.querySelector(":scope > source[data-theme-source]")) {
      switchPicture(picture, theme, requestId, immediate);
    }
  });
}
