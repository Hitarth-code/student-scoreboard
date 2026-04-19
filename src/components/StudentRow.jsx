import { useState, useRef } from "react";


function StudentRow({ student, index, updateScore }) {
  
  const [inputScore, setInputScore] = useState(student.score);

  
  const isPassing = student.score >= 40;

  
  const currentAudio = useRef(null);

  const playMusic = (score) => {
    
    if (currentAudio.current) {
      currentAudio.current.pause();
      currentAudio.current.currentTime = 0;
    }

   
    const musicFile = score >= 40 ? "/pass.mp4" : "/fail.mp4";


    const audio = new Audio(musicFile);
    audio.play();

   
    currentAudio.current = audio;
  };

  const handleUpdate = () => {
    updateScore(student.id, inputScore);
    playMusic(Number(inputScore)); 
  };

  return (
    <tr>
      <td>{index}</td>
      <td>{student.name}</td>
      <td>{student.score}</td>

     
      <td>
        <span className={isPassing ? "status pass" : "status fail"}>
          {isPassing ? "Pass" : "Fail"}
        </span>
      </td>

      <td className="update-cell">
        <input
          type="number"
          value={inputScore}
          onChange={(e) => setInputScore(e.target.value)}
          min="0"
          max="100"
        />
        <button onClick={handleUpdate}>Update</button>
      </td>
    </tr>
  );
}

export default StudentRow;