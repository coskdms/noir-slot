import StatusBar from './components/StatusBar/StatusBar.jsx'
import SlotMachine from './components/SlotMachine/SlotMachine.jsx'
import BetControl from './components/BetControl/BetControl.jsx'
import EventModal from './components/EventModal/EventModal.jsx'
import PhoneCall from './components/PhoneCall/PhoneCall.jsx'

export default function App() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 배경 분위기 레이어 (AI 배경 이미지로 교체 예정) */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-bg via-[#0d0d18] to-black" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(160,32,240,0.12),transparent_60%)]" />
      {/* 비네팅 */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.9)]" />

      {/* 콘텐츠 */}
      <div className="relative z-10 mx-auto flex h-full max-w-md flex-col items-center justify-between gap-4 px-4 py-6">
        <StatusBar />
        <SlotMachine />
        <BetControl />
      </div>

      {/* 울리는 전화 + 이벤트 팝업 */}
      <PhoneCall />
      <EventModal />
    </div>
  )
}
