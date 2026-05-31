"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteBook = void 0;
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(noteId) {
        const note = this.notes.find((currentNote) => currentNote.id === noteId);
        if (!note) {
            return undefined;
        }
        this.notes = this.notes.filter((currentNote) => currentNote.id !== noteId);
        return note;
    }
    getNotes() {
        return [...this.notes];
    }
}
exports.NoteBook = NoteBook;
//# sourceMappingURL=NoteBook.js.map