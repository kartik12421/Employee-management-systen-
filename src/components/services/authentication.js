import { app } from "../../../config/firebase-config";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";

const auth = getAuth(app);

const getAuthErrorMessage = (err) => {
    switch (err?.code) {
        case "auth/operation-not-allowed":
            return "Email/password sign-in is not enabled in your Firebase project.";
        case "auth/invalid-credential":
            return "Invalid email or password.";
        case "auth/user-not-found":
            return "No user found with this email.";
        case "auth/wrong-password":
            return "Incorrect password.";
        case "auth/email-already-in-use":
            return "This email is already registered.";
        case "auth/weak-password":
            return "Password should be at least 6 characters.";
        default:
            return err?.message || "Authentication failed.";
    }
};

// register a user:
export const registerUser = async (email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        const user = userCredential.user;
        alert("User Created successfully...");
        return user;
    } catch (err) {
        console.log(err.code, err.message);
        throw new Error(getAuthErrorMessage(err));
    }
};

export const loginUser = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
        const user = userCredential.user;
        return user;
    } catch (err) {
        console.log(err.code, err.message);
        throw new Error(getAuthErrorMessage(err));
    }
};

// Sign out a user:
export const logoutUser = async () => {
    try {
        await signOut(auth);
        console.log("Signed out successfully...");
    } catch (err) {
        console.log(err);
        throw err;
    }
};
