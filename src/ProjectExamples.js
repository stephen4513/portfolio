import React, { useEffect, useId, useRef, useState } from 'react';
import './ProjectExamples.css';

function ExampleChoices({ legend, options, value, onChange }) {
  const name = useId();

  return (
    <fieldset className="example-choices">
      <legend>{legend}</legend>
      <div className="example-options">
        {options.map(([option, label]) => (
          <label className="example-option" key={option}>
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const flashFaults = [
  ['none', 'None'],
  ['mismatch', 'Wrong byte'],
  ['timeout', 'Timeout'],
];

const flashRuns = {
  none: {
    steps: ['OK', 'OK', 'Match'],
    message: 'Pass. Readback matched A5 5A at address 0x0010.',
  },
  mismatch: {
    steps: ['OK', 'OK', 'Mismatch'],
    message: 'Fail. At address 0x0011, the expected byte was 5A and the readback was 5B.',
  },
  timeout: {
    steps: ['OK', 'Timeout', 'Skipped'],
    message: 'Fail. Programming timed out, so the runner skipped readback.',
  },
};

export function FlashExample() {
  const [fault, setFault] = useState('none');
  const [run, setRun] = useState(null);

  function chooseFault(nextFault) {
    setFault(nextFault);
    setRun(null);
  }

  return (
    <>
      <p>Simulate writing two bytes, <code>A5 5A</code>, to flash and checking what comes back.</p>
      <div className="example-controls">
        <ExampleChoices legend="Flash fault" options={flashFaults} value={fault} onChange={chooseFault} />
        <button className="example-button" type="button" onClick={() => setRun(flashRuns[fault])}>
          Run test
        </button>
      </div>
      <ol className="flash-stages">
        {['Erase', 'Program', 'Readback'].map((stage, index) => (
          <li key={stage} data-result={run?.steps[index]}>
            <span>{stage}</span>
            <small>{run?.steps[index] ?? 'Pending'}</small>
          </li>
        ))}
      </ol>
      <p className="example-result" role="status">{run?.message ?? 'Ready to run.'}</p>
    </>
  );
}

// Extended Hamming (8,4) codeword for data 1010. Bit 8 holds the overall parity.
const codeword = [1, 0, 1, 1, 0, 1, 0, 0];
const dataPositions = [2, 4, 5, 6];

function describeReadback(received) {
  let syndrome = 0;
  for (let index = 0; index < 7; index += 1) {
    if (received[index]) syndrome ^= index + 1;
  }

  const oddParity = received.reduce((sum, bit) => sum + bit, 0) % 2 === 1;
  if (syndrome && !oddParity) {
    return 'Double-bit error detected. The controller flags the read as uncorrectable.';
  }

  const correctedPosition = oddParity ? syndrome || 8 : 0;
  const data = dataPositions.map((index) => (
    index + 1 === correctedPosition ? 1 - received[index] : received[index]
  )).join('');

  return correctedPosition
    ? `Bit ${correctedPosition} corrected. Decoded data is ${data}.`
    : `No errors detected. Decoded data is ${data}.`;
}

export function EccExample() {
  const [flipped, setFlipped] = useState([]);
  const received = codeword.map((bit, index) => flipped.includes(index) ? 1 - bit : bit);

  function toggleBit(index) {
    setFlipped((previous) => previous.includes(index)
      ? previous.filter((position) => position !== index)
      : [...previous, index]);
  }

  return (
    <>
      <p>Flip up to two bits in this eight-bit example and see what the decoder can recover.</p>
      <div className="ecc-bits" role="group" aria-label="Received bits">
        {received.map((bit, index) => {
          const changed = flipped.includes(index);

          return (
            <button
              className="ecc-bit"
              key={index}
              type="button"
              aria-label={`Flip bit ${index + 1}, currently ${bit}`}
              aria-pressed={changed}
              disabled={!changed && flipped.length === 2}
              onClick={() => toggleBit(index)}
            >
              <small aria-hidden="true">{index + 1}</small>
              <span>{bit}</span>
            </button>
          );
        })}
      </div>
      <p className="example-result" role="status">{describeReadback(received)}</p>
      <button className="example-button secondary" type="button" onClick={() => setFlipped([])}>
        Reset bits
      </button>
    </>
  );
}

export function CanExample() {
  const [heartbeatLost, setHeartbeatLost] = useState(false);
  const leader = heartbeatLost ? 2 : 1;

  return (
    <>
      <p>In this four-node simulation, the followers watch for the leader’s heartbeat.</p>
      <div className="can-diagram">
        <div className="can-bus">CAN bus</div>
        <ol className="can-nodes">
          {[1, 2, 3, 4].map((node) => {
            const state = node === leader ? 'Leader'
              : node === 1 ? 'Offline' : 'Follower';

            return (
              <li key={node} data-state={state}>
                <span>Node {node}</span>
                <small>{state}</small>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="example-result" role="status">
        {heartbeatLost
          ? 'Node 1 missed its heartbeat. Node 2 took over as leader.'
          : 'Node 1 is sending heartbeats. All four nodes are online.'}
      </p>
      <button className="example-button" type="button" onClick={() => setHeartbeatLost(!heartbeatLost)}>
        {heartbeatLost ? 'Reset simulation' : 'Stop leader heartbeat'}
      </button>
    </>
  );
}

const pulseOptions = [['clean', 'Clean signal'], ['missed', 'Low-amplitude pulse']];
const cleanPulses = [54, 54, 54, 54, 54, 54];
const lowPulse = [54, 54, 19, 54, 54, 54];
const pulseDuration = 6;
const cutoff = 40;

function PulseTrace({ heights }) {
  const canvas = useRef(null);

  useEffect(() => {
    const context = canvas.current.getContext('2d');
    if (!context) return;

    const { width, height } = canvas.current;
    const baseline = 88;
    context.clearRect(0, 0, width, height);
    context.strokeStyle = '#62695c';
    context.lineWidth = 1;
    context.setLineDash([6, 5]);
    context.beginPath();
    context.moveTo(0, baseline - cutoff);
    context.lineTo(width, baseline - cutoff);
    context.stroke();

    context.strokeStyle = '#efc780';
    context.lineWidth = 2.5;
    context.setLineDash([]);
    context.beginPath();
    context.moveTo(0, baseline);

    heights.forEach((amplitude, index) => {
      const start = (index * width) / pulseDuration;
      const interval = width / pulseDuration;
      context.lineTo(start + interval * 0.16, baseline);
      context.lineTo(start + interval * 0.29, baseline - amplitude * 0.16);
      context.lineTo(start + interval * 0.43, baseline - amplitude);
      context.lineTo(start + interval * 0.58, baseline - amplitude * 0.26);
      context.lineTo(start + interval * 0.68, baseline - amplitude * 0.34);
      context.lineTo(start + interval * 0.88, baseline);
    });

    context.lineTo(width, baseline);
    context.stroke();
  }, [heights]);

  return (
    <figure className="pulse-trace" aria-label="Six-second sample pulse trace with detection threshold">
      <canvas ref={canvas} width={576} height={104} aria-hidden="true" />
      <figcaption><span>0 s</span><span>6 s</span></figcaption>
    </figure>
  );
}

export function WearableExample() {
  const [signal, setSignal] = useState('clean');
  const heights = signal === 'clean' ? cleanPulses : lowPulse;
  const peaks = heights.filter((amplitude) => amplitude >= cutoff).length;
  const bpm = (peaks / pulseDuration) * 60;

  return (
    <>
      <p>Compare two sample pulse traces. The dashed line is the detection threshold.</p>
      <ExampleChoices legend="Pulse signal" options={pulseOptions} value={signal} onChange={setSignal} />
      <PulseTrace heights={heights} />
      <p className="example-result" role="status">
        <strong>{bpm} bpm</strong> from {peaks} detected peaks in six seconds.
        {signal === 'missed' && ' One pulse falls below the threshold.'}
      </p>
    </>
  );
}

const threadCounts = [[1, '1 thread'], [2, '2 threads'], [4, '4 threads']];
const rowCount = 9;

export function MatrixExample() {
  const [threads, setThreads] = useState(4);
  const rowsPerThread = Math.floor(rowCount / threads);
  const extraRows = rowCount % threads;
  const groups = Array.from({ length: threads }, (_, index) => {
    const firstRow = index * rowsPerThread + Math.min(index, extraRows) + 1;
    const groupSize = rowsPerThread + (index < extraRows ? 1 : 0);

    return Array.from({ length: groupSize }, (_, offset) => firstRow + offset);
  });

  return (
    <>
      <p>Split nine sample output rows into contiguous chunks, one chunk per thread.</p>
      <ExampleChoices legend="Worker threads" options={threadCounts} value={threads} onChange={setThreads} />
      <div className="matrix-rows" aria-hidden="true">
        {groups.map((rows, index) => rows.map((row) => (
          <span data-thread={index + 1} key={row}>{row}</span>
        )))}
      </div>
      <ul className="matrix-legend" aria-label="Row assignments">
        {groups.map((rows, index) => (
          <li key={index} data-thread={index + 1}>
            Thread {index + 1} · rows {rows[0]}–{rows[rows.length - 1]}
          </li>
        ))}
      </ul>
    </>
  );
}

const checkoutSteps = [
  { message: 'Recipe locked.', action: 'Open demo checkout' },
  { message: 'Checkout opened. The recipe is still locked.', action: 'Simulate payment' },
  { message: 'Payment confirmed. Waiting for the webhook.', action: 'Send demo webhook' },
  { message: 'Webhook received. Recipe unlocked.', action: 'Start over' },
];

export function RecipeExample() {
  const [step, setStep] = useState(0);
  const unlocked = step === checkoutSteps.length - 1;

  return (
    <>
      <p>Walk through a simulated purchase using a sample recipe.</p>
      <div className="sample-recipe">
        <h4>Lemon butter pasta</h4>
        <p className="example-result" role="status">{checkoutSteps[step].message}</p>
        {unlocked && (
          <p>Toss hot pasta with butter, lemon zest, and a splash of pasta water. Finish with parmesan.</p>
        )}
      </div>
      <button
        className="example-button"
        type="button"
        onClick={() => setStep((step + 1) % checkoutSteps.length)}
      >
        {checkoutSteps[step].action}
      </button>
    </>
  );
}
