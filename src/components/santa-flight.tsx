export function SantaFlight() {
  return (
    <div className="santa-flight" aria-hidden="true">
      <svg viewBox="0 0 184 100" fill="none" className="santa-plane">
        <g strokeLinejoin="round" strokeLinecap="round">
          {/* Far wing, tailplane and landing gear. */}
          <path d="m84 57 27-37 21-1-15 40z" fill="#748792" stroke="#abb9be"/>
          <path d="M22 56 8 39l9-1 23 21" fill="#903d36" stroke="#da9480"/>
          <path d="m17 46 8 1 4 4-8-1z" fill="#f0d8c2"/>
          <path d="m87 70 11 15 15-17m-17 3 7 13" stroke="#9ca7ac" strokeWidth="2"/>
          <circle cx="99" cy="85" r="6" fill="#222a30" stroke="#989ea1"/>
          <circle cx="99" cy="85" r="2" fill="#b2b6b3"/>
          {/* Santa's trailing scarf, open jacket, face and floppy cap. */}
          <path d="M86 42c-12 1-15-9-23-7-6 1-9 0-13-2 4 7 9 8 15 7 8-1 13 11 23 8" fill="#b8463c"/>
          <path d="M78 56q-1-17 10-21 12-1 18 18l-4 6" fill="#be5547" stroke="#df8d77"/>
          <path d="m81 49 5-9 6 5-3 8" fill="#f3dfc8"/>
          <path d="M83 28q1-10 13-9 9 2 10 10l4 4-5 2q-2 10-12 10-12-2-10-17" fill="#eab189"/>
          <path d="M84 29q1 7 8 5 4-4 9 1l6-2q-1 10-12 15-11-3-14-13z" fill="#fff1db"/>
          <path d="M80 24q6-17 15-14l9 12-17 3-11-4-6 1q4-8 10-8z" fill="#bb4940"/>
          <path d="m82 24 20-4 2 5-21 5z" fill="#f6e6d4"/>
          <circle cx="70" cy="23" r="3.5" fill="#f6e6d4"/>
          <circle cx="100" cy="28.5" r="1.1" fill="#30251f"/>
          <path d="m96 46 8 6 10-2" stroke="#bc594b" strokeWidth="6"/>
          <circle cx="114" cy="50" r="3.2" fill="#583f33"/>
          {/* Open cockpit, curved fuselage and near wing. */}
          <path d="M15 54q24 3 58 1l9-3q11 8 25 1l5-4q17-5 30 1l8 8-5 9q-21 12-61 7L29 63z" fill="#aa493e" stroke="#da9684" strokeWidth="1.2"/>
          <path d="M30 59q52 8 112-3l-1 3q-61 12-104 3z" fill="#edcdb0"/>
          <path d="m79 65-34 20 14 4 54-20-1-5z" fill="#b9c5c6" stroke="#e4e4db"/>
          <path d="m50 82 5 5 7-2-6-6z" fill="#b35648"/>
          <path d="M114 50q0-10 4-11l6 10" fill="#9ad2df" fillOpacity=".65" stroke="#d4e3df"/>
          <path d="m140 49 9 4 2 10-9 5z" fill="#aca89e"/>
          <path d="m150 58 9-1" stroke="#e6c69e" strokeWidth="3"/>
          <ellipse cx="158" cy="57" rx="3" ry="22" fill="#d1e3eb" opacity=".15"/>
          <g className="propeller"><path d="m158 56-1-18q-4-1-3 6zm0 2 2 18q4 1 3-6z" fill="#d7b78d"/></g>
          <circle cx="158" cy="57" r="2.5" fill="#ead9be"/>
        </g>
      </svg>
    </div>
  );
}
