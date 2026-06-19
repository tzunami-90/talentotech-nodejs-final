import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';

import { db } from '../config/firebase.config.js';

const productsCollection = collection(db, 'products');

export const getAllProductsModel = async () => {
  const querySnapshot = await getDocs(productsCollection);
  const products = [];

  querySnapshot.forEach((document) => {
    products.push({ id: document.id, ...document.data() });
  });

  return products;
};

export const getProductByIdModel = async (id) => {
  const productRef = doc(productsCollection, id);
  const productDoc = await getDoc(productRef);

  if (!productDoc.exists()) {
    return null;
  }

  return { id: productDoc.id, ...productDoc.data() };
};

export const createProductModel = async (product) => {
  const productToSave = {
    ...product,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  const docRef = await addDoc(productsCollection, productToSave);
  return { id: docRef.id, ...product };
};

export const updateProductModel = async (id, product) => {
  const productRef = doc(productsCollection, id);
  await updateDoc(productRef, {
    ...product,
    updatedAt: serverTimestamp()
  });

  return getProductByIdModel(id);
};

export const deleteProductModel = async (id) => {
  const productRef = doc(productsCollection, id);
  await deleteDoc(productRef);
  return true;
};
