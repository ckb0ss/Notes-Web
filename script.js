


let titlet = document.querySelector('#title');
let notet = document.querySelector('#notes');
let card = document.querySelector('#notecard');
let add = document.querySelector('#add');
let noteno = document.querySelector('#notes_no');

let arr = JSON.parse(localStorage.getItem('Notes') || '[]');
let editIndex = null;

function saveNotes() {
    localStorage.setItem('Notes', JSON.stringify(arr));
}

function renderNotes() {
    card.innerHTML = '';
    for (let i = 0; i < arr.length; i++) {
        card.innerHTML += `<div class="card">
                <div class="card-body">
                    <h5 class="card-title">${arr[i].title || 'Untitled'}</h5>
                    <h6 class="card-date mb-2 text-muted"><i class="fa-regular fa-calendar"></i> ${arr[i].createdat}</h6>
                    <p class="card-text">${arr[i].note}</p>
                    <div class="card-actions">
                        <i title="Edit note" data-action="edit" data-index="${i}" class="fa-solid fa-pen-to-square"></i>
                        <i title="Delete note" data-action="delete" data-index="${i}" class="fa-solid fa-trash-can"></i>
                    </div>
                </div>
            </div>`;
    }
    noteno.innerText = `${arr.length} Notes`;
}

function resetForm() {
    titlet.value = '';
    notet.value = '';
    editIndex = null;
    add.innerHTML = '<i class="fa-solid fa-plus"></i> Add Note';
}

function addOrUpdateNote() {
    if (notet.value.trim() === '') {
        $('#errToast').toast('show');
        return;
    }

    const noteText = notet.value;
    const noteTitle = titlet.value;

    if (editIndex !== null) {
        arr[editIndex].title = noteTitle;
        arr[editIndex].note = noteText;
        saveNotes();
        renderNotes();
        resetForm();
        return;
    }

    const d = new Date();
    const datetime = d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }) + ' | ' + d.toLocaleTimeString();

    const carddata = {
        title: noteTitle,
        note: noteText,
        createdat: datetime
    };
    arr.push(carddata);
    saveNotes();
    renderNotes();
    resetForm();
}

add.addEventListener('click', addOrUpdateNote);

document.addEventListener('click', (e) => {
    const action = e.target.dataset.action;
    const index = Number(e.target.dataset.index);

    if (action === 'delete') {
        arr.splice(index, 1);
        saveNotes();
        renderNotes();
        if (editIndex === index) {
            resetForm();
        } else if (editIndex !== null && editIndex > index) {
            editIndex -= 1;
        }
    }

    if (action === 'edit') {
        editIndex = index;
        titlet.value = arr[index].title;
        notet.value = arr[index].note;
        add.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Update Note';
    }
});

renderNotes();


