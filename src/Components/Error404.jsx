export default function Error404() {
  return (
    <div className="flex items-center justify-center h-screen bg-[#343434] text-white p-3 font-sans">
      
      <main className="flex items-center justify-center">

        {/* Left section */}
        <div className="flex items-center relative overflow-hidden z-10">
          <div className="text-right">
            <span className="block px-3 translate-left-1">404 error</span>
            <span className="block px-3 translate-left-2">page not found</span>
          </div>

          <svg viewBox="0 0 200 600" className="w-12.5 relative z-10">
            <polygon
              fill="#343434"
              points="118.302698 8 59.5369448 66.7657528 186.487016 193.715824 14 366.202839 153.491505 505.694344 68.1413353 591.044514 200 591.044514 200 8"
            />
          </svg>
        </div>

        {/* Crack */}
        <svg viewBox="0 0 200 600" className="w-12.5 -ml-12.5">
  <polyline
    points="118.302698 8 59.5369448 66.7657528 186.487016 193.715824 14 366.202839 153.491505 505.694344 68.1413353 591.044514"
    fill="none"
    stroke="#F04F54"
    strokeWidth="20"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>

        {/* Right section */}
        <div className="flex items-center relative overflow-hidden -ml-12.5">
          <svg viewBox="0 0 200 600" className="w-12.5">
            <polygon
              fill="#343434"
              points="118.302698 8 59.5369448 66.7657528 186.487016 193.715824 14 366.202839 153.491505 505.694344 68.1413353 591.044514 0 591.044514 0 8"
            />
          </svg>

          <div>
            <span className="block px-3 translate-right-1">
              sorry about that!
            </span>

            <span className="block px-3 translate-right-2">
              <a
                href="/"
                className="font-medium hover:text-red-500 active:text-green-400"
              >
                return home?
              </a>
            </span>
          </div>
        </div>
      </main>

      {/* Animations */}
      <style>
        {`
        .crack polyline{
          fill:none;
          stroke:#F04F54;
          stroke-width:10px;
          stroke-linecap:round;
          stroke-linejoin:round;
          stroke-dasharray:1649;
          stroke-dashoffset:1649;
          animation:drawStroke 1.5s ease-out .5s forwards;
        }

        @keyframes drawStroke{
          from{stroke-dashoffset:1649;}
          to{stroke-dashoffset:0;}
        }

        .translate-left-1{
          opacity:0;
          transform:translateX(100%);
          animation:slideLeft 1s linear 1.2s forwards;
        }

        .translate-left-2{
          opacity:0;
          transform:translateX(100%);
          animation:slideLeft 1s linear 1.4s forwards;
        }

        .translate-right-1{
          opacity:0;
          transform:translateX(-100%);
          animation:slideRight 1s linear 1.6s forwards;
        }

        .translate-right-2{
          opacity:0;
          transform:translateX(-100%);
          animation:slideRight 1s linear 1.8s forwards;
        }

        @keyframes slideLeft{
          to{
            transform:translateX(0);
            opacity:1;
          }
        }

        @keyframes slideRight{
          to{
            transform:translateX(0);
            opacity:1;
          }
        }
        `}
      </style>

    </div>
  );
}