import svgPaths from "./svg-d7b9ormkcu";

function ButtonDisabled({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Button disabled">
      <div className="absolute left-[273.98px] size-[16px] top-[10px]" data-name="Icon">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <g id="Icon">
            <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
            <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </g>
        </svg>
      </div>
      <p className="absolute font-['Inter:Medium',_sans-serif] font-medium leading-[20px] left-[305.98px] not-italic text-[14px] text-nowrap text-white top-[8.5px] tracking-[-0.1504px] whitespace-pre">Add Goal</p>
    </div>
  );
}

function PrimitiveButton({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[13px] py-px relative size-full">
          <div className="h-[20px] relative shrink-0 w-[62.969px]" data-name="GoalInput">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] h-[20px] items-center overflow-clip relative rounded-[inherit] w-[62.969px]">
              <div className="h-[20px] relative shrink-0 w-[14px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[14px]">
                  <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[20px] left-0 not-italic text-[14px] text-neutral-950 text-nowrap top-[0.5px] tracking-[-0.1504px] whitespace-pre">💪</p>
                </div>
              </div>
              <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
                  <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[20px] left-0 not-italic text-[14px] text-neutral-950 text-nowrap top-[0.5px] tracking-[-0.1504px] whitespace-pre">Claire</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Icon" opacity="0.5">
                <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrimitiveButton1({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[13px] py-px relative size-full">
          <div className="h-[22px] relative shrink-0 w-[87.961px]" data-name="Primitive.span">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[22px] items-center overflow-clip relative rounded-[inherit] w-[87.961px]">
              <div className="basis-0 bg-gray-100 grow h-[22px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="Badge">
                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center px-[9px] py-[3px] relative w-full">
                    <p className="font-['Inter:Medium',_sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#1e2939] text-[12px] text-nowrap whitespace-pre">Doable Goal</p>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Icon" opacity="0.5">
                <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Input">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center overflow-clip px-[12px] py-[4px] relative size-full">
          <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">Enter your yearly goal...</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function ProgressSection({ className }: { className?: string }) {
  return (
    <div className={className} data-name="ProgressSection">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-px pt-[25px] px-[25px] relative size-full">
          <div className="content-stretch flex h-[28px] items-center justify-between relative shrink-0 w-full" data-name="Container">
            <div className="h-[28px] relative shrink-0 w-[193.844px]" data-name="Heading 2">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[28px] items-start relative w-[193.844px]">
                <p className="font-['Poppins:SemiBold',_sans-serif] leading-[28px] not-italic relative shrink-0 text-[20px] text-neutral-950 text-nowrap whitespace-pre">Your 2025 Progress</p>
              </div>
            </div>
            <div className="h-[16px] relative shrink-0 w-[130.367px]" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16px] relative w-[130.367px]">
                <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[16px] left-0 not-italic text-[#717182] text-[12px] top-px w-[131px]">0 of 0 goals completed</p>
              </div>
            </div>
          </div>
          <div className="bg-[rgba(3,2,19,0.2)] box-border content-stretch flex flex-col h-[8px] items-start overflow-clip pr-[590px] py-0 relative rounded-[1.67772e+07px] shrink-0 w-full" data-name="Primitive.div">
            <div className="bg-[#ff6900] h-[8px] shrink-0 w-full" data-name="Container" />
          </div>
          <div className="content-stretch flex h-[28px] items-center justify-between relative shrink-0 w-full" data-name="Container">
            <div className="h-[28px] relative shrink-0 w-[119.203px]" data-name="Text">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[119.203px]">
                <p className="absolute font-['Poppins:Regular',_sans-serif] leading-[28px] left-0 not-italic text-[18px] text-neutral-950 top-px w-[120px]">0% Complete</p>
              </div>
            </div>
            <div className="h-[16px] relative shrink-0 w-[179.938px]" data-name="SlotClone">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16px] relative w-[179.938px]">
                <div className="absolute h-[16px] left-0 top-0 w-[79.664px]" data-name="ProgressSection">
                  <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[16px] left-0 not-italic text-[#717182] text-[12px] top-px w-[80px]">343 days left</p>
                </div>
                <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[16px] left-[83.66px] not-italic text-[#717182] text-[12px] top-px w-[77px]">until 09/11/26</p>
                <div className="absolute left-[167.94px] size-[12px] top-[2px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                    <g id="Icon">
                      <path d="M4 1V3" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 1V3" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" />
                      <path d={svgPaths.p333d5300} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M1.5 5H10.5" id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-neutral-950 text-nowrap top-[-0.5px] tracking-[-0.3125px] whitespace-pre">Add New Goal</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[12px] h-[36px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveButton1 className="basis-0 bg-[#f3f3f5] grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0" />
      <PrimitiveButton className="basis-0 bg-[#f3f3f5] grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0" />
    </div>
  );
}

function GoalInput1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[132px] items-start relative shrink-0 w-full" data-name="GoalInput">
      <Input className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" />
      <Container4 />
      <ButtonDisabled className="bg-gradient-to-r from-[#f6339a] h-[36px] opacity-50 relative rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 to-[#ff8904] w-full" />
    </div>
  );
}

function App() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[172px] items-start relative shrink-0 w-full" data-name="App">
      <Heading3 />
      <GoalInput1 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[24px] left-0 top-0 w-[99.18px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-neutral-950 top-[-0.5px] tracking-[-0.3125px] w-[100px]">{`Claire's Goals`}</p>
    </div>
  );
}

function GoalList() {
  return (
    <div className="absolute h-[24px] left-0 top-[88px] w-[640px]" data-name="GoalList">
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[24px] left-[320.14px] not-italic text-[#717182] text-[16px] text-center text-nowrap top-[-0.5px] tracking-[-0.3125px] translate-x-[-50%] whitespace-pre">No goals yet. Add your first yearly goal above!</p>
    </div>
  );
}

function App1() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="App">
      <Heading4 />
      <GoalList />
    </div>
  );
}

export default function TabPanel() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative size-full" data-name="Tab Panel">
      <ProgressSection className="bg-white h-[142px] relative rounded-[10px] shrink-0 w-full" />
      <App />
      <App1 />
    </div>
  );
}