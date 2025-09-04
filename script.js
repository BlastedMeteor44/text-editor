const files = {};
let current = null;
let rightClickedFile = null;

const editor = document.getElementById('editor');
const fileList = document.getElementById('fileList');
const newFileBtn = document.getElementById('newFileBtn');

const contextMenu = document.getElementById('contextMenu');
const renameBtn = document.getElementById('renameBtn');
const deleteBtn = document.getElementById('deleteBtn');
const downloadBtn = document.getElementById('downloadBtn');

function renderSidebar() {
  fileList.innerHTML = '';
  for (const name in files) {
    const el = document.createElement('div');
    el.textContent = name;
    el.className = name === current ? 'active' : '';
    el.onclick = () => {
      if (current) files[current] = editor.value;
      current = name;
      editor.value = files[current];
      renderSidebar();
    };
    el.oncontextmenu = (e) => {
      e.preventDefault();
      rightClickedFile = name;
      contextMenu.style.display = 'flex';
      contextMenu.style.top = `${e.pageY}px`;
      contextMenu.style.left = `${e.pageX}px`;
    };
    fileList.appendChild(el);
  }
}

newFileBtn.onclick = () => {
  const name = prompt('File name?');
  if (!name || files[name]) return;
  if (current) files[current] = editor.value;
  files[name] = '';
  current = name;
  editor.value = '';
  renderSidebar();
};

editor.addEventListener('input', () => {
  if (current) files[current] = editor.value;
});

window.addEventListener('click', () => {
  contextMenu.style.display = 'none';
});

renameBtn.onclick = () => {
  const newName = prompt('New name?', rightClickedFile);
  if (!newName || files[newName]) return;
  files[newName] = files[rightClickedFile];
  delete files[rightClickedFile];
  if (current === rightClickedFile) current = newName;
  renderSidebar();
  contextMenu.style.display = 'none';
};

deleteBtn.onclick = () => {
  if (confirm(`Delete ${rightClickedFile}?`)) {
    delete files[rightClickedFile];
    if (current === rightClickedFile) {
      current = null;
      editor.value = '';
    }
    renderSidebar();
  }
  contextMenu.style.display = 'none';
};

downloadBtn.onclick = () => {
  const blob = new Blob([files[rightClickedFile]], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = rightClickedFile;
  a.click();
  contextMenu.style.display = 'none';
};

const wpmDisplay = document.getElementById('wpm');
let startTime = null;

editor.addEventListener('input', () => {
  if (current) files[current] = editor.value;

  if (!startTime) startTime = Date.now();

  const words = editor.value.trim().split(/\s+/).filter(w => w).length;
  const minutes = (Date.now() - startTime) / 60000;
  const wpm = Math.round(words / minutes) || 0;
  wpmDisplay.textContent = `WPM: ${wpm}`;
});
