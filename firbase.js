import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



const firebaseConfig = {

  apiKey: "AIzaSyCN2qys2eKcCPSk9JAWpSotqnYqs4w1ArI",

  authDomain: "raktaseva-9ac8c.firebaseapp.com",

  projectId: "raktaseva-9ac8c",

  storageBucket: "raktaseva-9ac8c.firebasestorage.app",

  messagingSenderId: "208175506695",

  appId: "1:208175506695:web:a5eba19c602e2eab70d1a2"
};



const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };