import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export const saveAudit = async (data) => {
  try {
    const user = auth.currentUser;

    if (!user) {
      console.log("❌ No user logged in");
      return;
    }

    await addDoc(collection(db, "audits"), {
      userId: user.uid,
      url: data.url,
      overallScore: data.overallScore,

      accessibility: data.modules.accessibility.score,
      security: data.modules.security.score,
      privacy: data.modules.privacy.score,
      governance: data.modules.governance.score,
      performance: data.modules.performance.score,
      seo: data.modules.seo.score,
      iso27001: data.modules.iso27001.score,

      createdAt: serverTimestamp()
    });

    console.log("✅ Audit saved to Firebase");
  } catch (error) {
    console.error("🔥 Firebase Error:", error);
  }
};