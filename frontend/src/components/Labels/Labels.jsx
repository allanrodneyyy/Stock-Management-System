function Labels({ text, labelFor, isRequired }) {

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={`${labelFor}`} className="text-sm font-semibold">{text}</label>
      {isRequired && <p>*</p>}
    </div>

  )
}


export default Labels;