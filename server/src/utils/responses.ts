export const success = (body: any) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      data: body,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
};

export const badRequest = (message: string) => {
  return {
    statusCode: 400,
    body: JSON.stringify({
      message,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
};

export const notFound = (message: string) => {
  return {
    statusCode: 404,
    body: JSON.stringify({
      message,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
}

export const internalServerError = (message: string) => {
  return {
    statusCode: 500,
    body: JSON.stringify({
      message,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
};
