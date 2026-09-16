import api from "./Api.jsx";
import { useState } from "react";
import "./Summarizer.css";

const Summarizer = () => {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim() || !file) {
      alert("Please provide all the required information");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("jobDescription", text);
      formData.append("resume", file);

      const response = await api.post("/api/analyze-resume", formData);

      setOutput(response.data);
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          err.message ||
          "Failed to summarize the text",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="Analyzer">
        <div className="InputRegion">
          <label>Job Description:</label>
          <textarea
            value={text}
            placeholder="Enter the job description"
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <br></br>

          <label>Upload Resume:</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <br></br>

          <button onClick={handleSubmit}>Analyze</button>
        </div>

        <div className="OutputRegion">
          <label>Analysis:</label>
          <pre>{output}</pre>
        </div>
      </div>
    </>
  );
};

export default Summarizer;
