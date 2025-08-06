import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";
export default function NoteForm() {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
  if (!note.trim()) {
    toast.error("Please enter a note.");
    return;
  }

  setLoading(true);
  try {
    await addDoc(collection(db, "notes"), {
      content: note,
      createdAt: serverTimestamp(),
    });
    setNote("");
    toast.success("Note added successfully!");
  } catch (error) {
    console.error("Failed to save note:", error);
    toast.error("Failed to save note. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="space-y-2">
      <Input
        placeholder="Type your Note.."
        value={note}
        maxLength={50}
        onChange={(e) => setNote(e.target.value)}
            />
            <div className="flex justify-between items-center text-xs text-gray-500">
                 <span>{note.length}/50</span> 
            </div>
      <Button className="w-full mt-3" onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving" : "Save Note"}
      </Button>
    </div>
  );
}
