
import { Note } from "./Note";

export class NoteBook {
  private notes: Note[] = [];

  public addNote(note: Note): void {
    this.notes.push(note);
  }

  public removeNote(noteId: number): Note | undefined {
    const note = this.notes.find((currentNote) => currentNote.id === noteId);

    if (!note) {
      return undefined;
    }

    this.notes = this.notes.filter((currentNote) => currentNote.id !== noteId);
    return note;
  }

  public getNotes(): Note[] {
    return [...this.notes];
  }
}
