// #region ***  DOM references                           ***********
const htmlBoardContainer = document.querySelector('.js-notes-container');
const htmlBtnAddNote     = document.querySelector('.js-btn-add-note');
const htmlBtnHeroAdd     = document.querySelector('.js-btn-hero-add');
const htmlSearchInput    = document.querySelector('.js-search-input');
const htmlBackToTop      = document.querySelector('.js-back-to-top');
const htmlToolbarBtns    = document.querySelectorAll('.c-toolbar__btn');
// #endregion

// #region ***  Callback-Visualisation - show___         ***********
const showNotes = (notesList) => {
    let htmlString = '';
    
    if (notesList.length === 0) {
        htmlBoardContainer.innerHTML = `
            <div class="col-12 text-center my-5 js-no-results">
                <i class="bi bi-patch-question text-muted" style="font-size: 3rem;"></i>
                <p class="text-muted mt-2">Geen notities gevonden die voldoen aan je zoekopdracht.</p>
            </div>`;
        return;
    }

    for (const note of notesList) {
        htmlString += `
        <div class="col-12 col-sm-6 col-lg-4 js-note-wrapper" data-id="${note.id}">
            <article class="c-note c-note--${note.color}">
                <div class="c-note__header">
                    <span class="c-note__tag">${note.tag}</span>
                    <button class="c-note__delete js-delete-note"><i class="bi bi-x-lg"></i></button>
                </div>
                <textarea class="c-note__content js-note-text" placeholder="Typ hier je notitie...">${note.text}</textarea>
            </article>
        </div>`;
    }
    
    htmlBoardContainer.innerHTML = htmlString;
    listenToNoteActions();
};

const showToggleBackToTop = () => {
    if (window.scrollY > 200) {
        htmlBackToTop.classList.add('c-back-to-top--visible');
    } else {
        htmlBackToTop.classList.remove('c-back-to-top--visible');
    }
};
// #endregion

// #region ***  Callback-No Visualisation - callback___  ***********
let notesData = [
    { id: 1, color: 'yellow', tag: 'Note 1', text: '' },
    { id: 2, color: 'pink', tag: 'Note 2', text: '' },
    { id: 3, color: 'blue', tag: 'Note 3', text: '' }
];

const callbackAddNote = () => {
    const colors = ['yellow', 'pink', 'blue', 'green', 'purple'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newNote = {
        id: Date.now(),
        color: randomColor,
        tag: '#Nieuw',
        text: ''
    };
    
    notesData.push(newNote);
    showNotes(notesData);
};

const callbackDeleteNote = (id) => {
    notesData = notesData.filter(note => note.id !== parseInt(id));
    showNotes(notesData);
};

const callbackUpdateNoteText = (id, newText) => {
    const note = notesData.find(note => note.id === parseInt(id));
    if (note) {
        note.text = newText;
    }
};

const callbackFilterNotes = (searchTerm) => {
    const filtered = notesData.filter(note => 
        note.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
        note.tag.toLowerCase().includes(searchTerm.toLowerCase())
    );
    showNotes(filtered);
};

const callbackSwitchTool = (selectedBtn) => {
    htmlToolbarBtns.forEach(btn => btn.classList.remove('c-toolbar__btn--active'));
    selectedBtn.classList.add('c-toolbar__btn--active');
};
// #endregion

// #region ***  Data Access - get___                     ***********
// Eventuele toekomstige Fetch API calls naar database/localstorage
// #endregion

// #region ***  Event Listeners - listenTo___            ***********
const listenToNoteActions = () => {
    // Koppel events dynamisch na rendering van de kaarten
    const deleteButtons = document.querySelectorAll('.js-delete-note');
    for (const btn of deleteButtons) {
        btn.addEventListener('click', (e) => {
            const noteWrapper = e.currentTarget.closest('.js-note-wrapper');
            const id = noteWrapper.getAttribute('data-id');
            callbackDeleteNote(id);
        });
    }

    const textAreas = document.querySelectorAll('.js-note-text');
    for (const textarea of textAreas) {
        textarea.addEventListener('input', (e) => {
            const noteWrapper = e.currentTarget.closest('.js-note-wrapper');
            const id = noteWrapper.getAttribute('data-id');
            callbackUpdateNoteText(id, e.target.value);
        });
    }
};

const listenToGlobalEvents = () => {
    htmlBtnAddNote.addEventListener('click', () => {
        callbackAddNote();
    });

    htmlBtnHeroAdd.addEventListener('click', () => {
        callbackAddNote();
    });

    htmlSearchInput.addEventListener('input', (e) => {
        callbackFilterNotes(e.target.value);
    });

    window.addEventListener('scroll', () => {
        showToggleBackToTop();
    });

    htmlBackToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    for (const btn of htmlToolbarBtns) {
        btn.addEventListener('click', (e) => {
            // Checken of het een tool activatie is en geen direct actie-icoon
            if(e.currentTarget.hasAttribute('data-tool')) {
                callbackSwitchTool(e.currentTarget);
            }
        });
    }
};
// #endregion

// #region ***  Init / DOMContentLoaded                  ***********
const init = () => {
    console.log('Sticky Notes Workspace Online');
    showNotes(notesData);
    listenToGlobalEvents();
};

document.addEventListener('DOMContentLoaded', init);
// #endregion