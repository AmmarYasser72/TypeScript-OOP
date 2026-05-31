import { Note } from "./Note";
import { NoteBook } from "./NoteBook";
import { User } from "./User";

type NoteAction = "add" | "remove" | "list";

export class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(id, name, email, password, phone, age);
  }

  public manageNotes(notebook: NoteBook, action: "list"): Note[];
  public manageNotes(notebook: NoteBook, action: "add", note: Note): Note;
  public manageNotes(notebook: NoteBook, action: "remove", note: Note): Note | undefined;
  public manageNotes(notebook: NoteBook, action: NoteAction, note?: Note): Note[] | Note | undefined {
    if (action === "add") {
      if (!note) {
        throw new Error("A note is required when adding notes.");
      }

      notebook.addNote(note);
      return note;
    }

    if (action === "remove") {
      if (!note) {
        throw new Error("A note is required when removing notes.");
      }

      return notebook.removeNote(note.id);
    }

    return notebook.getNotes();
  }
}
