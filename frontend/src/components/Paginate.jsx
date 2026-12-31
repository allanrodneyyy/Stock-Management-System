function Paginate({ numberOfItems, event, pageNumber }) {
  const ITEM_PER_PAGE = 10
  const numberOfPages = Math.ceil(numberOfItems.current / ITEM_PER_PAGE);

  if (numberOfPages <= 1) return null;

  const pages = Array.from({ length: numberOfPages }, (_, i) => i + 1)

  return (
    pages.map((p) =>
      <button key={p} value={p} type="button" className={`px-2 py-1 hover:cursor-pointer 
          ${Number(pageNumber) === Number(p) ? 'bg-black text-white' : 'bg-white'}`}
        onClick={(e) => event(p)}>
        <p className="">
          {p}
          {Number(pageNumber) === Number(p) && <p className="border-b border-b-gray-300"></p>}
        </p>

      </button>

    )
  )
}

export default Paginate;