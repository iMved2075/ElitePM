import React from "react";

const Footer = () => {
  return (
    <div className="bg-cyan-950 text-white flex justify-between items-center w-full">
      <div className="logo text-2xl font-bold px-2 py-1">
        <span className="text-green-600">&lt;</span>
        <span className="text-white">Elite</span>
        <span className="text-green-600">PM/&gt;</span>
      </div>
      <div className="flex justify-center items-center">
        Created with <img className="w-8 mx-2" src="/icons/heart-solid-full.png" alt="Love" /> by iMved2075
      </div>
      <div></div>
    </div>
  );
};

export default Footer;
