import jwt from "jsonwebtoken";

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const isCustomAuth = token.length < 500;

    let decodedData;

    if (token && isCustomAuth) {
      decodedData = jwt.verify(token, "test");
      req.userId = decodedData?.id;
      req.userName = decodedData?.name || "Unknown";
      req.userPicture = decodedData?.picture || null;
    } else {
      decodedData = jwt.decode(token);
      req.userId = decodedData?.sub;
      req.userName = decodedData?.name || "Unknown";
      req.userPicture = decodedData?.picture || null;
    }

    next();
  } catch (error) {
    console.log("Middleware Error: ", error);
    res.status(401).json({ message: "Unauthenticated" });
  }
};

export default auth;
