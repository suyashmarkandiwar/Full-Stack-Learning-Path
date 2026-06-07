import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check } from 'lucide-react';
import QuizArea from './QuizArea';
import RunTimePreviewer from './RunTimePreviewer';

export default function ContentArea({ subPage, onQuizComplete }) {
  
  // Custom code component for Markdown to add "Copy" button
  const CodeRenderer = ({ node, inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '');
    const codeString = String(children).replace(/\n$/, '');
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
      navigator.clipboard.writeText(codeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (!inline && match) {
      return (
        <div className="code-block-container">
          <div className="code-header">
            <span className="lang-tag">{match[1]}</span>
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className={className}>
            <code className={className} {...props}>
              {children}
            </code>
          </pre>
          {/* Automatically add a RunTimePreviewer for executable code */}
          {match[1] === 'javascript' && (
            <RunTimePreviewer initialCode={codeString} />
          )}
        </div>
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  };

  return (
    <div className="content-container animate-fade-in" key={subPage.id}>
      <header className="content-header">
        <h1>{subPage.title}</h1>
      </header>

      <div className="markdown-body">
        <ReactMarkdown 
          components={{
            code: CodeRenderer
          }}
        >
          {subPage.content}
        </ReactMarkdown>
      </div>

      <div className="quiz-section">
        <QuizArea 
          questions={subPage.questions} 
          subPageId={subPage.id} 
          onComplete={onQuizComplete} 
        />
      </div>
    </div>
  );
}
