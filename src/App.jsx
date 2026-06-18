import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

const App = () => {
  let [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "expo.inOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "expo.inOut",
    });

    gsap.to(".sky", {
      scale: 2,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "expo.inOut",
    });

    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "expo.inOut",
    });

    gsap.to(".character", {
      scale: 0.7,
      x: "-50%",
      bottom: "-85%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "expo.inOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "expo.inOut",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: xMove * 0.4,
        duration: 0.5,
        ease: "power2.out",
      });
      (gsap.to(".sky", {
        x: `${xMove * 0.08}%`,
      }),
        gsap.to(".bg", {
          x: `${xMove * 0.17}%`,
        }));
    });
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-100 w-full h-screen overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main rotate-[-10deg] scale-[1.7] w-full">
          <div className="landing w-full overflow-hidden relative h-screen bg-black">
            <div className="navbar absolute top-0 left-0 w-full py-10 px-10 z-10">
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-1.5">
                  <div className="line w-12.5 h-2 bg-white"></div>
                  <div className="line w-4 h-2 bg-white"></div>
                  <div className="line w-2.5 h-2 bg-white"></div>
                </div>
                <h3 className="text-2xl -mt-1.8 leading-none text-white">
                  Rockstar
                </h3>
              </div>
            </div>
            <div className="imagesdiv relative overflow-hidden w-full h-screen">
              <img
                className="absolute sky scale-[4] rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="absolute bg scale-[2.1] -rotate-3deg top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />

              <div className="text-wrapper absolute top-0 left-1/2 -translate-x-1/2">
                <div className="text text-white flex flex-col gap-3 ml-20 scale-[1.4] rotate-[-10deg]">
                  <h1 className="text-[8rem] leading-none -ml-40">grand</h1>
                  <h1 className="text-[8rem] leading-none ml-20">theft</h1>
                  <h1 className="text-[8rem] leading-none -ml-40">auto</h1>
                </div>
              </div>
              <img
                className="absolute character bottom-[-285%] scale-[1.9] rotate-[-20deg] -translate-x-1/2 left-1/2 "
                src="./girlbg.png"
                alt=""
              />
            </div>
            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-15 px-10 bg-linear-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-4xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute top-1/2 left-1/2 h-11 -translate-x-1/2 -translate-y-1/2"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>
          <div className="w-full overflow-hidden h-screen flex px-10 items-center justify-center bg-black">
            <div className="cntnr flex text-white w-full h-[80%]">
              <div className="Limg relative h-full w-1/2">
                <img
                  className="absolute top-1/2 scale-[1.1] left-1/2 -translate-x-1/2 -translate-y-1/2"
                  src="./imag.png"
                  alt=""
                />
              </div>
              <div className="Rimg w-[30%]">
                <h1 className="text-5xl">Still Running</h1>
                <h1 className="text-5xl">Not Hunting</h1>
                <p className="mt-10 text-md font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quisquam quis voluptates hic quod cum iure, libero
                  repellendus, facilis rem accusamus tenetur. Veritatis,
                  consectetur?
                </p>
                <p className="mt-3 text-md font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Dignissimos est repellat delectus accusantium saepe id sit
                  quibusdam qui, Quo, cupiditate! In.
                </p>
                <p className="mt-5 text-md font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Dignissimos est repellat delectus accusantium saepe id sit
                  quibusdam qui, beatae, alias consequatur natus numquam odit
                  minus architecto blanditiis quos voluptate perferendis soluta
                  omnis! Quo, cupiditate! In.
                </p>
                <button className="bg-yellow-500 px-10 py-10 text-4xl text-black mt-10">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
