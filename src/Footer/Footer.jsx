import Reveal from "../Reveal";

function Footer() {
  return (
    <footer className="md:px-6 py-4  flex flex-col bg-bg border-t border-line  text-muted ">
      <Reveal>
        <div className="w-full text-center bg-neutral-primary-soft p-6">
          <h2 className="font-serif text-2xl text-accent font-bold">
            TaskFlow
          </h2>
          <h5 className="mb-3 text-2xl tracking-tight font-semibold text-heading">
            Work fast from anywhere
          </h5>
          <p className="mb-6 text-base text-body sm:text-lg">
            Stay up to date and move work forward with TaskFlow on iOS &amp;
            Android. <br />
            Download the app today.
          </p>
          <div className="items-center py-5 justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
            <a
              href="#"
              className="w-full bg-brand rounded-3xl hover:bg-accent transition-all duration-400 hover:text-gray-800 sm:w-auto bg-dark hover:bg-dark-strong focus:ring-4 focus:outline-none focus:ring-neutral-quaternary text-white rounded-base inline-flex items-center justify-center px-4 py-3"
            >
              <svg
                className="me-2 w-7 h-7"
                aria-hidden="true"
                focusable="false"
                data-prefix="fab"
                data-icon="apple"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
              >
                <path
                  fill="currentColor"
                  d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                />
              </svg>
              <div className="text-left rtl:text-right">
                <div className="text-xs">Download on the</div>
                <div className="text-sm font-bold">Mac App Store</div>
              </div>
            </a>
            <a
              href="#"
              className="w-full bg-brand rounded-3xl hover:bg-accent transition-all duration-400 hover:text-gray-800  sm:w-auto bg-dark hover:bg-dark-strong focus:ring-4 focus:outline-none focus:ring-neutral-quaternary text-white rounded-base inline-flex items-center justify-center px-4 py-3"
            >
              <svg
                className="me-2 w-7 h-7"
                aria-hidden="true"
                focusable="false"
                data-prefix="fab"
                data-icon="google-play"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path
                  fill="currentColor"
                  d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"
                />
              </svg>
              <div className="text-left rtl:text-right">
                <div className="text-xs">Get in on</div>
                <div className="text-sm font-bold">Google Play</div>
              </div>
            </a>
          </div>
        </div>

        <p className="text-center w-full">
          © 2026 TaskFlow. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}

export default Footer;
