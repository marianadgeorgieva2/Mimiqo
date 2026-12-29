import svgPaths from "./svg-5qtr0ek8pi";

function Frame1() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
      <p className="font-['Montserrat:ExtraBold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#043931] text-[16px] tracking-[0.8px] whitespace-nowrap">НАЧАЛО</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white drop-shadow-[0px_8px_6px_rgba(50,184,165,0.2)] h-[52px] left-[20px] rounded-[40px] top-[776px] w-[353px]">
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative">
      <div className="bg-white h-[8px] rounded-[10px] shrink-0 w-[40px]" />
      <div className="bg-[#148373] rounded-[10px] shrink-0 size-[8px]" />
    </div>
  );
}

function UuidDbd73C0CDc084E348D846E731D37Fb() {
  return (
    <div className="absolute h-[280px] left-[56px] top-[167px] w-[274px]" data-name="uuid-dbd73c0c-dc08-4e34-8d84-6e731d37fb42">
      <div className="absolute inset-[-5.56%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 274 295.716">
          <g id="uuid-dbd73c0c-dc08-4e34-8d84-6e731d37fb42">
            <path d={svgPaths.p90f2500} fill="var(--fill-0, #209988)" id="Vector" />
            <path d={svgPaths.p74f9100} fill="var(--fill-0, #FECF0A)" id="Vector_2" />
            <g id="Group">
              <path d={svgPaths.p18c5f280} fill="var(--fill-0, #043931)" id="Vector_3" />
              <path d={svgPaths.pfae3c00} fill="var(--fill-0, #043931)" id="Vector_4" />
              <path d={svgPaths.p59c1600} fill="var(--fill-0, #043931)" id="Vector_5" />
              <path d={svgPaths.p12ba5d00} fill="var(--fill-0, #043931)" id="Vector_6" />
              <path d={svgPaths.p3b629480} fill="var(--fill-0, white)" id="Vector_7" />
              <g id="Frame 394" />
            </g>
            <path d={svgPaths.pde423f0} fill="var(--fill-0, #209988)" id="Vector_8" />
            <path d={svgPaths.p7f07880} fill="var(--fill-0, #043931)" id="Vector_9" />
            <path d={svgPaths.p2cb5a980} fill="var(--fill-0, #209988)" id="Vector_10" />
            <path d={svgPaths.p18807580} fill="var(--fill-0, #043931)" id="Vector_11" />
            <path d={svgPaths.p9c70000} fill="var(--fill-0, #043931)" id="Vector_12" />
            <path d={svgPaths.p1115e180} fill="var(--fill-0, #209988)" id="Vector_13" />
            <path d={svgPaths.p1ec73200} fill="var(--fill-0, #209988)" id="Vector_14" />
            <g id="Group_2">
              <path d={svgPaths.p329fdf00} fill="var(--fill-0, white)" id="Vector_15" />
              <path d={svgPaths.p20f2ee80} fill="var(--fill-0, white)" id="Vector_16" />
              <path d={svgPaths.p1f666f00} fill="var(--fill-0, #209988)" id="Vector_17" />
              <path d={svgPaths.p20a7900} fill="var(--fill-0, #043931)" id="Vector_18" />
              <path d={svgPaths.p3de0b980} fill="var(--fill-0, #043931)" id="Vector_19" />
              <path d={svgPaths.p2ff5c080} fill="var(--fill-0, #209988)" id="Vector_20" />
            </g>
            <path d={svgPaths.p26f2300} fill="var(--fill-0, #209988)" id="Vector_21" />
            <path d={svgPaths.p33daf780} fill="var(--fill-0, #043931)" id="Vector_22" />
            <path d={svgPaths.p66affc0} fill="var(--fill-0, #043931)" id="Vector_23" />
            <path d={svgPaths.p273b5700} fill="var(--fill-0, #209988)" id="Vector_24" />
            <path d={svgPaths.p3abe480} fill="var(--fill-0, white)" id="Vector_25" />
            <path d={svgPaths.p32bfc580} fill="var(--fill-0, #043931)" id="Vector_26" />
            <path d={svgPaths.p30e23a80} fill="var(--fill-0, #043931)" id="Vector_27" />
            <g id="Frame 393" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function IntroScreen() {
  return (
    <div className="backdrop-blur-[2px] bg-[#32b8a5] overflow-clip relative rounded-[34px] size-full" data-name="Intro Screen 2">
      <p className="-translate-x-1/2 absolute font-['Montserrat:Medium',sans-serif] font-medium leading-[28px] left-1/2 text-[18px] text-center text-white top-[529px] tracking-[0.54px] w-[337px]">Ако отборът, който е на ход не успее да познае фразата преди да изтече времето, останалите отбори имат по един шанс да я отгатнат.</p>
      <Frame />
      <div className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[94px]">
        <div className="flex-none rotate-180">
          <Frame2 />
        </div>
      </div>
      <UuidDbd73C0CDc084E348D846E731D37Fb />
    </div>
  );
}