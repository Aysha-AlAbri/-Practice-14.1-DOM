// Task 5: styleBox (Easy)
// Change the look of the box with the style property.
//
// - Select the box by its id "box".
// - Use style, not CSS in index.html.
// - Remember camelCase: backgroundColor, fontSize.
//
// Expected result:
// The box has a "tomato" background, "white" text, font size "24px" and width "200px".

const box = document.getElementById("box");
box.style.backgroundColor = "tomato";
box.style.color = "white";
box.style.fontSize = "24px";
box.style.width = "200px";