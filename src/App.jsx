import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [inputData, setInputData] = useState('');
  const [tableData, setTableData] = useState([]);
  const [message, setMessage] = useState('');
  const tableRef = useRef(null);

  const generateTable = () => {
    if (inputData.trim() === '') {
      alert('Please paste some data');
      return;
    }

    const rows = inputData
      .split('\n')
      .filter((row) => {
        const trimmed = row.trim();
        if (trimmed === '') return false;
        // Ignore markdown divider rows (e.g. |---|---| or --- )
        if (/^[\s\|\-:]+$/.test(trimmed)) return false;
        return true;
      });

    const newTableData = rows.map((row) => {
      // Remove leading and trailing pipes if it's a markdown table
      const cleanedRow = row.trim().replace(/^\||\|$/g, '').trim();
      // Split by 1 or more tabs, two or more spaces, or pipe symbols
      return cleanedRow.split(/\t+| {2,}|\s*\|\s*/);
    });

    setTableData(newTableData);
    setMessage('Table generated successfully.');
  };

  const copyTable = () => {
    if (tableData.length === 0 || !tableRef.current) {
      alert('Generate table first');
      return;
    }

    const range = document.createRange();
    range.selectNode(tableRef.current);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);

    try {
      document.execCommand('copy');
      setMessage('Table copied! Paste directly into Word.');
    } catch (err) {
      alert('Copy failed');
    }

    window.getSelection().removeAllRanges();
  };

  const downloadWord = () => {
    if (tableData.length === 0 || !tableRef.current) {
      alert('Generate table first');
      return;
    }

    const htmlContent = `
      <html>
      <head>
        <meta charset="utf-8">
      </head>
      <body>
        ${tableRef.current.outerHTML}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', htmlContent], {
      type: 'application/msword',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AI_Table.doc';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <main className="container">
      <header>
        <h1>AI Table Generator</h1>
        <div className="subheading">
          Convert ChatGPT text, markdown tables, copied content, PDFs, and AI
          generated text into editable Word tables instantly.
          <br />
          <br />
          Paste your text → Generate Table → Copy directly into Microsoft Word.
        </div>
      </header>

      <section aria-label="Table Generator Tool">
        <h2>Convert Text To Table Instantly</h2>
        <p>
          This free online AI Table Generator helps you convert copied text into
          clean editable tables for Microsoft Word, Google Docs, Excel, and
          documents. It supports ChatGPT tables, markdown, Claude AI outputs,
          Gemini responses, tab-separated text, and multiple space formatting
          automatically.
        </p>

        <textarea
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          aria-label="Text to Table Input Area"
          placeholder="Paste ChatGPT or AI generated table here...

Example:

Feature    Competitors    AI Companion
Proactive messaging    ❌ Scheduled/None    ✅ Pattern-based
Learns user habits    ❌ Requires manual input    ✅ Automatic learning
Meal tracking    ❌ User must log    ✅ AI asks proactively"
        ></textarea>

        <div className="button-group">
          <button onClick={generateTable} aria-label="Generate Table">Generate Table</button>
          <button onClick={copyTable} aria-label="Copy Table to Clipboard">Copy Table</button>
          <button onClick={downloadWord} aria-label="Download as Word File">Download Word File</button>
        </div>

        <div id="tableContainer" aria-live="polite">
          {tableData.length > 0 && (
            <table ref={tableRef} id="generatedTable">
              <tbody>
                {tableData.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((col, colIndex) => {
                      if (rowIndex === 0) {
                        return <th key={colIndex} scope="col">{col.trim()}</th>;
                      } else {
                        return <td key={colIndex}>{col.trim()}</td>;
                      }
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {message && <div className="note" id="message" role="alert">{message}</div>}
      </section>

      <section className="keywords" aria-label="Related Search Keywords">
        <h2>Popular Searches</h2>
        <nav aria-label="Keywords">
          <span>Text To Table</span>
          <span>Word Table Maker</span>
          <span>AI Table Generator</span>
          <span>Markdown To Table</span>
          <span>ChatGPT Table Converter</span>
          <span>Online Table Creator</span>
          <span>Text To Word Table</span>
          <span>Copy Table To Word</span>
          <span>Editable Table Generator</span>
          <span>Paste Text Into Table</span>
        </nav>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently Asked Questions</h2>

        <article>
          <h3>How do I convert text into a Word table?</h3>
          <p>
            Paste your text into the AI Table Generator and click Generate Table.
            Then copy the generated table directly into Microsoft Word.
          </p>
        </article>

        <article>
          <h3>Can I paste ChatGPT tables here?</h3>
          <p>
            Yes. This tool supports ChatGPT, Claude, Gemini, markdown tables,
            copied PDFs, Excel data, and AI generated text.
          </p>
        </article>

        <article>
          <h3>Is this free?</h3>
          <p>Yes. The AI Table Generator is completely free to use online.</p>
        </article>

        <article>
          <h3>Does this work with Microsoft Word?</h3>
          <p>
            Yes. The generated table is a real HTML table and can be pasted
            directly into Word while preserving rows and columns.
          </p>
        </article>
      </section>
    </main>
  );
}

export default App;
