import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function SnowEffect() {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden opacity-55">
      <DotLottieReact
        src="/animations/snow.lottie"
        autoplay
        loop
        className="w-full h-full"
        renderConfig={{
          autoResize: true,
          devicePixelRatio: 1,
        }}
      />
    </div>
  );
}
