// Select DOM elements
const noteTitle = document.getElementById('noteTitle');
const noteDescription = document.getElementById('noteDescription');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('search');

let notes = [];

// Load notes from localStorage
window.onload = () => {
    if (localStorage.getItem('notes')) {
        notes = JSON.parse(localStorage.getItem('notes'));
        displayNotes(notes);
    }
};

// Add Note
addNoteBtn.addEventListener('click', () => {
    const title = noteTitle.value.trim();
    const description = noteDescription.value.trim();

    if (title === '' || description === '') {
        alert('Please enter both title and description');
        return;
    }

    const note = {
        id: Date.now(),
        title,
        description,
        date: new Date().toLocaleString()
    };

    notes.push(note);
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes(notes);

    // Clear input fields
    noteTitle.value = '';
    noteDescription.value = '';
});

// Display Notes
function displayNotes(notesArray) {
    notesContainer.innerHTML = '';

    if (notesArray.length === 0) {
        notesContainer.innerHTML = '<p>No notes yet!</p>';
        return;
    }

    notesArray.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.classList.add('note-card');
        noteCard.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.description}</p>
            <div class="date">${note.date}</div>
            <div class="actions">
                <button class="edit-btn" onclick="editNote(${note.id})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        `;
        notesContainer.appendChild(noteCard);
    });
}

// Delete Note
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes(notes);
}

// Edit Note
function editNote(id) {
    const note = notes.find(n => n.id === id);
    noteTitle.value = note.title;
    noteDescription.value = note.description;

    // Remove the note temporarily
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes(notes);
}

// Search Notes
searchInput.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase();
    const filteredNotes = notes.filter(note => 
        note.title.toLowerCase().includes(searchText) || 
        note.description.toLowerCase().includes(searchText)
    );
    displayNotes(filteredNotes);
});
