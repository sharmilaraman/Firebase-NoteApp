import NoteForm from "@/components/NoteForm";
import NoteList from "@/components/NoteList";


export default function Home() {
  return (
    <div className="flex items-center justify-center px-4 py-8 bg-gray-100 max-w-screen-sm mx-auto rounded-lg shadow-md w-full">
      <div className="w-full">
                 <h1 className="text-3xl font-bold text-center mb-6">📝 NoteNest</h1>
                 <div className="p-6 bg-white rounded-lg shadow-sm ">
                      {/* Noteform */}
                      <NoteForm />
        </div>
        <NoteList />
      </div>
    </div>
  );
}
