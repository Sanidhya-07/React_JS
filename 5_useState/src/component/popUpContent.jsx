import React from "react";
import { createPortal } from "React-DOM";

const PopUpContent = ({ copid }) => {
  
  return createPortal(
    <section>
      {copid && (
        <div style={{ position: "absolute", bottom: "3rem" }}>
          Copied to clipboard
        </div>
      )}
    </section>,
    document.querySelector("#modal-root"),
  );
};

export default PopUpContent;
