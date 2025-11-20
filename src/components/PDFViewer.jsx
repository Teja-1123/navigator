export default function PDFViewer({ page }) {
  return (
    <iframe
      src={`/Maersk_report.pdf#page=${page}&zoom=61`}
      width="100%"
      height="100%"
      style={{ border: "none" }}
    ></iframe>
  );
}
