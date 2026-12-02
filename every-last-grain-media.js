document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const play = event.target.closest('button[data-elg-play]');
  const stage = play?.closest('.elg-stage[data-game-embed-src]');
  if (!stage || stage.querySelector('iframe')) return;

  const frame = document.createElement('iframe');
  frame.title = 'Play Every Last Grain';
  frame.src = stage.dataset.gameEmbedSrc;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allowFullscreen = true;
  stage.replaceChildren(frame);
  frame.focus();
});

document.addEventListener('toggle', (event) => {
  const panel = event.target;
  if (!(panel instanceof HTMLDetailsElement) || !panel.open || !panel.hasAttribute('data-elg-video')) return;
  const source = panel.querySelector('template');
  if (source) source.replaceWith(source.content.cloneNode(true));
}, true);
