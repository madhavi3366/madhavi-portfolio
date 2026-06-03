function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md text-white">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">

        <h1 className="font-bold text-xl text-cyan-400">
          Oduri Madhavi
        </h1>

        <div className="space-x-6">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;