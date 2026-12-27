const chips = document.querySelectorAll('.chip');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');
    const filter = chip.dataset.filter;
    document.querySelectorAll('.post-row').forEach((post) => {
      post.hidden = filter !== 'all' && post.dataset.category !== filter;
    });
  });
});

const newsletterForm = document.querySelector('#newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#newsletter-feedback').textContent = 'Thank you — your first letter is on the way.';
    newsletterForm.reset();
  });
}

const bookmark = document.querySelector('#bookmark-btn');
if (bookmark) {
  bookmark.addEventListener('click', () => {
    const pressed = bookmark.getAttribute('aria-pressed') === 'true';
    bookmark.setAttribute('aria-pressed', String(!pressed));
    bookmark.textContent = pressed ? '♡' : '♥';
  });
}

const appreciate = document.querySelector('#appreciate-btn');
if (appreciate) {
  appreciate.addEventListener('click', () => {
    const pressed = appreciate.getAttribute('aria-pressed') === 'true';
    appreciate.setAttribute('aria-pressed', String(!pressed));
    appreciate.textContent = pressed ? '♡ Appreciate' : '♥ Appreciated';
  });
}

const share = document.querySelector('#share-btn');
if (share && navigator.share) {
  share.addEventListener('click', () => navigator.share({ title: document.title, url: location.href }));
}

const noteForm = document.querySelector('#note-form');
if (noteForm) {
  noteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#comment-input');
    const text = input.value.trim();
    if (!text) return;
    const note = document.createElement('div');
    note.className = 'note';
    note.innerHTML = '<strong>You</strong>';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    note.appendChild(paragraph);
    noteForm.before(note);
    input.value = '';
  });
}

const titleInput = document.querySelector('#post-title');
const bodyInput = document.querySelector('#post-body');
const wordCounter = document.querySelector('#word-counter');
const draftStatus = document.querySelector('#draft-status');

function updateWordCount(markDirty = true) {
  if (!bodyInput || !wordCounter) return;
  const words = bodyInput.value.trim().split(/\s+/).filter(Boolean).length;
  wordCounter.textContent = `${words} words · ${Math.max(1, Math.ceil(words / 200))} min read`;
  if (draftStatus && markDirty) draftStatus.textContent = 'Draft · Unsaved changes';
}

if (titleInput) titleInput.addEventListener('input', () => updateWordCount());
if (bodyInput) bodyInput.addEventListener('input', () => updateWordCount());

if (titleInput && bodyInput) {
  const savedTitle = localStorage.getItem('freefloatriver-draft-title');
  const savedBody = localStorage.getItem('freefloatriver-draft-body');
  if (savedTitle) titleInput.value = savedTitle;
  if (savedBody) bodyInput.value = savedBody;
  updateWordCount(false);
}

const saveDraft = document.querySelector('#save-draft-btn');
if (saveDraft) {
  saveDraft.addEventListener('click', () => {
    localStorage.setItem('freefloatriver-draft-title', titleInput.value);
    localStorage.setItem('freefloatriver-draft-body', bodyInput.value);
    if (draftStatus) draftStatus.textContent = 'Draft · Saved just now';
  });
}

const publish = document.querySelector('#publish-btn');
if (publish) {
  publish.addEventListener('click', () => {
    if (draftStatus) draftStatus.textContent = 'Published just now';
    publish.textContent = 'Published';
  });
}

document.querySelectorAll('.format-btn').forEach((button) => {
  button.addEventListener('click', () => {
    if (!bodyInput) return;
    const format = button.dataset.format;
    const prefixes = { heading: '## ', bold: '**', italic: '*', quote: '> ', list: '- ', link: '[', };
    const selected = bodyInput.value.slice(bodyInput.selectionStart, bodyInput.selectionEnd);
    const prefix = prefixes[format] || '';
    const replacement = format === 'link' ? `${prefix}${selected || 'link text'}](https://)` : `${prefix}${selected}${format === 'bold' || format === 'italic' ? prefix : ''}`;
    bodyInput.setRangeText(replacement, bodyInput.selectionStart, bodyInput.selectionEnd, 'end');
    bodyInput.focus();
    updateWordCount();
  });
});

document.querySelectorAll('.draft-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.draft-item').forEach((draft) => draft.classList.remove('active'));
    item.classList.add('active');
  });
});
