const storesConfig = Object.freeze({
    stores: [
        {
            name: 'todos',
            keyPath: 'created'
        },
    ],
    version: 1
});

class IndexedDBAdapter {
    constructor(dbName, storesConfig) {
        if (IndexedDBAdapter._instance) {
            console.warn("IndexedDBAdapter instance already exists.");
            return IndexedDBAdapter._instance;
        }

        IndexedDBAdapter._instance = this;
        
        this.dbName = dbName;
        this.config = storesConfig;
    }
    
    init() {
        return new Promise((resolve, reject) => {
            const connectDB = indexedDB.open(this.dbName, this.config.version);
        
            connectDB.onupgradeneeded = () => {
                const db = connectDB.result;
                this.config.stores.forEach((store) => {
                    if (!db.objectStoreNames.contains(store.name)) {
                        db.createObjectStore(store.name, { keyPath: store.keyPath });
                    }
                })
            }

            connectDB.onsuccess = () => {
                console.log('connected');
                this.db = connectDB.result;
                resolve(connectDB.result);
            }

            connectDB.onerror = (e) => {
                console.error(e.target.error)
                reject(e.target.error);
            }
        });
    }

    _promisifiedQuery(queryName, storeName, args, mode = 'readwrite') {
        const queryArgs = args || [];

        return new Promise((resolve, reject) => {
            const store = this._getStore(storeName, mode);
            const request = store[queryName](...queryArgs);

            request.addEventListener('success', (e) => resolve(e.target.result));
            request.addEventListener('error', (e) => {
                console.error("Error", e.target.error);
                reject(e.target.error);
            })
        });
    }

    _getStore(storeName, mode='readwrite') {
        const transaction = this.db.transaction(storeName, mode);
        const store = transaction.objectStore(storeName);

        return store;
    }

   get(storeName, key) {
        return this._promisifiedQuery('get', storeName, [key], 'readonly');
    }

    getAll(storeName) {
        return this._promisifiedQuery('getAll', storeName, [], 'readonly');
    }

    add(storeName, data, key = undefined){
        const args = key !== undefined ? [data, key] : [data];
        return this._promisifiedQuery('add', storeName, args);
    }

    // 'put' method of the indexed DB store creates a new item or updates existed
    set(storeName, data, key) {
        const args = key !== undefined ? [data, key] : [data];
        return this._promisifiedQuery('put', storeName, args);
    }

    delete(storeName, key) {
        return this._promisifiedQuery('delete', storeName, [key]);
    }

    clear(storeName) {
        return this._promisifiedQuery('clear', storeName);
    }

    count(storeName) {
        return this._promisifiedQuery('count', storeName, [], 'readonly');
    }

    update(storeName, data, key) {
        return new Promise((resolve, reject) => {
            const store = this._getStore(storeName, 'readwrite');
            const getRequest = store.get(key);

            getRequest.onsuccess = () => {
                const item = getRequest.result;
                if (!item) {
                    reject(new Error(`Item with key "${key}" not found in "${storeName}"`));
                    return;
                }

                for (const [prop, value] of Object.entries(data)) {
                    item[prop] = value;
                }

                const putRequest = store.put(item);
                putRequest.onsuccess = () => resolve(putRequest.result);
                putRequest.onerror = (e) => {
                    console.error("Error", e.target.error);
                    reject(e.target.error);
                };
            };

            getRequest.onerror = (e) => {
                console.error("Error", e.target.error);
                reject(e.target.error);
            };
        });
    }

    get db() {
        return this._db
    }

    set db(value) {
        this._db = value;
    }
}

const adapter = new IndexedDBAdapter('todo-app-db', storesConfig);
await adapter.init();

export { adapter };
