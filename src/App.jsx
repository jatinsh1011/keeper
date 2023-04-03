import './App.css';
import React from 'react';
import Footer from './Footer';
import Header from './Header';
import Notes from './Notes';

function App() {
  return (
    <div className="App">
      <Header/>
      <Notes/>
      <Footer/>
    </div>
  );
}

export default App;
