import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-cyan-950 text-white">
      <div className="mycontainer flex justify-between p-3">
        <div className="logo text-2xl font-bold">
          <span className="text-green-600">&lt;</span>
          <span className="text-white">Elite</span> 
          <span className="text-green-600">PM/&gt;</span>
        </div>
        <button className="bg-black hover:cursor-pointer flex justify-center items-center rounded-2xl gap-1 pr-2 hover:bg-gray-900 ring-white ring-1">
          <img className="invert w-8" src="/icons/github-brands-solid-full.png" alt="github-logo" />
          <span>GitHub</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
