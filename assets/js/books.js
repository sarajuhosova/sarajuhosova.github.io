fetch('/books/library.json')
  .then(response => response.text())
  .then((data) => {
    console.log(data)
    let library = JSON.parse(data)
  })

