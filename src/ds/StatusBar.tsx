// iPhone status bar, as drawn on every screen of the canvas.
export function StatusBar() {
  const bars = [[293, 27.5, 4.5], [298.2, 25.5, 6.5], [303.4, 23, 9], [308.6, 20, 12]]
  return (
    <div className="relative h-[54px] flex-none text-ink" dir="ltr" aria-hidden="true">
      <div className="absolute left-[38px] top-[15px] font-system text-[17px] leading-[22px] font-semibold">9:41</div>
      {bars.map(([x, y, h]) => (
        <div key={x} className="absolute w-[3.4px] rounded-[1px] bg-ink" style={{ left: x, top: y, height: h }} />
      ))}
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[317px] top-[16px]">
        <path d="M12 17.2l2.8 2.9L12 23l-2.8-2.9a4 4 0 0 1 5.6 0M6 14a8.6 8.6 0 0 1 12 0M1.8 9.5a14.6 14.6 0 0 1 20.4 0" />
      </svg>
      <div className="absolute left-[341px] top-[20px] h-[12px] w-[25px] rounded-[4px] bg-ink" />
      <div className="absolute left-[367px] top-[24px] h-[4px] w-[1.5px] rounded-[1px] bg-[#8E9394]" />
    </div>
  )
}
