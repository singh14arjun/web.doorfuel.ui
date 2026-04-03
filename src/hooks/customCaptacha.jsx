import React from "react";

const useCaptcha = () => {
  let code = "";

  for (let i = 0; i <= 5; i++) {
    code += Math.floor(Math.random() * 10);
  }

  console.log(code);
  return code;
};

export default useCaptcha;
