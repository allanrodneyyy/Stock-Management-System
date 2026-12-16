function Labels({ text, labelFor, isRequired }) {

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={`${labelFor}`} className="text-sm font-semibold">{text}</label>
      {isRequired && <p>*</p>}
    </div>

  )
}

function ErrorLabel({ text }) {

  return (
    <div className="flex items-center gap-2">
      <label className="text-xs text-red-500">{text}</label>
    </div>

  )
}


export default { Labels, ErrorLabel };