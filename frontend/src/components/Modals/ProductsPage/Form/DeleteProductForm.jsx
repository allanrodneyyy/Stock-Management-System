import { useFormStatus } from "react-dom";
import Buttons from "../../../Buttons/Buttons";
import { FaTrash } from "react-icons/fa";



function DeleteProductForm({ handleCloseModal }) {

  const SubmitButton = () => {
    const { pending } = useFormStatus();

    return (
      <button
        className="flex items-center px-3 py-2 text-sm gap-4 rounded-lg hover:cursor-pointer text-white bg-red-500 font-semibold" type="submit" >
        <FaTrash />
        <p>{pending ? "Submitting" : "Delete product"}</p>
      </button>
    )

  }

  return (
    <>
      <header className="mb-5">
        <section className="flex justify-between">
          <p className="font-bold">Delete a product</p>
          <button className="hover:cursor-pointer" onClick={handleCloseModal} >X</button>
        </section>
        {/* <section>
            <p className="text-gray-500">Create a new client profile</p>
          </section> */}
      </header>
      <section className="gap-y-2 gap-x-4 mb-5">
        <p>This action is permanent and can't be reversed, are you sure you want to continue?</p>
      </section>

      <footer className="flex justify-end gap-2">
        <Buttons title={"Cancel"} action={'cancel'} event={handleCloseModal} />
        <SubmitButton />
      </footer>
    </>
  );

}


export default DeleteProductForm;