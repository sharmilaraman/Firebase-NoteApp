import { db } from "@/lib/firebase";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import toast from "react-hot-toast";
interface Note {
  id: string;
  content: string;
}
export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "notes"), (snapshot) => {
      const notesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Note[];
      setNotes(notesData);
    });
    return () => unsubscribe();
  }, []);

  if (notes.length === 0) {
    return (
      <p className="text-center mt-4 text-gray-400">
        No notes yet.Start typing!
      </p>
    );
     }
     //Delete Function
     const deleteNote = async (id: string) => { 
          await deleteDoc(doc(db, "notes", id));
          toast.success("Note deleted successfully!");
     }
     return (
          <div className={`grid gap-4 mt-4 ${notes.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
                {notes.map((note) => (
                     <div key={note.id} className="bg-white border border-gray-400 mt-4 p-5 mb-2 rounded-xl shadow-sm hover:shadow-lg transition-all 
                       duration-200 flex justify-between items-center">
                          <p className="text-gray-800 text-base">{note.content}</p> 
                          <Button variant="destructive" onClick={()=>deleteNote(note.id)}>Delete</Button>       
               </div>
      ))}
          </div>
     )
     
}
