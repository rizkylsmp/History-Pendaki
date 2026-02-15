import jwt from "jsonwebtoken";

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];

    let decodedData;

    // All tokens are now custom JWT (both manual and Google login go through server)
    try {
      decodedData = jwt.verify(token, "test");
      req.userId = decodedData?.id;
      req.userName = decodedData?.name || "Unknown";
      req.userPicture = decodedData?.picture || null;
    } catch {
      // Fallback: legacy Google JWT (before server-side google login)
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
