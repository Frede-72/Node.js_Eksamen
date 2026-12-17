import bcrypt from 'bcrypt';

const saltRounds = 14;

export async function signUp (plaintextPassword) {
    return await bcrypt.hash(plaintextPassword, saltRounds);
}

export async function logIn (plaintextPassword, hashedPassword) {
    return await bcrypt.compare(plaintextPassword, hashedPassword);
}