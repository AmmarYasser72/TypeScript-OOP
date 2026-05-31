

import { User } from "./User";

export class Note {
  public id: number;
  public title: string;
  public content: string;
  public author: User;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }

  public get userId(): number {
    return this.author.id;
  }

  public preview(maxLength: number = 20): string {
    if (this.content.length <= maxLength) {
      return this.content;
    }

    return `${this.content.substring(0, maxLength)}...`;
  }
}
