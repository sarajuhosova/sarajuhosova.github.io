// helper --------------------------------------------
const data = {
    languages: ['en', 'sk', 'nl', 'de'],
    tables: {
        en: null,
        sk: null,
        nl: null,
        de: null,
    },
    books: {
        en: null,
        sk: null,
        nl: null,
        de: null,
    },
}

function getTable(lang) {
    if (!data.tables[lang]) {
        data.tables[lang] = document.querySelector('table.books#' + lang).tBodies[0]
    }
    return data.tables[lang]
}

function getBooks(lang) {
    if (!data.books[lang]) {
        data.books[lang] = [...getTable(lang).querySelectorAll('tr.book')]
    }
    return data.books[lang]
}

// cells ---------------------------------------------
const cells = {
    "universe": null,
    "series": null,
    "language": null,
    "authors": null,
    "title": null
}

function getColumnIndex(name) {
    if (!cells[name]) {
        cells[name] = document.getElementsByClassName(name)[0].cellIndex
    }
    return cells[name]
}

function getValueFromColumn(column, row) {
    return row.cells[getColumnIndex(column)].textContent
}

// searching -----------------------------------------
function matches(searchTerm, book) {
    const term = searchTerm.toLowerCase()
    return getValueFromColumn('title', book).toLowerCase().includes(term)
        || getValueFromColumn('authors', book).toLowerCase().includes(term)
        || getValueFromColumn('universe', book).toLowerCase().includes(term)
        || getValueFromColumn('series', book).toLowerCase().includes(term)
}

function search() {
    const term = document.getElementById("search-bar").value

    for (const lang of data.languages) {
        for (const book of getBooks(lang)) { 
        if (!matches(term, book)) {
            book.style.display = 'none'
        } else {
            book.style.display = 'table-row'
        }
        }
    }
}

function showAll() {
    for (const lang of data.languages) {
        for (const book of getBooks(lang)) { 
            book.style.display = 'table-row'
        }
    }
    document.getElementById("search-bar").value = ''
}

// sorting -------------------------------------------

function compare(x, y) {
    if (x > y) return 1
    if (x < y) return -1
    return 0
}

function compareString(a, b) {
    const x = a.trim()
    const y = b.trim()
    if (!x) return (!y) ? 0: 1
    if (!y) return -1
    return compare(x, y)
}

function compareCell(column, a, b) {
    const index = getColumnIndex(column)
    return compareString(
        a.cells[index].textContent,
        b.cells[index].textContent
    )
}

function compareCellNum(column, a, b) {
    const index = getColumnIndex(column)
    return compare(
        Number(a.cells[index].textContent),
        Number(b.cells[index].textContent)
    )
}

// sort: universe; series; series number; author; title
function sortBooks(a, b) {
    // universe
    const universe = compareCell('universe', a, b)
    if (universe !== 0) return universe

    // series
    const series = compareCell('series', a, b)
    if (series !== 0) return series

    // series number
    const seriesNum = compareCell('num', a, b)
    if (seriesNum !== 0) return seriesNum

    // authors
    return compareCell('authors', a, b)
}

// main ----------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
    for (const lang of data.languages) {
        const books = getBooks(lang)
        books.sort(sortBooks)
        getTable(lang).append(...books);
    }

    const input = document.getElementById("search-bar");
    input.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            // Cancel the default action, if needed
            event.preventDefault();
            // Trigger the button element with a click
            document.getElementById("go").click();
        }
    }); 
})
