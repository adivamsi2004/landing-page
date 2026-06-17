const colorBox = document.getElementById("colorBox");

let colorState = false;

function changeColor() {

    if (!colorState) {

        colorBox.style.background = "crimson";
        colorBox.style.color = "yellow";

    } else {

        colorBox.style.background = "royalblue";
        colorBox.style.color = "white";

    }

    colorState = !colorState;
}

let fontState = false;

function changeFont() {

    const heading =
        document.getElementById("mainHeading");

    if (!fontState) {

        heading.style.fontFamily =
            "Courier New";

    } else {

        heading.style.fontFamily =
            "Arial";

    }

    fontState = !fontState;
}

let displayState = true;

function toggleDisplay() {

    const box =
        document.getElementById("displayBox");

    if (displayState) {

        box.style.display = "none";

    } else {

        box.style.display = "block";

    }

    displayState = !displayState;
}
