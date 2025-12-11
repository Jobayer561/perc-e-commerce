import jwt from "jsonwebtoken";
import crypto from "crypto";
const payload = {
  id: "123",
  firstName: "John",
  lastName: "Doe",
  email: "jobayer3085@gmail.com",
};

const secretKey = crypto.randomBytes(32).toString("hex");
console.log(secretKey);

const token = jwt.sign(payload, secretKey, { expiresIn: "1hr" });
jwt.verify(token, secretKey, (err, decoded) => {
  if (err) {
    console.log(err);
  } else {
    console.log(decoded);
  }
});
console.log(token);
