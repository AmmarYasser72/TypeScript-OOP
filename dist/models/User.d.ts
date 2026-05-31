import { NoteBook } from "./NoteBook";
export declare class User {
    id: number;
    name: string;
    email: string;
    private password;
    protected phone: string;
    private age;
    private notebooks;
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number);
    private setAge;
    addNotebook(notebook: NoteBook): void;
    getNotebooks(): NoteBook[];
    displayInfo(): void;
}
//# sourceMappingURL=User.d.ts.map