export function Symbols() {
  return (
    <svg aria-hidden="true" className="symbols" xmlns="http://www.w3.org/2000/svg">
    <symbol id="voice" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 8.7a5 5 0 0 1 0 6.6M19 5.5a9.5 9.5 0 0 1 0 13"/></symbol>
    <symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M5.3 4.7c0-1.7 1.6-2.6 3-1.8l12 7.3c1.3.8 1.3 2.8 0 3.6l-12 7.3c-1.4.8-3-.1-3-1.8z"/></symbol>
    <symbol id="pause" viewBox="0 0 24 24"><path strokeWidth="4.2" d="M8 5.5v13M16 5.5v13"/></symbol>
    <symbol id="camera" viewBox="0 0 24 24"><path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="4"/></symbol>
    <symbol id="read" viewBox="0 0 24 24"><path d="M3 10v4m4.5-8v12M12 3v18m4.5-15v12M21 9v6"/></symbol>
    <symbol id="ask" viewBox="0 0 24 24"><path d="M5 17a9.35 9.35 0 1 1 4.1 3.2L3 21zM9.4 9.4a2.6 2.6 0 1 1 4 2.2c-1 .7-1.4 1-1.4 2.1M12 16.8v.1"/></symbol>
    <symbol id="write" viewBox="0 0 24 24"><path d="M14 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M8 11l4 4 9-10"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m5.5 5.5 13 13m0-13-13 13"/></symbol>
    <symbol id="menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>
    <symbol id="github" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.2-1.7-1.2-1.7-1.1-.8.1-.8.1-.8 1.1.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.3-3.2-.2-.3-.6-1.5.1-3.1 0 0 1-.4 3.2 1.2a11.3 11.3 0 0 1 5.9 0c2.2-1.6 3.2-1.2 3.2-1.2.7 1.6.3 2.8.1 3.1.8.8 1.3 1.9 1.3 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/></symbol></svg>
  )
}

export function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={'#' + name} /></svg>
}

export function SoundBars() {
  return <div className="sound-bars"><i /><i /><i /><i /><i /><i /><i /></div>
}
