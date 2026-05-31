"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes(notebook, action, note) {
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
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map