import MSG from "./toast/ErrorMessages";

function CheckErrorStatus(status, toast) {
  if (status === 400) toast.error('Product name is already taken');
  else if (status === 502) toast.error(MSG.BAD_GATEWAY);
  else if (status === 404) toast.error(MSG.NOT_FOUND);


}

export default CheckErrorStatus;