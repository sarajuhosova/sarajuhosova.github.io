var library = null
var wishlist = null

document.addEventListener("DOMContentLoaded", function () {
  library = JSON.parse(document.getElementById("library").textContent)
  wishlist = JSON.parse(document.getElementById("wishlist").textContent)

  const table = document.getElementsByClassName("books")[0]
  for (const book of library) {
    var entry = document.createElement("tr")

    // title
    const title = document.createElement("td")
    title.textContent = book["title"]
    entry.appendChild(title)

    table.appendChild(entry)
  }
})
