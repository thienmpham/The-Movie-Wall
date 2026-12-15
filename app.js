async function getData() {
  const url = "http://localhost:4000/discover";

  // routing
  try {
    let serverResponse = await fetch(url);
    if (!serverResponse.ok) {
      throw new Error(`Server status: ${serverResponse.status}`);
    }

    let data = await serverResponse.json();

    return data;
  } catch (error) {
    console.error(error.message);
  }
}

async function renderCard(target, detail) {
  let data = await getData();
  let container = document.querySelector(target);
  let dataArray = [];

  if (typeof data === "object") {
    dataArray = iterateArray(data, { detail: detail });
    // iterate through dataArray

    dataArray = dataArray.flat(2);

    for (let i = 0; i < dataArray.length; i++) {
      createElement(container, "card", dataArray[i]);
    }

    let divArray = Array.from(document.querySelectorAll(".card"));

    // for (let i = 0; i < dataArray.length; i++) {
    //   divArray.forEach((div) => {
    //     createImg({
    //       container: container,
    //       className: "card",
    //       data: this.dataArray,
    //       div: div,
    //     });
    //   });
    // }
  }
}
renderCard("#body", "title");

function iterateArray(dataArray, { detail } = {}) {
  if (ifNested(dataArray) == true) {
    return dataArray.map((data) =>
      //iterates through nested array
      data.map((nested) => nested[detail]),
    );
  } else {
    dataArray.map((data) => {
      return data;
    });
  }
}
function ifNested(array) {
  return array.some(Array.isArray);
}

function createElement(container, className, data) {
  let span = document.createElement("span");
  let div = document.createElement("div");

  div.className = className;
  span.textContent = data;
  div.append(span);
  container.append(div);
}

function createImg({ container, data, div } = {}) {
  let img = document.createElement("img");

  img.src = `${data}`;
  div.append(img);
}
