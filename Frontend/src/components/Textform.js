import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ailogo from "../assets/ailogo.png";
import downloadlogo from "../assets/downloadlogo.png";
import { jsPDF } from "jspdf";

const API_URL = process.env.REACT_APP_API_URL;

export default function Textform(props) {
  const [text, setText] = useState("");
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");

  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);


  const handleUpClick = () => {
    // setText("you clicked on handleupclick");                                 // console.log('Uppercase was clicked');
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to uppercase", "success");
  };

  const handleDownloadPDF = () => {
    if (!text.trim()) {
      props.showAlert("No text available to download", "warning");
      return;
    }

    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 15;
    const lineHeight = 7;
    const maxWidth = pageWidth - margin * 2;

    let y = 20;

    const paragraphs = text.split(/\r?\n/);

    paragraphs.forEach((paragraph) => {
      const lines = doc.splitTextToSize(paragraph || " ", maxWidth);

      lines.forEach((line) => {
        if (y + lineHeight > pageHeight - margin) {
          doc.addPage();
          y = 20;
        }

        doc.text(line, margin, y);
        y += lineHeight;
      });

      y += 3;
    });

    doc.save("TextUtils-Document.pdf");

    props.showAlert("PDF downloaded successfully", "success");
  };


  const handleAI = async (action) => {
    if (!text.trim()) {
      props.showAlert("Please enter some text", "warning");
      return;
    }

    setLoading(true);
    setAiResult("");

    try {
      const response = await fetch(`${API_URL}/api/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, action }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }

      setAiResult(data.result);
      props.showAlert("AI result generated successfully", "success");
    } catch (error) {
      props.showAlert(error.message, "danger");
    } finally {
      setLoading(false);
    }
  };




  const handleLoClick = () => {
    let newText = text.toLowerCase();                       // setText("you clicked on handleLoclick");
    setText(newText);                                      // console.log('Uppercase was clicked');
    props.showAlert("Converted to lowercase", "success");
  };
  const handleClear = () => {
    let newText = "";                                      // setText("you clicked on handleupclick");
    setText(newText);
  };
  const handleOnChange = (event) => {
    setText(event.target.value);                            // console.log("onchange"); this line said give me the current text inside the textarea
  };
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to clipboard", "success");
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);    //this lines means slit or slice the string where you see one or more spaces
    setText(newText.join(" "))
    props.showAlert("extra spaces removed", "success");
  };

  const handleRemoveDuplicateLines = () => {
    const lines = text.split(/\r?\n/);
    const uniqueLines = [...new Set(lines)];

    setText(uniqueLines.join("\n"));
    props.showAlert("Duplicate lines removed", "success");
  };

  const handleSentenceCase = () => {
    const result = text.toLowerCase().replace(
      /(^\s*[a-z]|[.!?]\s+[a-z])/g,
      (match) => match.toUpperCase()
    );

    setText(result);
    props.showAlert("Converted to sentence case", "success");
  };

  // Replace first occurrence
  const handleReplace = () => {
    if (!findText.trim()) {
      props.showAlert("Enter text to find", "warning");
      return;
    }

    const escapedFind = findText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedFind, "i");

    if (!regex.test(text)) {
      props.showAlert("Text not found", "warning");
      return;
    }

    setText(text.replace(regex, () => replaceText));
    props.showAlert("Text replaced successfully", "success");
  };

  // Replace all occurrences
  const handleReplaceAll = () => {
    if (!findText.trim()) {
      props.showAlert("Enter text to find", "warning");
      return;
    }

    const escapedFind = findText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedFind, "gi");

    if (!regex.test(text)) {
      props.showAlert("Text not found", "warning");
      return;
    }

    setText(text.replace(regex, () => replaceText));
    props.showAlert("All occurrences replaced", "success");
  };

  return (
    <>
      <div className="container" style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
        <h1 className="mb-0" style={{ fontFamily: 'Montserrat', fontWeight: '250' }} >{props.heading}</h1>
        <div className="mb-3 mt-3">
          {/* <label htmfor="myBox">comments</label> */}
          <textarea
            style={{ backgroundColor: props.mode === 'light' ? 'rgba(31, 40, 43, 0.86)' : 'rgb(80, 81, 82)', color: props.mode === 'light' ? 'white' : 'white' }}
            value={text}
            placeholder="Enter text here..."
            onChange={handleOnChange}
            className="form-control"
            id="mybox"
            rows="8"
          ></textarea>


          <div className={`text-stats ${props.mode === "dark" ? "stats-dark" : ""}`}>
            <div className="text-stat">
              <div className="text-stat-content">
                <span className="stat-number">{text.trim() ? text.trim().split(/\s+/).length : 0}</span>
                <span className="stat-label">Words</span>
              </div>
              <div className="stat-underline stat-blue"></div>
            </div>

            <div className="text-stat">
              <div className="text-stat-content">
                <span className="stat-number">{text.length}</span>
                <span className="stat-label">Characters</span>
              </div>
              <div className="stat-underline stat-green"></div>
            </div>

            <div className="text-stat">
              <div className="text-stat-content">
                <span className="stat-number">
                  {((text.trim() ? text.trim().split(/\s+/).length : 0) / 225).toFixed(2)}
                </span>
                <span className="stat-label">Minutes read</span>
              </div>
              <div className="stat-underline stat-orange"></div>
            </div>
          </div>


        </div>
        <button disabled={text.length === 0} className="btn mx-2 my-1 text-btn" onClick={handleUpClick}>
          Uppercase
        </button>
        <button disabled={text.length === 0} className="btn mx-2 my-1 text-btn" onClick={handleLoClick}>
          Lowercase
        </button>
        <button disabled={text.length === 0} className="btn mx-2 my-1 text-btn" onClick={handleExtraSpaces}>
          Remove extra spaces
        </button>
        <button disabled={text.length === 0} className="btn mx-2 my-1 text-btn" onClick={handleClear}>
          Clear text
        </button>
        <button disabled={text.length === 0} className="btn mx-2 my-1 text-btn" onClick={handleCopy}>
          Copy text
        </button>
        <button disabled={!text.trim()} className="btn mx-2 my-1 text-btn" onClick={handleRemoveDuplicateLines}>
          Remove Duplicate Lines
        </button>

        <button disabled={!text.trim()} className="btn mx-2 my-1 text-btn" onClick={handleSentenceCase}>
          Sentence Case
        </button>

        <button
          className="btn mx-2 my-1 text-btn"
          onClick={() => setShowFindReplace(!showFindReplace)}
           disabled={!text.trim()}
        >
          <i className="fa-solid fa-magnifying-glass me-2"></i>
          Find & Replace
        </button>

       
        {showFindReplace && (
          <div className="find-replace-box my-3">
            <h5>Find and Replace</h5>

            <div className="d-flex flex-wrap gap-2">
              <input
                type="text"
                className="form-control find-input"
                placeholder="Find text..."
                value={findText}
                onChange={(e) => setFindText(e.target.value)}
              />

              <input
                type="text"
                className="form-control find-input"
                placeholder="Replace with..."
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
              />
            </div>

            <div className="d-flex gap-2 mt-3">
              <button
                className="btn text-btn"
                disabled={!text || !findText.trim()}
                onClick={handleReplace}
              >
                Replace
              </button>

              <button
                className="btn text-btn"
                disabled={!text || !findText.trim()}
                onClick={handleReplaceAll}
              >
                Replace All
              </button>
            </div>
          </div>
        )}


        <hr className="my-4" />

        <div className="d-flex align-items-center mt-3 gap-1">
          <h3 className="mb-0" style={{ fontFamily: "fredoka" }}>
            Ai
          </h3>

          <img
            src={ailogo}
            alt="Gemini"
            className="gemini-logo"
          />
        </div>

        <div className="d-flex flex-wrap gap-2 my-3">
          <button
            className="btn text-btn"
            disabled={!text.trim() || loading}
            onClick={() => handleAI("summarize")}
          >
            Summarize Text
          </button>

          <button
            className="btn text-btn"
            disabled={!text.trim() || loading}
            onClick={() => handleAI("improve")}
          >
            Fix Grammar
          </button>

          <button
            className="btn text-btn"
            disabled={!text.trim() || loading}
            onClick={() => handleAI("formal")}
          >
            Formal Tone
          </button>

          <button
            className="btn text-btn"
            disabled={!text.trim() || loading}
            onClick={() => handleAI("emailComposer")}
          >
            Email Composer
          </button>

          <button
            className="btn text-btn"
            disabled={!text.trim() || loading}
            onClick={() => handleAI("actionItems")}
          >
            Text to Action Items
          </button>
        </div>


        {loading && (
          <p role="status">AI is processing your text...</p>
        )}

        {aiResult && (
          <div className="card my-4">
            <div className="card-body">
              <h5>AI Result</h5>

              <p style={{ whiteSpace: "pre-wrap" }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {aiResult.replace(/\n{3,}/g, "\n\n")}
                </ReactMarkdown>
              </p>

              <button
                className="btn btn-outline-secondary"
                onClick={() => {
                  navigator.clipboard.writeText(aiResult);
                  props.showAlert("AI result copied", "success");
                }}
              >
                Copy Result
              </button>

              <button
                className="btn btn-outline-primary mx-2"
                onClick={() => setText(aiResult)}
              >
                Replace Original Text
              </button>
            </div>
          </div>
        )}

      </div>


      <div className="container my-3 " style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
        <hr className="my-4" />

        <h2 style={{ fontFamily: 'urbanist' }} >Preview</h2>

        <p className={`text-preview ${props.mode === 'dark' ? 'preview-dark' : 'preview-light'}`}>
          {text.length > 0 ? text : 'Enter some text to preview'}
        </p>
        {/* <h4 style={{ fontFamily: 'fredoka' }} >Your text summary</h4>
        <p style={{ fontFamily: 'fredoka' }} >
          {text.split(/\s+/).filter((element) => { return element.length !== 0 }).length} words and {text.length} characters
        </p>

        <p style={{ fontFamily: 'fredoka' }} >  {text.trim().length === 0
          ? 0
          : (text.trim().split(/\s+/).length * 0.008).toFixed(2)
        } Minutes read</p> */}

        <div className="text-end pe-4">
          <button
            className="btn btn-dark my-3 mb-4"
            disabled={!text.trim()}
            onClick={handleDownloadPDF}
          >
            <img src={downloadlogo} alt="" className="download-logo" />
            Download as PDF
          </button>
        </div>
      </div>
    </>
  );
}
