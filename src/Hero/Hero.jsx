import { Skeleton } from "@heroui/react";
import Navbar from "../Navbar/Navbar";
import Stats from "./Stats";

function Hero() {
  return (
    <section className="min-h-screen flex flex-col px-10 bg-linear-to-br from-gray-950 via-gray-900 to-slate-950">
      {/* <Navbar /> */}
      <div className="pt-12 flex justify-between items-center">
        <div className="flex items-center justify-center mt-20 w-full">
          <div className="grid  grid-cols-1 gap-7 lg:grid-cols-2   justify-between items-center w-full">
            <div className=" flex flex-col items-start gap-2">
              <h1 className="text-6xl/16 md:text-8xl/23 font-medium text-blue-50 mb-2.5">
                Your tasks,
                <br />
                <span className="text-blue-200">simplified</span>
              </h1>
              <p className=" text-sm text-gray-400 ">
                Welcome to TaskFlow.
                <br />
                Manage your tasks, track your progress, and achieve your goals
                with TaskFlow.
              </p>

              <button className="my-10  bg-blue-400/75 font-semibold px-5 py-2 rounded-3xl text-white shadow-lg shadow-white-500/40 hover:shadow-blue-400/60 hover:bg-blue-300 transition-all duration-300">
                Get Started
              </button>
            </div>

            <div className="rounded-2xl mb-10 flex gap-3 justify-between border border-indigo-200/70 bg-white/5 p-5 shadow-[0_0_30px_rgba(160,170,255,0.5)] backdrop-blur-xl">
              <div className="flex h-24 items-end gap-2">
                <div className="h-full w-3.5 md:w-3 rounded bg-white/30" />
                <div className="h-1/2 w-3.5 md:w-3 md:flex hidden rounded bg-white/30" />
                <div className="h-3/4  w-3.5 md:w-3 rounded bg-indigo-300" />
                <div className="h-1/3 w-3.5 md:w-3 rounded bg-white/30" />
                <div className="h-3/4 w-3.5 md:w-3 rounded bg-indigo-300" />
                <div className="h-1.5/4 w-3.5 md:w-3 md:flex hidden rounded bg-indigo-300" />
              </div>
              <div className="w-full max-w-20 md:max-w-50 space-y-3 bg-transparent">
                <Skeleton className="h-4 w-full rounded  bg-indigo-300" />
                <Skeleton className="h-4 w-5/6 rounded bg-indigo-500" />
                <Skeleton className="h-4 w-4/6 rounded bg-indigo-300" />
                <Skeleton className="h-4 w-3/6 rounded bg-indigo-500" />
              </div>
              <div className="grid w-full max-w-xl grid-cols-1 md:grid-cols-3 gap-4 bg-transparent">
                <Skeleton className="h-5 w-20 md:h-24 rounded-lg md:rounded-xl bg-white/30" />
                <Skeleton className="h-5 w-20 md:h-24 rounded-lg md:rounded-xl bg-indigo-300" />
                <Skeleton className="h-5 w-20 md:h-24 rounded-lg md:rounded-xl bg-indigo-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
}

export default Hero;
