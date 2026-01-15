import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc,
  query,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { db, auth } from './firebaseConfig';
import { uploadImageToGithub, deleteImageFromGithub } from './githubStorage';

// Authentication
export const loginAdmin = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const logoutAdmin = async () => {
  return await signOut(auth);
};

// Source Code CRUD
export const addSourceCode = async (data) => {
  return await addDoc(collection(db, 'sourceCodes'), {
    ...data,
    createdAt: serverTimestamp()
  });
};

export const updateSourceCode = async (id, data) => {
  const docRef = doc(db, 'sourceCodes', id);
  return await updateDoc(docRef, data);
};

export const deleteSourceCode = async (id) => {
  const docRef = doc(db, 'sourceCodes', id);
  return await deleteDoc(docRef);
};

export const getAllSourceCodes = async () => {
  const q = query(collection(db, 'sourceCodes'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getSourceCodeById = async (id) => {
  const docRef = doc(db, 'sourceCodes', id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

// Storage - Upload images to GitHub
export const uploadImage = async (file) => {
  return await uploadImageToGithub(file);
};

export const deleteImage = async (imageUrl) => {
  return await deleteImageFromGithub(imageUrl);
};
