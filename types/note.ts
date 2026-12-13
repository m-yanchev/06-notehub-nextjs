export enum NoteTag {
  WORK = 'Work',
  PERSONAL = 'Personal',
  MEETING = 'Meeting',
  SHOPPING = 'Shopping',
  TODO = 'Todo',
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
  updatedAt: string;
  createdAt: string;
}

export interface NewNote {
  title: string;
  content?: string;
  tag: NoteTag;
}
