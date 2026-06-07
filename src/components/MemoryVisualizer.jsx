import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

export default function MemoryVisualizer() {
  const [step, setStep] = useState(0);

  const steps = [
    { code: 'let a = 10;', desc: 'Declares primitive `a`. Stored directly in the Stack.' },
    { code: 'let b = a;', desc: 'Declares `b`. A copy of `a`\'s value is stored in the Stack.' },
    { code: 'let obj1 = { name: "Alice" };', desc: 'Declares `obj1`. Data stored in Heap. Reference stored in Stack.' },
    { code: 'let obj2 = obj1;', desc: 'Declares `obj2`. Copies the REFERENCE from `obj1` in the Stack.' },
    { code: 'obj2.name = "Bob";', desc: 'Mutates data in Heap. Both `obj1` and `obj2` reflect this change.' }
  ];

  const renderStack = () => {
    const items = [];
    if (step >= 1) items.push({ var: 'a', val: '10', ref: false });
    if (step >= 2) items.push({ var: 'b', val: '10', ref: false });
    if (step >= 3) items.push({ var: 'obj1', val: '0x001 (Ref)', ref: true, active: step === 3 });
    if (step >= 4) items.push({ var: 'obj2', val: '0x001 (Ref)', ref: true, active: step >= 4 });
    return items;
  };

  const renderHeap = () => {
    if (step >= 3) {
      return (
        <div className={`heap-object ${step === 5 ? 'mutated' : ''}`}>
          <div className="heap-addr">Address: 0x001</div>
          <div className="heap-data">
            {step < 5 ? '{ name: "Alice" }' : '{ name: "Bob" }'}
          </div>
        </div>
      );
    }
    return <div className="text-muted">Empty</div>;
  };

  return (
    <div className="memory-visualizer glass-panel">
      <div className="visualizer-header">
        <h3>Memory Visualizer (Stack vs Heap)</h3>
        <div className="controls">
          <button className="btn btn-secondary btn-sm" onClick={() => setStep(0)}>
            <RotateCcw size={14} /> Reset
          </button>
          <button 
            className="btn btn-primary btn-sm" 
            onClick={() => setStep(prev => Math.min(prev + 1, steps.length))}
            disabled={step === steps.length}
          >
            <Play size={14} /> Step {step < steps.length ? step + 1 : 'Done'}
          </button>
        </div>
      </div>

      <div className="code-stepper">
        {steps.map((s, idx) => (
          <div key={idx} className={`code-line ${step === idx + 1 ? 'active' : ''} ${step > idx + 1 ? 'done' : ''}`}>
            <code>{s.code}</code>
            {step === idx + 1 && <span className="step-desc">{s.desc}</span>}
          </div>
        ))}
      </div>

      <div className="memory-layout">
        <div className="memory-stack">
          <h4>Call Stack</h4>
          <div className="stack-container">
            {renderStack().map((item, idx) => (
              <div key={idx} className={`stack-frame ${item.active ? 'highlight' : ''}`}>
                <span className="var-name">{item.var}</span>
                <span className={`var-val ${item.ref ? 'is-ref' : ''}`}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="memory-heap">
          <h4>Heap (Dynamic Memory)</h4>
          <div className="heap-container">
            {renderHeap()}
          </div>
        </div>
      </div>
    </div>
  );
}
