// helper --------------------------------------------
const data = {
    table: null,
    books: null
}

function getTable() {
    if (!data.table) {
        data.table = document.querySelector('table.books').tBodies[0]
    }
    return data.table
}

function getBooks() {
    if (!data.books) {
        data.books = [...getTable().querySelectorAll('tr.book')]
    }
    return data.books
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
    const term = document.getElementById("search-bar").value.toLowerCase()

    for (const book of getBooks()) {
        if (!matches(term, book)) {
            book.style.display = 'none'
        } else {
            book.style.display = 'table-row'
        }
    }
}

function all() {
    for (const book of getBooks()) { book.style.display = 'table-row' }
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

// sort: universe; series; language; series number; author; title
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
    const books = getBooks()
    books.sort(sortBooks)
    getTable().append(...books);
})
