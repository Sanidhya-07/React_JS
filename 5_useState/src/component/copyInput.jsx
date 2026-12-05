import React, { useState } from "react";
import "./popUpContent.jsx"
const CopyInput = () => {
  const [inputValue, setInputvalue] = useState("");
  const [copid, setCopid] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(inputValue).then(() => {
      setCopid(true);

      setTimeout(() => {
        setCopid(false);
      }, 2000);
    });
  };

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputvalue(e.target.value)}
      />

      <button onClick={handleCopy}>Copy</button>

      <PopUpcontent copid={copid} />
    </div>
  );
};

export default CopyInput;
