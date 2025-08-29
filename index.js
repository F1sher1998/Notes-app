const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes-list");
const search = document.getElementById("search-input");

let notes = JSON.parse(localStorage.getItem("notes")) || [];


function renderNotes(filter = "") {
  list.innerHTML = ""; // clear old list
  if (notes.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No notes available.";
    list.appendChild(li);
    return;
  }
  notes
    .filter(note => note.toLowerCase().includes(filter.toLowerCase()))
    .forEach((note, index) => {
      const li = document.createElement("li");
        li.textContent = note;

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        notes.splice(index, 1);
        saveNotes();
        renderNotes(search.value);
      });

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        const newNote = prompt("Edit your note:", note);
        if (newNote !== null) {
          notes[index] = newNote.trim();
          editNotes();
          renderNotes(search.value);
        }
      });

      li.appendChild(editBtn);
      li.appendChild(delBtn);
      list.appendChild(li);
    });
}

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function editNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  notes.push(input.value.trim());
  input.value = "";
  saveNotes();
  renderNotes(search.value);
});

search.addEventListener("input", () => {
  renderNotes(search.value);
});

// initial render
renderNotes();
