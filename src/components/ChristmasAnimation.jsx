import { createPortal } from "react-dom";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function ChristmasAnimation() {
  return createPortal(
    <div
      className="fixed bottom-0 left-0 z-[60] w-[600px] h-[600px] pointer-events-none"
      aria-hidden="true"
    >
      <DotLottieReact
        src="/animations/santas_helper.lottie"
        autoplay
        loop
        className="w-full h-full"
      />
    </div>,
    document.body,
  );
}
