import BAD_GATEWAY from "./toast/ErrorMessages";

function CheckErrorStatus(status, toast) {
  if (status === 400) toast.error('Product name is already taken');
  else if (status === 502) toast.error(BAD_GATEWAY);


}

export default CheckErrorStatus;