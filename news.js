fetch("./news.json")
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.description))
    console.log(data.map(abc => abc.title + abc.description).join())
    console.log(data.map(abc => abc.title + abc.description).join(""))
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li style="width: 300px" class="part">
          <div class="part-title">${product.title}</div>
          <div class="part-text">${product.description}</div>
          <a href="${product.href}"><img style="width: 300px" class="img" src="${product.img}"></a>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));
