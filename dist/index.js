"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Note_1 = require("./models/Note");
const NoteBook_1 = require("./models/NoteBook");
const User_1 = require("./models/User");
const Storage_1 = require("./storage/Storage");
function printNotes(notes) {
    console.log(notes.map((note) => ({
        id: note.id,
        title: note.title,
        author: note.author.name,
        userId: note.userId,
        preview: note.preview(),
    })));
}
function printUsers(users) {
    console.log(users.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        notebooksCount: user.getNotebooks().length,
    })));
}
console.log("USERS");
const user1 = new User_1.User(1, "ammar", "ammar@gmail.com", "12345678", "01000463804", 23);
const user2 = new User_1.User(2, "User", "user@gmail.com", "1234567", "01120974188", 27);
user1.displayInfo();
user2.displayInfo();
console.log("\nADMIN");
const admin1 = new Admin_1.Admin(3, "AmmarYasser", "ammarYasser@gmail.com", "123456789", "0100463804", 22);
admin1.displayInfo();
console.log("\nASSOCIATION");
const note1 = new Note_1.Note(1, "Note 1", "This is the content of note 1. I'm testing it out. For future reference.", user1);
const note2 = new Note_1.Note(2, "Note 2", "This is the content of note 2. I'm testing it out. For future reference.", user2);
console.log(note1.preview());
console.log(note2.preview());
console.log("Note1 Author:", note1.author.name);
console.log("Note2 Author:", note2.author.name);
console.log("Note1 userId:", note1.userId);
console.log("\nCOMPOSITION");
const notebook = new NoteBook_1.NoteBook();
notebook.addNote(note1);
notebook.addNote(note2);
console.log("All Notes in Notebook:");
printNotes(notebook.getNotes());
notebook.removeNote(note1.id);
console.log("After removing note1:");
printNotes(notebook.getNotes());
console.log("\nADMIN MANAGING NOTES");
admin1.manageNotes(notebook, "add", note1);
console.log("After admin adds note1:");
printNotes(admin1.manageNotes(notebook, "list"));
admin1.manageNotes(notebook, "remove", note2);
console.log("After admin removes note2:");
printNotes(admin1.manageNotes(notebook, "list"));
console.log("\nAGGREGATION");
user1.addNotebook(notebook);
user2.addNotebook(notebook);
console.log("User1 Notebooks:", user1.getNotebooks().length);
console.log("User2 Notebooks:", user2.getNotebooks().length);
console.log("\nSTORAGE");
const userStorage = new Storage_1.Storage();
userStorage.addItem(user1);
userStorage.addItem(user2);
console.log("Stored Users:");
printUsers(userStorage.getAllItems());
userStorage.removeItem(user2);
console.log("After removing user2:");
printUsers(userStorage.getAllItems());
console.log("\n===== EDGE CASE TEST =====");
try {
    new User_1.User(3, "Invalid", "invalid@gmail.com", "123", "010", 10);
}
catch (error) {
    console.log("Age validation works:", error.message);
}
//# sourceMappingURL=index.js.map