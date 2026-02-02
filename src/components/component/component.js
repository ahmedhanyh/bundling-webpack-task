import "./component.css";
import image from "../../assets/images/image.jpg";

function component() {
  const element = document.createElement("main");

  const para = document.createElement("h1");
  para.textContent = "Hello, Webpack!";

  const img = document.createElement("img");
  img.src = image;
  img.style.width = "300px";
  img.style.height = "300px";

  element.appendChild(para);
  element.appendChild(img);

  return element;
}

export default component;