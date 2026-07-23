import AsyncStorage from "@react-native-async-storage/async-storage";
import { Note } from "../types/notes";

export const NOTES_KEY = "@meu-diario:notes";

export const saveNote = async (note: Note): Promise<boolean> => {
  try {
    const notes: Note[] = await AsyncStorage.getItem(NOTES_KEY).then(
      (notesAsString) => (notesAsString ? JSON.parse(notesAsString) : []),
    );

    notes.unshift(note);

    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));

    return true;
  } catch (error) {
    console.error("Error ao salvar a nota: ", error);

    return false;
  }
};

export const getNotes = async (): Promise<Note[]> => {
  try {
    return await AsyncStorage.getItem(NOTES_KEY)
      .then((notesAsString) =>
        notesAsString ? (JSON.parse(notesAsString) as Note[]) : [],
      )
      .then((notes) => notes);
  } catch (error) {
    console.error("Erro ao recuperar as notas: ", error);

    return [];
  }
};

export const getNote = async (id: string): Promise<Note | undefined> => {
  try {
    const findNote = await AsyncStorage.getItem(NOTES_KEY)
      .then((notesAsString) =>
        notesAsString ? (JSON.parse(notesAsString) as Note[]) : [],
      )
      .then((notes) => notes.find((note) => note.id === id));

    return findNote;
  } catch (error) {
    console.error("Erro ao recuperar as notas: ", error);

    return undefined;
  }
};

export const updateNote = async (id: string, note: Note): Promise<Note[]> => {
  try {
    const notes = await AsyncStorage.getItem(NOTES_KEY)
      .then((notesAsString) =>
        notesAsString ? (JSON.parse(notesAsString) as Note[]) : [],
      )
      .then((notes) => notes);

    const updatedNotes = notes.map((actualNote) => {
      return actualNote.id === id ? { ...note, id } : actualNote;
    });

    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));

    return updatedNotes;
  } catch (error) {
    console.error("Erro ao atualizar a note: ", error);

    return [];
  }
};

export const deleteNote = async (id: string): Promise<boolean> => {
  try {
    const notes = await AsyncStorage.getItem(NOTES_KEY)
      .then((notesAsString) =>
        notesAsString ? (JSON.parse(notesAsString) as Note[]) : [],
      )
      .then((notes) => notes);

    const updatedNotes = notes.filter((note) => note.id !== id);

    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));

    return true;
  } catch (error) {
    console.error("Erro ao remover a nota: ", error);

    return false;
  }
};
