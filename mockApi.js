
const mockApi = (() => {
    let books = [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
        { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
        { id: 3, title: "1984", author: "George Orwell" },
        { id: 4, title: "Pride and Prejudice", author: "Jane Austen" }
    ];
    let nextId = 5;

    const networkDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

    return {
        getBooks: async () => {
            await networkDelay();
            console.log('[MockAPI] getBooks called');
            return Promise.resolve({
                ok: true,
                status: 200,
                statusText: "OK",
                json: () => Promise.resolve([...books]) 
            });
        },

        addBook: async (newBookData, options) => {
            await networkDelay(700);
            console.log('[MockAPI] addBook called with:', newBookData, 'and options:', options);

            if (!newBookData || !newBookData.title || !newBookData.author) {
                console.error('[MockAPI] Error: Title and author are required for addBook.');
                
                return Promise.resolve({
                    ok: false,
                    status: 400,
                    statusText: "Bad Request - Title and Author required",
                    json: () => Promise.resolve({ message: "Title and author are required." })
                });
            }

            const bookToAdd = { id: nextId++, ...newBookData };
            books.push(bookToAdd);
            console.log('[MockAPI] Book added:', bookToAdd);
            return Promise.resolve({
                ok: true,
                status: 201,
                statusText: "Created",
                json: () => Promise.resolve(bookToAdd)
            });
        }
    };
})();
