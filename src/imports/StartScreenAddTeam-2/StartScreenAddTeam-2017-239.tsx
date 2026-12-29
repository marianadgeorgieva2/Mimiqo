import svgPaths from "./svg-ibt984sfun";

function Frame18() {
  return (
    <div className="absolute bg-[#32b8a5] h-[547px] left-0 overflow-clip top-0 w-[393px]">
      <p className="absolute font-['Montserrat:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[calc(50%-80.5px)] text-[24px] text-white top-[80px] tracking-[0.72px] w-[161px]">НОВА ИГРА</p>
    </div>
  );
}

function Clock() {
  return (
    <div className="content-stretch flex font-['SF_Pro_Display:Medium',sans-serif] items-center leading-[normal] not-italic relative shrink-0 text-[#061d20] text-[14px] whitespace-nowrap" data-name="clock">
      <p className="relative shrink-0">9</p>
      <p className="relative shrink-0">:</p>
      <p className="relative shrink-0">41</p>
    </div>
  );
}

function Icons() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8.5px] items-center justify-end left-[298px] top-1/2" data-name="Icons">
      <div className="h-[10px] relative shrink-0 w-[18px]" data-name="Cellular Signal">
        <div className="absolute inset-[60%_83.33%_0_0]" data-name="Bar 1">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 4">
            <path d={svgPaths.p17f47800} fill="var(--fill-0, #061D20)" id="Bar 1" />
          </svg>
        </div>
        <div className="absolute inset-[40%_55.56%_0_27.78%]" data-name="Bar 2">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 6">
            <path d={svgPaths.p18ec7000} fill="var(--fill-0, #061D20)" id="Bar 2" />
          </svg>
        </div>
        <div className="absolute inset-[20%_27.78%_0_55.56%]" data-name="Bar 3">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 8">
            <path d={svgPaths.p2ffd5e80} fill="var(--fill-0, #061D20)" id="Bar 3" />
          </svg>
        </div>
        <div className="absolute inset-[0_0_0_83.33%]" data-name="Bar 4">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 10">
            <path d={svgPaths.p1cde4f80} fill="var(--fill-0, #061D20)" id="Bar 4" />
          </svg>
        </div>
      </div>
      <div className="h-[11.619px] overflow-clip relative shrink-0 w-[16px]" data-name="Wifi">
        <div className="absolute inset-[69.84%_34.38%_-0.01%_34.32%]" data-name="Bar 1">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.00764 3.5052">
            <path d={svgPaths.p3761f300} fill="var(--fill-0, #061D20)" id="Bar 1" />
          </svg>
        </div>
        <div className="absolute inset-[33.73%_18.68%_31.83%_18.75%]" data-name="Bar 2">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.0118 4.00134">
            <path d={svgPaths.p2a184900} fill="var(--fill-0, #061D20)" id="Bar 2" />
          </svg>
        </div>
        <div className="absolute inset-[0.01%_0.01%_56.96%_-0.02%]" data-name="Bar 3">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0014 4.99924">
            <path d={svgPaths.p296b2880} fill="var(--fill-0, #061D20)" id="Bar 3" />
          </svg>
        </div>
      </div>
      <div className="h-[12px] overflow-clip relative shrink-0 w-[24px]" data-name="Battery">
        <div className="absolute inset-[0_12.5%_0_0]" data-name="border">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.0015 12">
            <path d={svgPaths.p26365380} fill="var(--fill-0, #061D20)" id="border" opacity="0.4" />
          </svg>
        </div>
        <div className="absolute bg-[#061d20] inset-[16.67%_20.83%_16.67%_8.33%] rounded-[1px]" data-name="indicator" />
        <div className="absolute inset-[33.33%_0_33.33%_91.67%]" data-name="cap">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
            <path d={svgPaths.p248f4800} fill="var(--fill-0, #061D20)" id="cap" opacity="0.4" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StatusBarIOs() {
  return (
    <div className="absolute h-[60px] left-0 right-0 top-0" data-name="Status Bar/iOS">
      <div className="-translate-y-1/2 absolute content-stretch flex gap-[4px] items-center justify-center left-[35px] top-[calc(50%+0.5px)]" data-name="Time">
        <Clock />
      </div>
      <Icons />
    </div>
  );
}

function Frame() {
  return <div className="absolute h-[11px] left-[38px] top-[5px] w-[16px]" data-name="Frame" />;
}

function Frame7() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[34px] left-1/2 top-1/2 w-[207px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-103.5px)] text-[16px] text-black top-[16px] whitespace-nowrap">КИСЕЛА КРАСТАВИЧКА</p>
      <p className="absolute font-['Montserrat:Medium',sans-serif] font-medium leading-[16px] left-[calc(50%-22.5px)] text-[#b2b2b2] text-[12px] top-0 whitespace-nowrap">ОТБОР</p>
      <Frame />
    </div>
  );
}

function Frame1() {
  return <div className="absolute left-[288px] size-[20px] top-[31px]" data-name="Frame" />;
}

function Frame6() {
  return (
    <div className="absolute bg-white border border-[#f2f2f2] border-solid h-[66px] left-[20px] rounded-[16px] top-[150px] w-[353px]">
      <Frame7 />
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p2a6e0600} fill="var(--fill-0, #32B8A5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[24px] left-1/2 top-1/2 w-[197px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[34px] text-[#32b8a5] text-[16px] top-[2px] tracking-[0.48px] whitespace-nowrap">ДОБАВИ ОТБОР</p>
      <Frame2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[#f2f2f2] h-[52px] left-[20px] rounded-[40px] top-[322px] w-[353px]">
      <Frame9 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white flex-[1_0_0] h-[52px] min-w-px relative rounded-[40px]">
      <div aria-hidden="true" className="absolute border border-[#f2f2f2] border-solid inset-0 pointer-events-none rounded-[40px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-center flex flex-wrap items-center justify-center px-[43px] relative size-full">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[20px] text-black whitespace-nowrap">5</p>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-[#32b8a5] flex-[1_0_0] h-[52px] min-w-px relative rounded-[40px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-center flex flex-wrap items-center justify-center px-[43px] relative size-full">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[20px] text-white whitespace-nowrap">10</p>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-white flex-[1_0_0] h-[52px] min-w-px relative rounded-[40px]">
      <div aria-hidden="true" className="absolute border border-[#f2f2f2] border-solid inset-0 pointer-events-none rounded-[40px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-center flex flex-wrap items-center justify-center px-[43px] relative size-full">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[20px] text-black whitespace-nowrap">15</p>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[20px] top-[58px] w-[353px]">
      <Frame8 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[34px] left-1/2 top-1/2 w-[207px] whitespace-nowrap">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-75.5px)] text-[16px] text-black top-[16px]">ПИЛЕШКО БУТЧЕ</p>
      <p className="absolute font-['Montserrat:Medium',sans-serif] font-medium leading-[16px] left-[calc(50%-22.5px)] text-[#b2b2b2] text-[12px] top-0">ОТБОР</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute bg-white border border-[#f2f2f2] border-solid h-[66px] left-0 rounded-[16px] top-0 w-[353px]">
      <Frame13 />
    </div>
  );
}

function EditIcon({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[20px] size-[24px] top-[20px]"} data-name="Edit Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={svgPaths.p20646d00} fill="var(--fill-0, #32B8A5)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute bg-white border border-[#f2f2f2] border-solid left-[360px] rounded-[16px] size-[66px] top-0">
      <EditIcon />
    </div>
  );
}

function DeleteIcon({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[20px] overflow-clip size-[24px] top-[20px]"} data-name="Delete Icon">
      <div className="absolute inset-[8.33%_12.5%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
          <path d={svgPaths.p285c8200} fill="var(--fill-0, #32B8A5)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute bg-white border border-[#f2f2f2] border-solid left-[434px] rounded-[16px] size-[66px] top-0">
      <DeleteIcon />
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute h-[66px] left-[-127px] top-[236px] w-[500px]">
      <Frame12 />
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">НАЧАЛО</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bg-[#32b8a5] drop-shadow-[0px_8px_6px_rgba(50,184,165,0.2)] h-[52px] left-[20px] rounded-[40px] top-[630px] w-[353px]">
      <Frame5 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute bg-white h-[704px] left-0 rounded-[40px] top-[148px] w-[393px]">
      <Frame6 />
      <Frame3 />
      <Frame16 />
      <div className="absolute h-0 left-[20px] top-[130px] w-[353px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 353 1">
            <line id="Line 17" stroke="var(--stroke-0, #F2F2F2)" x2="353" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Montserrat:Medium',sans-serif] font-medium leading-[20px] left-[calc(50%+0.5px)] text-[#a6a6a6] text-[12px] text-center top-[18px] tracking-[0.36px] whitespace-nowrap">ПЕЧЕЛИ ОТБОРЪТ КОЙТО ПЪРВИ ДОСТИГНЕ:</p>
      <Frame17 />
      <Frame4 />
    </div>
  );
}

export default function StartScreenAddTeam() {
  return (
    <div className="backdrop-blur-[2px] bg-white overflow-clip relative rounded-[34px] size-full" data-name="Start Screen - Add Team">
      <Frame18 />
      <StatusBarIOs />
      <div className="absolute h-0 left-[123.5px] top-[848px] w-[138px]">
        <div className="absolute inset-[-4px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 138 4">
            <line id="Line 14" stroke="var(--stroke-0, #ACC2C5)" strokeLinecap="round" strokeWidth="4" x1="2" x2="136" y1="2" y2="2" />
          </svg>
        </div>
      </div>
      <Frame19 />
    </div>
  );
}