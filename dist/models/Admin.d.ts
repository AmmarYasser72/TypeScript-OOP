import { Note } from "./Note";
import { NoteBook } from "./NoteBook";
import { User } from "./User";
export declare class Admin extends User {
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number);
    manageNotes(notebook: NoteBook, action: "list"): Note[];
    manageNotes(notebook: NoteBook, action: "add", note: Note): Note;
    manageNotes(notebook: NoteBook, action: "remove", note: Note): Note | undefined;
}
//# sourceMappingURL=Admin.d.ts.map