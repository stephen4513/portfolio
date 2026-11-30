import React from 'react';

const duration = 24;
const signals = [
  { name: 'CS', startsHigh: true, transitions: [2, 22] },
  { name: 'SCK', startsHigh: false, transitions: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19] },
  { name: 'MOSI', startsHigh: false, transitions: [3, 5.5, 9.5, 13.5, 15.5, 19.5] },
];

function Signal({ name, startsHigh, transitions }) {
  const points = [0, ...transitions, duration];

  return (
    <div className="trace-row">
      <span>{name}</span>
      <div className="trace-line">
        {points.slice(0, -1).map((start, index) => {
          const high = index % 2 === 0 ? startsHigh : !startsHigh;

          return (
            <span
              key={start}
              className={`trace-segment${high ? ' trace-high' : ''}`}
              style={{
                left: `${(start / duration) * 100}%`,
                width: `${((points[index + 1] - start) / duration) * 100}%`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function SignalDiagram() {
  return (
    <figure className="trace">
      <div className="trace-heading mono" aria-hidden="true">
        <span>SPI bus</span>
        <span>CS / SCK / MOSI</span>
      </div>
      <div className="trace-grid" aria-hidden="true">
        {signals.map((signal) => <Signal key={signal.name} {...signal} />)}
      </div>
      <figcaption className="mono">Illustrative timing for the SPI flash test bench</figcaption>
    </figure>
  );
}
