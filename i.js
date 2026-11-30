fetch("./i.json")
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
          <a href="${product.href}" target="_blank"><img style="width: 60px" class="img" src="${product.img}"></a><br>
          <p>${product.name}</p><br>
          <img style="width: 300px" src="${product.img}"><br>
          <p>${product.email}</p><br>
          <a href="${product.href2}">кр 1</a><br>
          <a href="${product.href3}">кр 2</a>
        </div>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));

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
        <div class="part-title">${product.part-title}</div>
        <p class="part-text">${product.part-text}</p>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));
