const WEB_CLIENT_ID =
  "196025574116-6kf2a8d4g5cu0ti19ja1pb7cf53b764s.apps.googleusercontent.com";
const IOS_CLIENT_ID =
  "196025574116-bh0gp8mviho2h5ftk4dkts00fgjmis1n.apps.googleusercontent.com";
const ANDROID_CLIENT_ID =
  "196025574116-sf8jb7dj12r7g99n7v317s0hguane51r.apps.googleusercontent.com";

export { WEB_CLIENT_ID, IOS_CLIENT_ID, ANDROID_CLIENT_ID };
export const isSuccessResponse = (response: any): response is { data: any } => {
  return response && response.data;
};

export const isErrorWithCode = (error: any): error is { code: string } => {
  return error && typeof error.code === "string";
};
