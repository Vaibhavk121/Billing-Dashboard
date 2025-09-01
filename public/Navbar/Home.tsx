const Home = () => {
  return (
    <div>
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_d_56_2699)">
          <rect width="52" height="52" rx="8" fill="#FFB056" />
        </g>
        <path
          d="M17 23L26 16L35 23V34C35 34.5304 34.7893 35.0391 34.4142 35.4142C34.0391 35.7893 33.5304 36 33 36H19C18.4696 36 17.9609 35.7893 17.5858 35.4142C17.2107 35.0391 17 34.5304 17 34V23Z"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M23 36V26H29V36"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <defs>
          <filter
            id="filter0_d_56_2699"
            x="-32"
            y="-24"
            width="116"
            height="116"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="8" />
            <feGaussianBlur stdDeviation="16" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.2 0 0 0 0 0.14902 0 0 0 0 0.682353 0 0 0 0.12 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_56_2699"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_56_2699"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default Home;
