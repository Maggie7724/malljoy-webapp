// 本地 SVG 概念插画，不是商场实景或真实地图。
export function MallArtwork() {
  return (
    <svg
      viewBox="0 0 360 265"
      fill="none"
      aria-hidden="true"
      className="mall-art"
    >
      <defs>
        <linearGradient id="building" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#b6e6df" />
        </linearGradient>
        <linearGradient id="river" x2="1" y2="1">
          <stop stopColor="#86d5e1" />
          <stop offset="1" stopColor="#b1efdb" />
        </linearGradient>
      </defs>
      <ellipse cx="190" cy="220" rx="150" ry="32" fill="#b2e2d9" opacity=".5" />
      <path d="M12 210 204 151 350 216 161 264Z" fill="url(#river)" />
      <path d="m74 175 120-41 117 57-123 44Z" fill="#e9fbf4" />
      <path d="m102 109 99-32 77 37v81l-98 33-78-39Z" fill="url(#building)" />
      <path d="m102 109 78 39 98-34-77-37Z" fill="#fff" />
      <path d="m180 148 98-34v81l-98 33Z" fill="#87c9c7" />
      <path
        d="m117 128 49 24v18l-49-24Zm0 28 49 24v18l-49-24Z"
        fill="#60aeb3"
      />
      <path
        d="m192 155 73-25v16l-73 25Zm0 28 73-25v16l-73 25Z"
        fill="#d4f9ef"
      />
      <path d="m174 187 15 7v31l-15-7Z" fill="#3a858e" />
      <path d="m122 104 77-25 55 27-76 26Z" fill="#b2ead2" />
      <path d="m146 103 34 16 47-16-33-14Z" fill="#70beae" />
      <path d="m199 23 16 8v48l-16 5Z" fill="#95c9ce" />
      <path d="m199 23-9 5v51l9 5Z" fill="#d0eeeb" />
      <ellipse cx="200" cy="28" rx="16" ry="9" fill="#caefea" />
      <path d="M200 0v20" stroke="#66aab3" strokeWidth="3" />
      <path d="m302 112 17-6v71l-17 6Z" fill="#83c8c4" />
      <path d="m289 105 13 7v71l-13-7Z" fill="#c4e8df" />
      <path d="m286 105 16-6 20 7-20 7Z" fill="#effff8" />
      <path
        d="M63 171v36m-9-12 9 5 10-10"
        stroke="#599781"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="63" cy="167" rx="18" ry="26" fill="#77bd9b" />
      <path d="M300 194v25" stroke="#599781" strokeWidth="4" />
      <ellipse cx="300" cy="186" rx="15" ry="23" fill="#84cba7" />
      <path
        d="m26 227 55-17m152 29 64-21"
        stroke="#e8fff9"
        strokeWidth="3"
        strokeDasharray="6 7"
      />
      <path
        d="M89 66c0-13 10-22 22-22s22 9 22 22c0 17-22 33-22 33S89 83 89 66Z"
        fill="#138e97"
      />
      <circle cx="111" cy="65" r="7" fill="white" />
      <path d="m272 44 2 7 7 2-7 3-2 7-3-7-7-3 7-2Z" fill="#fff" />
      <circle cx="60" cy="111" r="4" fill="#fff" />
    </svg>
  );
}

export function PlaceArtwork({
  visual,
}: {
  visual: "cafe" | "botanical" | "gallery";
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      className={`place-art ${visual}`}
    >
      {visual === "cafe" ? (
        <>
          <rect width="320" height="200" fill="#e5dace" />
          <rect
            x="179"
            y="17"
            width="110"
            height="120"
            rx="52"
            fill="#b4bba2"
          />
          <path d="M232 18v117m-52-59h107" stroke="#f4eee5" strokeWidth="7" />
          <path d="M0 165 320 126v74H0Z" fill="#c49979" />
          <ellipse
            cx="137"
            cy="163"
            rx="77"
            ry="15"
            fill="#a77858"
            opacity=".35"
          />
          <ellipse cx="136" cy="157" rx="57" ry="12" fill="#f3e6d6" />
          <path d="M97 107h75v33c0 33-75 33-75 0Z" fill="#faf6e9" />
          <path
            d="M173 114h11c23 0 22 29-10 29"
            fill="none"
            stroke="#faf6e9"
            strokeWidth="10"
          />
          <ellipse cx="134" cy="108" rx="37" ry="10" fill="#784c32" />
          <path d="M119 107c8-12 32-7 29 0-5 10-22 8-29 0Z" fill="#e4c59f" />
          <path d="M40 62v79" stroke="#547565" strokeWidth="4" />
          <ellipse
            cx="30"
            cy="74"
            rx="12"
            ry="26"
            fill="#769581"
            transform="rotate(-30 30 74)"
          />
          <ellipse
            cx="52"
            cy="92"
            rx="12"
            ry="26"
            fill="#8ba58b"
            transform="rotate(30 52 92)"
          />
          <path d="M23 125h35l-5 29H29Z" fill="#d7c2a6" />
        </>
      ) : visual === "botanical" ? (
        <>
          <rect width="320" height="200" fill="#dbe7d5" />
          <circle cx="250" cy="47" r="66" fill="#eef0d7" />
          <path d="M0 166 320 140v60H0Z" fill="#a9bc9a" />
          <path
            d="M172 46v112m0-75-32-28m32 52 34-27"
            stroke="#658466"
            strokeWidth="5"
          />
          <ellipse
            cx="143"
            cy="56"
            rx="15"
            ry="34"
            fill="#72976e"
            transform="rotate(-42 143 56)"
          />
          <ellipse
            cx="200"
            cy="75"
            rx="15"
            ry="34"
            fill="#8dad7b"
            transform="rotate(43 200 75)"
          />
          <ellipse cx="173" cy="39" rx="15" ry="30" fill="#8dad7b" />
          <path d="M142 134h60l-9 49h-41Z" fill="#f4ecdd" />
          <path d="M62 108h44v58H62Z" fill="#c69e7f" />
          <path d="M84 111V66" stroke="#658466" strokeWidth="4" />
          <ellipse
            cx="73"
            cy="69"
            rx="13"
            ry="27"
            fill="#537f62"
            transform="rotate(-30 73 69)"
          />
          <ellipse
            cx="97"
            cy="80"
            rx="12"
            ry="25"
            fill="#72976e"
            transform="rotate(35 97 80)"
          />
          <rect x="228" y="145" width="57" height="12" rx="2" fill="#f4ead5" />
          <rect x="235" y="134" width="45" height="11" rx="2" fill="#d5ba8e" />
        </>
      ) : (
        <>
          <rect width="320" height="200" fill="#d7d9ef" />
          <path d="M28 200V74a76 76 0 0 1 152 0v126" fill="#b9bce0" />
          <path d="M52 200V78a52 52 0 0 1 104 0v122" fill="#efcbbf" />
          <path d="M76 200V81a28 28 0 0 1 56 0v119" fill="#f6e7ce" />
          <path d="M0 174 320 145v55H0Z" fill="#babbd7" />
          <circle cx="245" cy="71" r="42" fill="#eef0ff" />
          <path d="m216 71 29-29 28 29-28 29Z" fill="#b8b9d6" />
          <rect x="211" y="134" width="67" height="49" fill="#e6e8f1" />
          <circle cx="245" cy="117" r="27" fill="#9d9fc7" />
          <circle cx="237" cy="109" r="13" fill="#c3c5e6" />
        </>
      )}
    </svg>
  );
}
