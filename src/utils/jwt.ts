import jwt from 'jsonwebtoken';

const SECRET = process.env.SECRET;

if (!SECRET) {
  throw new Error(
    'SECRET is not defined in environment variables',
  );
}

export const generateToken = (payload: object) => {
  return jwt.sign(payload, SECRET, { expiresIn: '1d' });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};
