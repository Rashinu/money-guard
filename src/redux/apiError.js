export const getErrorMessage = (error, defaultMessage) => {
  return error?.response?.data?.message || defaultMessage;
};
