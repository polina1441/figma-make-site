import { useState } from 'react';
import svgPaths from "../imports/svg-x31svedxjs";
import imgNoise from "../assets/noise.png";
// import imgNoise from "../assets/noise.png";

function Group1() {
  return (
    <div className="absolute contents left-[-257.38px] top-[-1278.77px]">
      <div className="absolute flex h-[2386.103px] items-center justify-center left-[230.62px] top-[-1278.77px] w-[3046.276px]">
        <div className="flex-none rotate-[180deg]">
          <div className="h-[2386.103px] relative w-[3046.276px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3046.28 2386.1">
              <path d={svgPaths.pc18f532} fill="var(--fill-0, #363636)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[767.62px] size-[1651.961px] top-[-889.77px]">
        <div className="flex-none rotate-[180deg]">
          <div className="relative size-[1651.961px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1651.96 1651.96">
              <circle cx="825.98" cy="825.98" fill="var(--fill-0, #757575)" id="Vector" r="825.98" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[1031.62px] size-[1271.262px] top-[-741.77px]">
        <div className="flex-none rotate-[180deg]">
          <div className="relative size-[1271.262px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1271.26 1271.26">
              <circle cx="635.631" cy="635.631" fill="var(--fill-0, #E5E5E5)" id="Vector" r="635.631" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[-257.38px] size-[714.999px] top-[-165.77px]">
        <div className="flex-none rotate-[180deg]">
          <div className="relative size-[714.999px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 714.999 714.999">
              <circle cx="357.5" cy="357.5" fill="var(--fill-0, #4B4B4B)" id="Vector" r="357.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[1043.3px] items-center justify-center left-[calc(50%+182.89px)] top-[calc(50%-9.42px)] translate-x-[-50%] translate-y-[-50%] w-[1854.756px]">
        <div className="flex-none rotate-[180deg]">
          <div className="backdrop-blur-[144.903px] backdrop-filter bg-[rgba(255,255,255,0.01)] h-[1043.3px] w-[1854.756px]" data-name="Blur" />
        </div>
      </div>
      <div className="absolute flex h-[1043.3px] items-center justify-center left-[calc(50%+182.89px)] top-[calc(50%-9.42px)] translate-x-[-50%] translate-y-[-50%] w-[1854.756px]">
        <div className="flex-none rotate-[180deg]">
          <div className="h-[1043.3px] relative w-[1854.756px]" data-name="Noise">
            <div aria-hidden="true" className="absolute bg-repeat bg-size-[1519.8196287155151px_774.9788475036621px] bg-top-left inset-0 opacity-[0.13] pointer-events-none" style={{ backgroundImage: `url('${imgNoise}')` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[37.921px] left-[42px] top-[51px] w-[188.999px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 189.001 37.9212">
        <g id="Group 2087325944">
          <g id="Group 2087325942">
            <path d={svgPaths.p13b4ff00} fill="var(--fill-0, white)" id="Vector" />
            <path d={svgPaths.p1ec8ae00} fill="var(--fill-0, white)" id="Vector_2" />
            <path d={svgPaths.pcea5880} fill="var(--fill-0, white)" id="Vector_3" />
          </g>
          <g id="Group 2087325943">
            <path d={svgPaths.p21dfe500} fill="var(--fill-0, white)" id="Vector_4" />
            <path d={svgPaths.p5902780} fill="var(--fill-0, white)" id="Vector_5" />
          </g>
          <path d={svgPaths.p3d05980} fill="var(--fill-0, white)" id="Ñ" stroke="var(--stroke-0, white)" strokeWidth="1.40119" />
        </g>
      </svg>
    </div>
  );
}

const options = [
  { id: 1, text: "Брифов без хаоса", angle: 0 },
  { id: 2, text: "Креатива с душой", angle: 45 },
  { id: 3, text: "Проектов в срок", angle: 90 },
  { id: 4, text: "Команды мечты", angle: 135 }
];

export default function App() {
  const [selected, setSelected] = useState(1);

  const selectedOption = options.find(opt => opt.id === selected);
  const rotationAngle = selectedOption?.angle || 0;

  return (
    <div className="bg-[#111] relative size-full" data-name="Desktop - 2">
      <Group1 />
      <div className="absolute left-[319px] size-[880px] top-[88.88px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 880 880">
          <circle cx="440" cy="440" fill="var(--fill-0, #131313)" id="Ellipse 1" r="440" />
        </svg>
      </div>
      <div className="absolute flex inset-[5.37%_14.41%_2.1%_19.79%] items-center justify-center">
        <div className="flex-none h-[667px] rotate-[315deg] w-[673px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-11.54%_-11.44%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 827 821">
                <g filter="url(#filter0_f_0_125)" id="Vector">
                  <path clipRule="evenodd" d={svgPaths.p134ece80} fill="url(#paint0_linear_0_125)" fillOpacity="0.8" fillRule="evenodd" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="821" id="filter0_f_0_125" width="827" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_0_125" stdDeviation="38.5" />
                  </filter>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_125" x1="421.985" x2="-354.532" y1="-311.119" y2="-184.86">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="#1D1D1D" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[525px] size-[469px] top-[292px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 469 469">
          <circle cx="234.5" cy="234.5" fill="url(#paint0_linear_0_123)" fillOpacity="0.2" id="Ellipse 3" r="234.5" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_123" x1="-31.8936" x2="676" y1="168.507" y2="531">
              <stop stopColor="#212121" />
              <stop offset="0.678726" stopColor="#838383" />
              <stop offset="1" stopColor="#212121" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Ellipse 4 - Animated gradient arc */}
      <div 
        className="absolute left-[499px] size-[520.913px] top-[266px] transition-transform duration-500 ease-in-out"
        style={{ 
          transformOrigin: '50% 50%',
          transform: `rotate(${rotationAngle}deg)`
        }}
      >
        <div className="absolute bottom-1/2 left-1/2 right-[14.64%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184.17 260.456">
            <path d={svgPaths.p2f94d9c0} fill="url(#paint0_linear_0_127)" id="Ellipse 4" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_127" x1="-58.8061" x2="444.545" y1="211.866" y2="480.008">
                <stop stopColor="#212121" />
                <stop offset="0.854649" stopColor="#838383" />
                <stop offset="1" stopColor="#212121" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      <div className="absolute left-[562px] size-[395px] top-[329px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 395 395">
          <circle cx="197.5" cy="197.5" fill="var(--fill-0, black)" id="Ellipse 2" r="197.5" />
        </svg>
      </div>
      <Group />
      <p className="absolute font-['Helvetica_Neue:Light',sans-serif] leading-[normal] left-[395.9px] not-italic text-[23.437px] text-nowrap text-white top-[509.99px]">2026</p>
      <p className="absolute font-['Helvetica_Neue:Light',sans-serif] leading-[normal] left-[377.9px] not-italic text-[23.437px] text-nowrap text-white top-[540.99px]">годом!</p>
      <p className="absolute font-['Helvetica_Neue:Light',sans-serif] leading-[normal] left-[351.9px] not-italic text-[23.437px] text-nowrap text-white top-[478.99px]">С Новым</p>
      
      {/* Center text that changes based on selection */}
      <p className="absolute font-['Helvetica_Neue:Regular',sans-serif] h-[77px] leading-[normal] left-[747.9px] not-italic text-[34px] text-center text-white top-[486.99px] translate-x-[-50%] w-[168px] transition-opacity duration-300">
        {selectedOption?.text}
      </p>
      
      {/* Clickable option 01 - top */}
      <button
        onClick={() => setSelected(1)}
        className={`absolute font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] left-[758.9px] not-italic text-[34px] text-center text-nowrap top-[355.99px] translate-x-[-50%] transition-all duration-300 cursor-pointer hover:scale-110 ${
          selected === 1 ? 'text-white' : 'text-white/50'
        }`}
      >
        01
      </button>
      
      {/* Clickable option 02 - top right */}
      <button
        onClick={() => setSelected(2)}
        className="absolute flex items-center justify-center left-[860.19px] size-[56.569px] top-[389.99px] translate-x-[-50%] cursor-pointer hover:scale-110 transition-all duration-300"
        style={{ "--transform-inner-width": "37.8125", "--transform-inner-height": "39" } as React.CSSProperties}
      >
        <div className="flex-none rotate-[45deg]">
          <p className={`font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative text-[34px] text-center text-nowrap transition-all duration-300 ${
            selected === 2 ? 'text-white' : 'text-white/50'
          }`}>
            02
          </p>
        </div>
      </button>
      
      {/* Clickable option 03 - right */}
      <button
        onClick={() => setSelected(3)}
        className="absolute flex h-[38px] items-center justify-center left-[909.9px] top-[509.99px] translate-x-[-50%] w-[42px] cursor-pointer hover:scale-110 transition-all duration-300"
        style={{ "--transform-inner-width": "37.8125", "--transform-inner-height": "39" } as React.CSSProperties}
      >
        <div className="flex-none rotate-[90deg]">
          <p className={`font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative text-[34px] text-center text-nowrap transition-all duration-300 ${
            selected === 3 ? 'text-white' : 'text-white/50'
          }`}>
            03
          </p>
        </div>
      </button>
      
      {/* Clickable option 04 - bottom right */}
      <button
        onClick={() => setSelected(4)}
        className="absolute flex items-center justify-center left-[859.9px] size-[56.569px] top-[612.71px] translate-x-[-50%] cursor-pointer hover:scale-110 transition-all duration-300"
        style={{ "--transform-inner-width": "37.8125", "--transform-inner-height": "39" } as React.CSSProperties}
      >
        <div className="flex-none rotate-[135deg]">
          <p className={`font-['Helvetica_Neue:Medium',sans-serif] leading-[normal] not-italic relative text-[34px] text-center text-nowrap transition-all duration-300 ${
            selected === 4 ? 'text-white' : 'text-white/50'
          }`}>
            04
          </p>
        </div>
      </button>
      
      {/* Indicator arrow - Vector 2 */}
      <div 
        className="absolute h-[9.5px] left-[748.5px] top-[343.5px] w-[20px] transition-transform duration-500 ease-in-out"
        style={{
          transformOrigin: '10px calc(100% + 143px)',
          transform: `rotate(${rotationAngle}deg)`
        }}
      >
        <div className="absolute inset-[-5.26%_0_-7.35%_-6.26%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.2523 10.6982">
            <g id="Vector 2">
              <path d={svgPaths.p1435ca00} fill="var(--fill-0, #FDFDFD)" />
              <path d={svgPaths.p35fe5200} stroke="var(--stroke-0, black)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}