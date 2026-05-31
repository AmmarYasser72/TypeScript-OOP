"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Note = void 0;
class Note {
    id;
    title;
    content;
    author;
    constructor(id, title, content, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
    }
    get userId() {
        return this.author.id;
    }
    preview(maxLength = 20) {
        if (this.content.length <= maxLength) {
            return this.content;
        }
        return `${this.content.substring(0, maxLength)}...`;
    }
}
exports.Note = Note;
//# sourceMappingURL=Note.js.map