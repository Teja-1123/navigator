import { useState } from "react";

import Highlighter from "./components/Highlighter";
import PDFViewer from "./components/pdfviewer";
import Analysis from "./components/analysis";
import "./App.css";


function App() {
  const [page, setPage] = useState(1);
  const [highlightWord, setHighlightWord] = useState("");
  const [useHighlighter, setUseHighlighter] = useState(false);

  const goToPage = (pageNumber, textToHighlight = "") => {
    setPage(pageNumber);
    setHighlightWord(textToHighlight);

    if (textToHighlight === "") {
      setUseHighlighter(false);       // Normal mode
    } else {
      setUseHighlighter(true);        // Highlight mode
    }
  };

  return (
    <div className="container">
      <div className="left-pane">
        
        {useHighlighter ? (
          <Highlighter 
            pageToGo={page} 
            searchText={highlightWord} 
          />
        ) : (
          <PDFViewer page={page} />
        )}

      </div>

      <div className="right-pane">
        <Analysis goToPage={goToPage} />
      </div>
    </div>
  );
}

export default App;
