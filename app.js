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

async function insertDataToHTML(target, detail) {
  let data = await getData();
  let container = document.querySelector(target);
  let dataArray = [];

  if (typeof data === "object") {
    dataArray = iterateArray(data, detail);
    // iterate through dataArray
    dataArray = dataArray.flat(2);
    for (let i = 0; i < dataArray.length; i++) {
      createElement(container, "card", dataArray[i]);
    }
  }
}
insertDataToHTML("#body", "title");

function iterateArray(dataArray, detail) {
  return dataArray.map((data) =>
    //iterates through nested array
    data.map((nested) => nested[detail]),
  );
}

function createElement(container, className, text) {
  let div = document.createElement("div");
  let span = document.createElement("span");
  div.className = className;
  span.textContent = text;
  div.append(span);
  container.append(div);
}
