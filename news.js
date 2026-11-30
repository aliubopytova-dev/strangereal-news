fetch("./news.json")
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.map(abc => abc.title + abc.name))
    console.log(data.map(abc => abc.title + abc.name).join())
    console.log(data.map(abc => abc.title + abc.name).join(""))
    document.querySelector("#node_for_insert").innerHTML = data
      .map(news => `
      <li style="width: 300px" class="part">
        <a href="${news.href}"width: 300px" class="img" src="${news.img}"></a>
        <div class="part-title">${news.part-title}</div>
        <p class="part-text">${news.part-text}</p>
      </li>
      `)
    .join("");
  })
  .catch(error => console.error("Ошибочка вышла(((:", error));
