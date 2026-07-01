import React from "react";

export function MakeIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="18" r="4.5" fill="#6D28D9" />
      <circle cx="29" cy="10" r="4.5" fill="#6D28D9" />
      <circle cx="29" cy="26" r="4.5" fill="#6D28D9" />
      <line x1="11" y1="16.5" x2="25" y2="11.5" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
      <line x1="11" y1="19.5" x2="25" y2="24.5" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function N8nIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.53} viewBox="0 0 228 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M204 48C192.817 48 183.42 40.3514 180.756 30H153.248C147.382 30 142.376 34.241 141.412 40.0272L140.425 45.9456C139.489 51.5648 136.646 56.4554 132.626 60C136.646 63.5446 139.489 68.4352 140.425 74.0544L141.412 79.9728C142.376 85.759 147.382 90 153.248 90H156.756C159.42 79.6486 168.817 72 180 72C193.255 72 204 82.7452 204 96C204 109.255 193.255 120 180 120C168.817 120 159.42 112.351 156.756 102H153.248C141.516 102 131.504 93.5181 129.575 81.9456L128.588 76.0272C127.624 70.241 122.618 66 116.752 66H107.244C104.58 76.3514 95.183 84 84 84C72.817 84 63.4204 76.3514 60.7561 66H47.2439C44.5796 76.3514 35.183 84 24 84C10.7452 84 0 73.2548 0 60C0 46.7452 10.7452 36 24 36C35.183 36 44.5796 43.6486 47.2439 54H60.7561C63.4204 43.6486 72.817 36 84 36C95.183 36 104.58 43.6486 107.244 54H116.752C122.618 54 127.624 49.759 128.588 43.9728L129.575 38.0544C131.504 26.4819 141.516 18 153.248 18L180.756 18C183.42 7.64864 192.817 0 204 0C217.255 0 228 10.7452 228 24C228 37.2548 217.255 48 204 48Z"
        fill="#ea4b71"
      />
    </svg>
  );
}

export function NextJsIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="18" fill="#000000" />
      <path
        d="M10.5 25.5V11.5L26 25.5V11.5"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 11.5L22 11.5"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PythonIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="16 16 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="py-a" x1="19.075" x2="34.898" y1="18.782" y2="34.658" gradientUnits="userSpaceOnUse">
          <stop stopColor="#387EB8" />
          <stop offset="1" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="py-b" x1="28.809" x2="45.803" y1="28.882" y2="45.163" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE052" />
          <stop offset="1" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      <path fill="url(#py-a)" d="M31.885 16c-8.124 0-7.617 3.523-7.617 3.523l.01 3.65h7.752v1.095H21.197S16 23.678 16 31.876c0 8.196 4.537 7.906 4.537 7.906h2.708v-3.804s-.146-4.537 4.465-4.537h7.688s4.32.07 4.32-4.175v-7.019S40.374 16 31.885 16zm-4.275 2.454a1.394 1.394 0 1 1 0 2.79 1.393 1.393 0 0 1-1.395-1.395c0-.771.624-1.395 1.395-1.395z" />
      <path fill="url(#py-b)" d="M32.115 47.833c8.124 0 7.617-3.523 7.617-3.523l-.01-3.65H31.97v-1.095h10.832S48 40.155 48 31.958c0-8.197-4.537-7.906-4.537-7.906h-2.708v3.803s.146 4.537-4.465 4.537h-7.688s-4.32-.07-4.32 4.175v7.019s-.656 4.247 7.833 4.247zm4.275-2.454a1.393 1.393 0 0 1-1.395-1.395 1.394 1.394 0 1 1 1.395 1.395z" />
    </svg>
  );
}

export function NodeJsIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M18 2L32 10.5V27L18 34L4 27V10.5L18 2Z"
        fill="#539E43"
      />
      <path
        d="M18 2L32 10.5V27L18 34"
        fill="#67B346"
      />
      <text x="18" y="22" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">JS</text>
    </svg>
  );
}

export function SanityIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="4" fill="#F36458" />
      <path
        d="M11 24.5C11 27.538 13.41 30 16.8 30C20.19 30 22.6 27.636 22.6 24.5C22.6 21.266 20.484 19.926 17.192 18.88L15.956 18.486C13.84 17.834 12.9 17.084 12.9 15.5C12.9 13.916 14.136 12.9 16 12.9C17.864 12.9 19.1 13.916 19.3 15.5H22.4C22.2 12.362 19.89 10 16 10C12.41 10 10 12.264 10 15.4C10 18.34 11.92 19.728 14.904 20.676L16.14 21.07C18.552 21.82 19.5 22.668 19.5 24.4C19.5 26.132 18.264 27.1 16.3 27.1C14.136 27.1 12.8 25.886 12.7 24.5H11Z"
        fill="white"
      />
    </svg>
  );
}

export function FramerIcon({ size = 36 }: { size?: number }) {
  const scale = size / 36;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" fill="#0A0A0A" />
      <path d="M9 8h18v10H18L9 8Z" fill="white" />
      <path d="M9 18h9l9 10H18v10L9 28V18Z" fill="white" />
    </svg>
  );
}
