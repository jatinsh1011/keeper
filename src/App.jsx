import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, setNotes] = useState([]);
  function addNote(newnote) {
    setNotes((prev) => {
      return [...prev, newnote];
    });
  }
  function deleteNote(id) {
    setNotes((prev) => {
      return prev.filter((noteItem, index) => {
        return index !== id;
      });
    });
    console.log("delete");
  }
  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {notes &&
        notes.map((notei, index) => {
          return (
            <Note
              key={index}
              id={index}
              title={notei.title}
              content={notei.content}
              onDelete={deleteNote}
            />
          );
        })}

      <Footer />
    </div>
  );
}

export default App;
