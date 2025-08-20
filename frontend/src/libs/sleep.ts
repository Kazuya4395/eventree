export const sleepByPromise = (sec = 3): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, sec * 1000));
