import React from "react";
import profileImg from "../assets/minhaFoto.png"; // caminho relativo correto

export default function Emage() {
  return (
    <div className="flex justify-center mt-16 py-8 px-4">
      <img
        src={profileImg}
        alt="Profile Image"
        className="w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-[28rem] rounded-full"
      />
    </div>
  );
}