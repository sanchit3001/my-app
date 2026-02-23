import React, {useState} from 'react'
import Alert from './Alert';

export default function TextForm(props) {
    const handleUpClick = () => {
        console.log("Uppercase was clicked");
        console.log(text.toUpperCase());
        setText(text.toUpperCase());
        props.showAlert("Converted to Uppercase", "success");
    }
    const handleLowerClick = () => {
        console.log("Lowercase was clicked");
        console.log(text.toLowerCase());
        setText(text.toLowerCase());
        props.showAlert("Converted to Lowercase", "success");
    }
    const handleClearText = () => {
        console.log("Clear Text was clicked");
        setText("");
        props.showAlert("Text Cleared", "success");
    }
    const handleOnChange = (event) => {
        //console.log("Onchange was clicked");
        //console.log(text.toUpperCase());
        console.log(event.target);
        console.log(event.target.value);
        setText(event.target.value);
    }
  const [text, setText] = useState("Enter text here");
  console.log(text);
  console.log(setText);
    return (
    <>
    <h1>{props.heading}</h1>
    <div className="container">
        <div className="mb-3">
        <textarea className="form-control" id="myTextBox" onChange={handleOnChange} rows="10" value={text}></textarea>
        </div>
        <button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary" onClick={handleLowerClick}>Convert to Lowercase</button>
        <button className="btn btn-primary" onClick={handleClearText}>Clear Text</button>
        </div>
        <div className="container my-3"> 
        <h2>Your Text Summary</h2>
        <p>
            {text.split(" ").length} words and {text.length} characters</p>
        </div>

        </>
  )
}   