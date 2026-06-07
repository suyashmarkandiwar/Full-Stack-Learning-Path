import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Terminal } from 'lucide-react';

export default function RunTimePreviewer({ initialCode }) {
  const [code, setCode] = useState(initialCode || '');
  const [output, setOutput] = useState([]);
  const iframeRef = useRef(null);

  useEffect(() => {
    setCode(initialCode || '');
    setOutput([]);
  }, [initialCode]);

  const handleRun = () => {
    setOutput([]); // Clear previous output
    
    // Create an iframe to sandbox execution
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Build the HTML to inject
    const srcDoc = `
      <!DOCTYPE html>
      <html>
        <head>
          <script>
            // Intercept console.log
            const originalLog = console.log;
            console.log = function(...args) {
              const msg = args.map(a => 
                typeof a === 'object' ? JSON.stringify(a) : String(a)
              ).join(' ');
              window.parent.postMessage({ type: 'CONSOLE_LOG', msg }, '*');
              originalLog.apply(console, args);
            };

            // Catch errors
            window.onerror = function(message, source, lineno, colno, error) {
              window.parent.postMessage({ type: 'CONSOLE_ERROR', msg: message }, '*');
              return true;
            };

            window.addEventListener('message', (event) => {
              if (event.data.type === 'EXECUTE') {
                try {
                  // Execute code
                  const result = eval(event.data.code);
                  if (result !== undefined) {
                    console.log('Returned:', result);
                  }
                } catch (err) {
                  window.parent.postMessage({ type: 'CONSOLE_ERROR', msg: err.toString() }, '*');
                }
              }
            });
          </script>
        </head>
        <body></body>
      </html>
    `;

    iframe.srcdoc = srcDoc;

    // We must wait for the iframe to load before sending the code
    iframe.onload = () => {
      iframe.contentWindow.postMessage({ type: 'EXECUTE', code }, '*');
    };
  };

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === 'CONSOLE_LOG') {
        setOutput(prev => [...prev, { type: 'log', text: event.data.msg }]);
      } else if (event.data.type === 'CONSOLE_ERROR') {
        setOutput(prev => [...prev, { type: 'error', text: event.data.msg }]);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="runtime-previewer glass-panel">
      <div className="previewer-header">
        <Terminal size={18} className="icon-terminal" />
        <span>Interactive Code Sandbox</span>
        <div className="actions">
          <button className="btn-icon" onClick={() => setCode(initialCode || '')} title="Reset">
            <RotateCcw size={16} />
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleRun}>
            <Play size={14} /> Run Code
          </button>
        </div>
      </div>
      
      <div className="editor-area">
        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="console-area">
        <div className="console-header">Output Console</div>
        <div className="console-output">
          {output.length === 0 ? (
            <span className="text-muted">No output... Click Run to execute.</span>
          ) : (
            output.map((line, idx) => (
              <div key={idx} className={`console-line ${line.type}`}>
                <span className="chevron">{'>'}</span> {line.text}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Hidden iframe for sandboxed execution */}
      <iframe ref={iframeRef} style={{ display: 'none' }} sandbox="allow-scripts" title="sandbox" />
    </div>
  );
}
