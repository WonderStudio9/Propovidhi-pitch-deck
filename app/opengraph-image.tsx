import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Propvidhi · The Property Protocol';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0A0A0A',
          color: '#F5F0E8',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 18, letterSpacing: '0.16em', color: 'rgba(245,240,232,0.4)' }}>
          PROPVIDHI · CONFIDENTIAL · 2026
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            The Property Protocol.
          </div>
          <div style={{ fontSize: 28, color: 'rgba(245,240,232,0.6)', marginTop: 18 }}>
            Infrastructure for India's $5.8T real estate decade.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 22, color: '#C5A44E', letterSpacing: '0.12em' }}>PROPVIDHI</div>
          <div style={{ fontSize: 18, color: 'rgba(245,240,232,0.4)' }}>deck.propvidhi.com</div>
        </div>
      </div>
    ),
    size,
  );
}
