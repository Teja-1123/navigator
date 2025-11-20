import { useEffect, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import "pdfjs-dist/web/pdf_viewer.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export default function Highlighter({ pageToGo, searchText }) {
  const containerRef = useRef(null);
  const pdfRef = useRef(null);

  // Load PDF once
  useEffect(() => {
    const loadPDF = async () => {
      const loadingTask = pdfjsLib.getDocument("/Maersk_report.pdf");
      pdfRef.current = await loadingTask.promise;
      renderPage(pageToGo, searchText);
    };
    loadPDF();
  }, []);

  // Re-render page on page or search text change
  useEffect(() => {
    if (pdfRef.current) {
      renderPage(pageToGo, searchText);
    }
  }, [pageToGo, searchText]);

  const renderPage = async (pageNumber, text) => {
    const page = await pdfRef.current.getPage(pageNumber);

    const containerWidth = containerRef.current.clientWidth;
    const viewport = page.getViewport({
      scale: containerWidth / page.getViewport({ scale: 1 }).width,
    });

    containerRef.current.innerHTML = "";

    const pageWrapper = document.createElement("div");
    pageWrapper.style.position = "relative";
    pageWrapper.style.marginBottom = "20px";

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.style.display = "block";
    pageWrapper.appendChild(canvas);
    containerRef.current.appendChild(pageWrapper);

    const context = canvas.getContext("2d");
    await page.render({ canvasContext: context, viewport }).promise;

    // Text layer
    const textLayerDiv = document.createElement("div");
    textLayerDiv.className = "textLayer";
    textLayerDiv.style.position = "absolute";
    textLayerDiv.style.top = 0;
    textLayerDiv.style.left = 0;
    textLayerDiv.style.height = `${viewport.height}px`;
    textLayerDiv.style.width = `${viewport.width}px`;
    pageWrapper.appendChild(textLayerDiv);

    const textContent = await page.getTextContent();

    pdfjsLib.renderTextLayer({
      textContent,
      container: textLayerDiv,
      viewport,
      textDivs: [],
    }).promise.then(() => {
      if (text && text.trim() !== "") {
        highlightExactPhrase(textLayerDiv, text);
      }
    });
  };

  // Exact phrase highlighting across spans
  const highlightExactPhrase = (textLayerDiv, searchText) => {
    const normalizedSearch = searchText.replace(/\s+/g, " ").trim().toLowerCase();

    // Collect all spans
    const spans = Array.from(textLayerDiv.querySelectorAll("span"));

    // Build a continuous string with span references
    let fullText = "";
    const spanRefs = [];
    spans.forEach((span) => {
      const text = span.textContent.replace(/\s+/g, " ");
      for (let i = 0; i < text.length; i++) {
        fullText += text[i];
        spanRefs.push(span);
      }
      fullText += " ";
      spanRefs.push(null); // space
    });

    // Find exact phrase
    const startIndex = fullText.toLowerCase().indexOf(normalizedSearch);
    if (startIndex === -1) return;

    const endIndex = startIndex + normalizedSearch.length;

    // Highlight only the spans in the phrase
    for (let i = startIndex; i < endIndex; i++) {
      const span = spanRefs[i];
      if (span) {
        span.style.backgroundColor = "yellow";
        span.style.opacity = 0.5;
      }
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100vh",
        overflowY: "auto",
      }}
    ></div>
  );
}
