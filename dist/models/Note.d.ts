import { User } from "./User";
export declare class Note {
    id: number;
    title: string;
    content: string;
    author: User;
    constructor(id: number, title: string, content: string, author: User);
    get userId(): number;
    preview(maxLength?: number): string;
}
//# sourceMappingURL=Note.d.ts.map