import { createSlice } from "@reduxjs/toolkit";

const loadData = (key) => JSON.parse(localStorage.getItem(key)) || [];

const startState = {
    noteList: loadData("noteList"),
    savedNotes: loadData("savedNotes"),
    removedNotes: loadData("removedNotes"),
    labelList: loadData("labelList"),
};

const saveData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const noteSlice = createSlice({
    name: "noteSlice",
    initialState: startState,
    reducers: {
        saveNote: (state, action) => {
            state.noteList.unshift({
                uid: Date.now(),
                heading: action.payload.heading,
                body: action.payload.body,
                bgColor: "#ffffff",
                bgImage: null,
                labelList: [],
            });
            saveData("noteList", state.noteList);
        },

        archiveNote: (state, action) => {
            const found = state.noteList.find(n => n.uid === action.payload);
            if (found) {
                state.savedNotes.unshift(found);
                state.noteList = state.noteList.filter(n => n.uid !== action.payload);
                saveData("noteList", state.noteList);
                saveData("savedNotes", state.savedNotes);
            }
        },

        unarchiveNote: (state, action) => {
            const found = state.savedNotes.find(n => n.uid === action.payload);
            if (found) {
                state.noteList.unshift(found);
                state.savedNotes = state.savedNotes.filter(n => n.uid !== action.payload);
                saveData("noteList", state.noteList);
                saveData("savedNotes", state.savedNotes);
            }
        },

        deleteNote: (state, action) => {
            const id = action.payload;
            let found = state.noteList.find(n => n.uid === id);
            if (found) {
                state.removedNotes.unshift({ ...found, from: "noteList" });
                state.noteList = state.noteList.filter(n => n.uid !== id);
                saveData("noteList", state.noteList);
                saveData("removedNotes", state.removedNotes);
                return;
            }
            found = state.savedNotes.find(n => n.uid === id);
            if (found) {
                state.removedNotes.unshift({ ...found, from: "savedNotes" });
                state.savedNotes = state.savedNotes.filter(n => n.uid !== id);
                saveData("savedNotes", state.savedNotes);
                saveData("removedNotes", state.removedNotes);
            }
        },

        restoreNote: (state, action) => {
            const found = state.removedNotes.find(n => n.uid === action.payload);
            if (!found) return;
            const { from, ...cleanNote } = found;
            if (from === "savedNotes") {
                state.savedNotes.unshift(cleanNote);
                saveData("savedNotes", state.savedNotes);
            } else {
                state.noteList.unshift(cleanNote);
                saveData("noteList", state.noteList);
            }
            state.removedNotes = state.removedNotes.filter(n => n.uid !== action.payload);
            saveData("removedNotes", state.removedNotes);
        },

        removeNote: (state, action) => {
            state.removedNotes = state.removedNotes.filter(n => n.uid !== action.payload);
            saveData("removedNotes", state.removedNotes);
        },

        editNote: (state, action) => {
            const { uid, heading, body, bgColor, bgImage, photoList } = action.payload;
            const found = state.noteList.find(n => n.uid === uid);
            if (!found) return;
            if (!found.photoList) found.photoList = [];
            if (heading !== undefined) found.heading = heading;
            if (body !== undefined) found.body = body;
            if (bgColor !== undefined) {
                found.bgColor = bgColor;
                found.bgImage = null;
            }
            if (bgImage !== undefined) {
                found.bgImage = bgImage;
                found.bgColor = null;
            }
            if (photoList !== undefined) {
                found.photoList = photoList;
            }
            saveData("noteList", state.noteList);
        },

        addLabel: (state, action) => {
            if (!state.labelList.includes(action.payload)) {
                state.labelList.push(action.payload);
                saveData("labelList", state.labelList);
            }
        },

        deleteLabel: (state, action) => {
            const label = action.payload;
            state.labelList = state.labelList.filter(l => l !== label);
            state.noteList.forEach(note => {
                if (note.labelList) note.labelList = note.labelList.filter(l => l !== label);
            });
            saveData("labelList", state.labelList);
            saveData("noteList", state.noteList);
        },

        toggleLabel: (state, action) => {
            const { uid, label } = action.payload;
            const found = state.noteList.find(n => n.uid === uid);
            if (!found) return;
            if (!found.labelList) found.labelList = [];
            if (found.labelList.includes(label)) {
                found.labelList = found.labelList.filter(l => l !== label);
            } else {
                found.labelList.push(label);
            }
            saveData("noteList", state.noteList);
        },
    },
});

export const {
    saveNote,
    archiveNote,
    unarchiveNote,
    deleteNote,
    restoreNote,
    removeNote,
    editNote,
    addLabel,
    deleteLabel,
    toggleLabel,
} = noteSlice.actions;

export default noteSlice.reducer;
