const cornerStyles = {
  'top-left': 'absolute -top-32 -left-16 size-64 rounded-full bg-linear-to-br from-blue-100 to-blue-200/35',
  'top-right': 'absolute -top-28 -right-32 size-80 rounded-full border-40 border-blue-200/55 bg-blue-400/30 ring-24 ring-blue-200/30',
  'bottom-left': 'absolute -bottom-40 -left-24 size-64 rounded-full border-32 border-blue-200/55 bg-blue-300/40',
  'bottom-right': 'absolute -right-36 -bottom-44 size-80 rounded-full border-40 border-blue-200/60 bg-blue-300/30 ring-24 ring-blue-100/65',
}

export default function SectionCornerCircles({ corners = Object.keys(cornerStyles) }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {corners.map((corner) => <span key={corner} className={cornerStyles[corner]} />)}
      <span className="absolute top-14 left-[4%] h-16 w-24 bg-[radial-gradient(circle,#b4cdff_1.5px,transparent_2px)] bg-size-[20px_22px]" />
    </div>
  )
}
