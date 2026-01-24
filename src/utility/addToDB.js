const getStoredBook = () => {
    const storedBookSTR = localStorage.getItem("readList");
    if (storedBookSTR) {
        return JSON.parse(storedBookSTR);
    } else {
        return [];
    }
}

const addToStoredDB = (id) => {
    const storedBookData = getStoredBook();
    const bookId = parseInt(id);

    if (storedBookData.includes(bookId)) {
        return "exists";
    } else {
        storedBookData.push(bookId);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readList", data);
        return "success";
    }
}

const getStoredWishlist = () => {
    const storedWishSTR = localStorage.getItem("wishList");
    if (storedWishSTR) {
        return JSON.parse(storedWishSTR);
    } else {
        return [];
    }
}

const addToStoredWishlist = (id) => {
    const storedWishData = getStoredWishlist();
    const storedReadData = getStoredBook();
    const bookId = parseInt(id);

    if (storedReadData.includes(bookId)) {
        return "already-read";
    }
    if (storedWishData.includes(bookId)) {
        return "exists";
    } else {
        storedWishData.push(bookId);
        const data = JSON.stringify(storedWishData);
        localStorage.setItem("wishList", data);
        return "success";
    }
}

export { addToStoredDB, getStoredBook, addToStoredWishlist, getStoredWishlist };