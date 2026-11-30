fetch("./news.json")
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.name))
    console.log(data.map(abc => abc.title + abc.name).join())
    console.log(data.map(abc => abc.title + abc.name).join(""))
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li style="width: 800px" class="part">
        <div class="part-title">
          <p>${product.title}</p>
          <p>${product.description}</p>
          <a href="${product.href}" target="_blank"><img style="width: 60px" class="img" src="${product.img}"></a>
        </div>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));
