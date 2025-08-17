import React, { useState } from 'react';
import { dictionaryData } from './data';


const DictionaryApp = () => {
    const [word, setWord] = useState('');
    const [meaning, setMeaning] = useState('')

    const handleSearch = () => {
        setMeaning('');
        let searchedWord = word.trim().toLowerCase();
         const foundWord = dictionaryData.find(item => item.word.trim().toLowerCase() == searchedWord);
         setMeaning(foundWord ? foundWord.meaning :"Word not found in the dictionary.");
    }

   return( <>
        <h1>
            Dictionary App
       </h1>
       <div>
           <input type='text' placeholder='Search for a word...' value={word} onChange={(e)=>setWord(e.target.value)}/>
           <button onClick={handleSearch}>Search</button>
       </div>
       <div>
           <h3>
           Definition:               
           </h3>
           <p>
               {meaning}
               </p>
       </div>
    </>)
} 
export default DictionaryApp