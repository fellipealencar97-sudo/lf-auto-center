document.documentElement.classList.add('has-js');

function enableGoogleFonts() {
  const link = document.getElementById('google-fonts-css');
  if (!link) return;

  const enableStylesheet = () => {
    link.media = 'all';
  };

  if (link.sheet) {
    enableStylesheet();
  } else {
    link.addEventListener('load', enableStylesheet, { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enableGoogleFonts, { once: true });
} else {
  enableGoogleFonts();
}
