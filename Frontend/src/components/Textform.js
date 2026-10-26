import React, { useState } from "react";

export default function Textform(props) {
  const [text, setText] = useState("");
  
  const handleUpClick = () => {
    // setText("you clicked on handleupclick");                                 // console.log('Uppercase was clicked');
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to uppercase","success");
  };
  const handleLoClick = () => {
    let newText = text.toLowerCase();                       // setText("you clicked on handleLoclick");
    setText(newText);                                      // console.log('Uppercase was clicked');
     props.showAlert("Converted to lowercase","success");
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
    props.showAlert("Copied to clipboard","success");}
  ;
  const handleExtraSpaces = () => {
      let newText = text.split(/[ ]+/);    //this lines means slit or slice the string where you see one or more spaces
      setText(newText.join(" "))                     
       props.showAlert("extra spaces removed","success");
    };

  return (
    <>
      <div className="container" style={{color:props.mode==='light'?'black':'white'}}>
        <h1 style={{fontFamily:'fredoka'}} >{props.heading}</h1>
        <div className="mb-3 mt-3">
          {/* <label htmfor="myBox">comments</label> */}
          <textarea
            style={{backgroundColor:props.mode==='light'?'rgba(31, 40, 43, 0.86)':'rgb(80, 81, 82)',color: props.mode==='light'?'white':'white'}}
            value={text}
            placeholder="Enter text here..."
            onChange={handleOnChange}black
            className="form-control"
            id="mybox"
            rows="8"
          ></textarea>
        </div>
        <button disabled={text.length===0} className="btn mx-2 my-1 text-btn" onClick={handleUpClick}>
          Convert to uppercase
        </button>
        <button disabled={text.length===0} className="btn mx-2 my-1 text-btn" onClick={handleLoClick}>
          Convert to lowercase
        </button>
        <button disabled={text.length===0} className="btn mx-2 my-1 text-btn" onClick={handleExtraSpaces}>
          Remove extra spaces
        </button>
        <button disabled={text.length===0} className="btn mx-2 my-1 text-btn" onClick={handleClear}>
          Clear text
        </button>
        <button disabled={text.length===0} className="btn mx-2 my-1 text-btn" onClick={handleCopy}>
          Copy text
        </button>
      </div>

      <div className="container my-3 " style={{color:props.mode==='light'?'black':'white'}}>
        <h2 style={{fontFamily:'fredoka'}} >Your text summary</h2>
        
        <p style={{fontFamily:'fredoka'}} >
          {text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters
        </p>
        
        <p style={{fontFamily:'fredoka'}} >  {text.trim().length === 0
    ? 0
    : (text.trim().split(/\s+/).length * 0.008).toFixed(2)
  } Minutes read</p>
        
        <h2 style={{fontFamily:'fredoka'}} >Preview</h2>
        <p>{text.length>0?text:'enter some text to preview'}</p>
      </div>
    </>
  );
}
