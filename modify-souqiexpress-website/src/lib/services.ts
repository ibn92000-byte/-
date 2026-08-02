import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  DocumentData,
  QueryConstraint,
} from "firebase/firestore";
import { db } from "./firebase";

// Generic Firestore operations
export const firestoreService = {
  // Get all documents from a collection
  async getAll(collectionName: string, constraints?: QueryConstraint[]) {
    const q = constraints
      ? query(collection(db, collectionName), ...constraints)
      : collection(db, collectionName);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  },

  // Get a single document
  async getById(collectionName: string, id: string) {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  },

  // Add a new document
  async add(collectionName: string, data: DocumentData) {
    const docRef = await addDoc(collection(db, collectionName), data);
    return docRef.id;
  },

  // Update a document
  async update(collectionName: string, id: string, data: Partial<DocumentData>) {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data);
    return true;
  },

  // Delete a document
  async remove(collectionName: string, id: string) {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
    return true;
  },

  // Query with conditions
  async query(
    collectionName: string,
    field: string,
    operator: string,
    value: string | number | boolean
  ) {
    const q = query(
      collection(db, collectionName),
      where(field, operator as any, value)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  },
};

// Products service
export const productsService = {
  async getAll() {
    return firestoreService.getAll("products");
  },

  async getById(id: string) {
    return firestoreService.getById("products", id);
  },

  async getByCategory(category: string) {
    return firestoreService.query("products", "category", "==", category);
  },

  async getFeatured() {
    return firestoreService.query("products", "isFeatured", "==", true);
  },

  async add(product: DocumentData) {
    return firestoreService.add("products", product);
  },

  async update(id: string, data: Partial<DocumentData>) {
    return firestoreService.update("products", id, data);
  },

  async remove(id: string) {
    return firestoreService.remove("products", id);
  },
};

// Users service
export const usersService = {
  async getById(id: string) {
    return firestoreService.getById("users", id);
  },

  async getByEmail(email: string) {
    return firestoreService.query("users", "email", "==", email);
  },

  async add(user: DocumentData) {
    return firestoreService.add("users", user);
  },

  async update(id: string, data: Partial<DocumentData>) {
    return firestoreService.update("users", id, data);
  },
};

// Orders service
export const ordersService = {
  async getAll() {
    return firestoreService.getAll("orders", [orderBy("createdAt", "desc")]);
  },

  async getById(id: string) {
    return firestoreService.getById("orders", id);
  },

  async getByUser(userId: string) {
    return firestoreService.query("orders", "userId", "==", userId);
  },

  async add(order: DocumentData) {
    return firestoreService.add("orders", order);
  },

  async updateStatus(id: string, status: string) {
    return firestoreService.update("orders", id, { status });
  },
};

// Cart service
export const cartService = {
  async getByUser(userId: string) {
    return firestoreService.query("cart", "userId", "==", userId);
  },

  async add(item: DocumentData) {
    return firestoreService.add("cart", item);
  },

  async update(id: string, data: Partial<DocumentData>) {
    return firestoreService.update("cart", id, data);
  },

  async remove(id: string) {
    return firestoreService.remove("cart", id);
  },

  async clearByUser(userId: string) {
    const items = await firestoreService.query("cart", "userId", "==", userId);
    for (const item of items) {
      await firestoreService.remove("cart", item.id);
    }
  },
};

// Stores service
export const storesService = {
  async getAll() {
    return firestoreService.getAll("stores");
  },

  async getById(id: string) {
    return firestoreService.getById("stores", id);
  },

  async getByOwner(ownerId: string) {
    return firestoreService.query("stores", "ownerId", "==", ownerId);
  },

  async add(store: DocumentData) {
    return firestoreService.add("stores", store);
  },

  async update(id: string, data: Partial<DocumentData>) {
    return firestoreService.update("stores", id, data);
  },
};

// Categories service
export const categoriesService = {
  async getAll() {
    return firestoreService.getAll("categories");
  },

  async getById(id: string) {
    return firestoreService.getById("categories", id);
  },

  async add(category: DocumentData) {
    return firestoreService.add("categories", category);
  },
};
