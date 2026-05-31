import { NoteBook } from "./NoteBook";

export class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  private age!: number;
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.setAge(age);
  }

  private setAge(age: number): void {
    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60");
    }

    this.age = age;
  }
  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  public getNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }

  public displayInfo(): void {
    console.log(`Id: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }
}
