import React from "react";

function Pills({ label = ""}) {
  return (
    <span
      className={`text-[10px] text-center rounded-full py-1 px-3 text-white
      ${label === "Active" ? "bg-green-400" : "bg-gray-600"}
        `}
    >
      {label}
    </span>
  );
}

export default Pills;
