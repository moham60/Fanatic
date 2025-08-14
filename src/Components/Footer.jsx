
import SvgComponent from './../assets/svg/Logo';
export default function Footer() {
  return (
    
    <footer className="px-16 py-6 bg-[#0B093B] flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
      <div className="logo flex items-center gap-2">
        <SvgComponent />
        <h3 className="text-white">Fanatic</h3>
      </div>
      <div className="copyRight">
        <p className="text-white ">
          © 2025 - <span className="text-[#7620ff]">Fanatic</span> All Right
          Reserved
        </p>
      </div>
      <div className="backToTop hidden md:block">
        <a href="home" className="text-white hover:text-[#7620ff]">
          Back To top
        </a>
      </div>
    </footer>
  );
}
