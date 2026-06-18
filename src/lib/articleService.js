import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { articles as staticArticles } from "../data/articles";
import { db } from "./firebase";

const COLLECTION_NAME = "articles";

export const articleService = {
  /**
   * Get all articles. Falls back to static data if Firebase is not configured.
   */
  async getAllArticles() {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      const articles = [];
      querySnapshot.forEach((doc) => {
        articles.push({ id: doc.id, ...doc.data() });
      });

      return articles;
    } catch (error) {
      console.error("Error fetching articles from Firebase:", error);
    }
  },
  /**
   * Get a single article by ID.
   */
  async getArticleById(id) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        // Fallback to static data if not found in Firestore
        return staticArticles.find((a) => a.id === id);
      }
    } catch (error) {
      console.error(`Error fetching article ${id} from Firebase:`, error);
      return staticArticles.find((a) => a.id === id);
    }
  },

  /**
   * Save an article to Firebase.
   */
  async saveArticle(article) {
    try {
      await setDoc(doc(db, COLLECTION_NAME, article.id), article);
      console.log(`Article ${article.id} saved successfully.`);
    } catch (error) {
      console.error(`Error saving article ${article.id}:`, error);
      throw error;
    }
  },

  /**
   * Delete an article from Firebase
   */
  async deleteArticle(id) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
      console.log(`Article ${id} deleted successfully.`);
    } catch (error) {
      console.error(`Error deleting article ${id}:`, error);
      throw error;
    }
  },

  /**
   * Seed Firestore with static data
   */
  async seedStaticData() {
    for (const article of staticArticles) {
      await this.saveArticle(article);
    }
  },
};
