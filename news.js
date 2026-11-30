fetch("./news.json")
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.name))
    console.log(data.map(abc => abc.title + abc.name).join())
    console.log(data.map(abc => abc.title + abc.name).join(""))
    document.querySelector("#node_for_insert2").innerHTML = data
      .map(product => `
        <li style="width: 300px" class="part">
          <a href="${product.href}"width: 300px" class="img" src="${product.img}"></a>
          <div class="part-title">${product.part-title}
          <p class="part-text">${product.part-text}</p>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));
