import Image from "next/image";
import EndpointTester from "./components/next_auth/endpoints_tester";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="auth-page-container flex flex-col justify-center items-center">
        <h1>next auth ..</h1>
        <EndpointTester />
      </div>
    </div>
  );
}
