import { ImageResponse } from 'next/og'

export const alt = 'Ege Kaya, M.Sc. Computer Science at UBC'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#FFFFFF',
          padding: '80px',
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 'normal',
            color: '#1B1B1B',
            marginBottom: 24,
            letterSpacing: '-0.02em',
          }}
        >
          Ege Kaya
        </div>

        <div
          style={{
            fontSize: 32,
            color: '#666666',
            marginBottom: 40,
            maxWidth: '800px',
            lineHeight: 1.4,
          }}
        >
          M.Sc. student in Computer Science, University of British Columbia
        </div>

      </div>
    ),
    {
      ...size,
    }
  )
}
