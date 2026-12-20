// firebase-config.js
// Placeholder Firebase configuration. Replace with your project's actual config.
// This file is imported before app.js to initialize Firebase and expose the Firestore instance.

const firebaseConfig = {
  apiKey: "AIzaSyCuE9ZdxAiLS5quKSXWt9sMzBWlHglzcTk",
  authDomain: "seeds-65caf.firebaseapp.com",
  projectId: "seeds-65caf",
  storageBucket: "seeds-65caf.firebasestorage.app",
  messagingSenderId: "745153864142",
  appId: "1:745153864142:web:3218efd1801c042ec4cb9f"
};

// Initialize Firebase App (using compat libraries for easy migration)
firebase.initializeApp(firebaseConfig);

// Export Firestore database reference for use in app.js (mutable for offline/demo fallback)
let db = firebase.firestore(); // Global db used throughout app.js

// LocalStorage-backed Firestore-compatible fallback for offline / expired-rule demos
function createLocalDemoFirestore(storageKey = 'seeds_local_firestore_v1') {
  function loadStore() {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  function saveStore(store) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(store));
    } catch (e) {
      console.warn('[LocalDemoDB] localStorage write warning:', e.message);
    }
  }
  function clone(obj) {
    return obj === undefined ? undefined : JSON.parse(JSON.stringify(obj));
  }
  function makeSnap(docsArr) {
    return {
      empty: docsArr.length === 0,
      size: docsArr.length,
      docs: docsArr,
      forEach(cb) { docsArr.forEach(cb); }
    };
  }
  function makeQuery(colPath, filters = [], orders = []) {
    async function execGet() {
      const store = loadStore();
      const col = store[colPath] || {};
      let entries = Object.entries(col).map(([id, data]) => ({
        id,
        ref: makeDocRef(colPath, id),
        exists: true,
        data: () => clone(data)
      }));
      for (const f of filters) {
        entries = entries.filter(doc => {
          const val = doc.data()[f.field];
          if (f.op === '==') return val === f.value;
          if (f.op === 'array-contains') return Array.isArray(val) && val.includes(f.value);
          return true;
        });
      }
      for (const o of orders) {
        entries.sort((a, b) => {
          const av = a.data()[o.field] ?? '';
          const bv = b.data()[o.field] ?? '';
          if (av < bv) return o.dir === 'desc' ? 1 : -1;
          if (av > bv) return o.dir === 'desc' ? -1 : 1;
          return 0;
        });
      }
      return makeSnap(entries);
    }
    return {
      where(field, op, value) { return makeQuery(colPath, [...filters, { field, op, value }], orders); },
      orderBy(field, dir = 'asc') { return makeQuery(colPath, filters, [...orders, { field, dir }]); },
      get: execGet,
      onSnapshot(onNext) {
        execGet().then(snap => onNext(snap));
        return () => {};
      },
      doc(id) {
        const docId = id || ('local-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now());
        return makeDocRef(colPath, docId);
      },
      async add(data) {
        const docId = 'local-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now();
        const ref = makeDocRef(colPath, docId);
        await ref.set(data);
        return ref;
      }
    };
  }
  function makeDocRef(colPath, docId) {
    return {
      id: docId,
      _colPath: colPath,
      async get() {
        const store = loadStore();
        const col = store[colPath] || {};
        const exists = Object.prototype.hasOwnProperty.call(col, docId);
        return {
          id: docId,
          exists,
          data: () => (exists ? clone(col[docId]) : undefined)
        };
      },
      async set(data, opts) {
        const store = loadStore();
        if (!store[colPath]) store[colPath] = {};
        if (opts && opts.merge && store[colPath][docId]) {
          store[colPath][docId] = { ...store[colPath][docId], ...clone(data) };
        } else {
          store[colPath][docId] = clone(data);
        }
        saveStore(store);
      },
      async update(partial) {
        const store = loadStore();
        if (!store[colPath]) store[colPath] = {};
        store[colPath][docId] = { ...(store[colPath][docId] || {}), ...clone(partial) };
        saveStore(store);
      },
      async delete() {
        const store = loadStore();
        if (store[colPath]) {
          delete store[colPath][docId];
          saveStore(store);
        }
      },
      collection(subCol) {
        return makeQuery(`${colPath}/${docId}/${subCol}`);
      }
    };
  }
  return {
    _isLocalDemo: true,
    collection(colPath) { return makeQuery(colPath); },
    async runTransaction(updateFn) {
      const txObj = {
        async get(docRef) { return docRef.get(); },
        set(docRef, data, opts) { return docRef.set(data, opts); },
        update(docRef, data) { return docRef.update(data); },
        delete(docRef) { return docRef.delete(); }
      };
      return updateFn(txObj);
    },
    batch() {
      const ops = [];
      return {
        set(ref, data, opts) { ops.push({ type: 'set', ref, data, opts }); },
        update(ref, data) { ops.push({ type: 'update', ref, data }); },
        delete(ref) { ops.push({ type: 'delete', ref }); },
        async commit() {
          for (const op of ops) {
            if (op.type === 'set') await op.ref.set(op.data, op.opts);
            else if (op.type === 'update') await op.ref.update(op.data);
            else if (op.type === 'delete') await op.ref.delete();
          }
        }
      };
    }
  };
}
window.createLocalDemoFirestore = createLocalDemoFirestore;
