// Wait for the deviceready event before using any of Cordova's device APIs.
// See https://cordova.apache.org/docs/en/latest/cordova/events/events.html#deviceready
document.addEventListener("deviceready", onDeviceReady, false);

function onDeviceReady() {
  // Cordova is now initialized. Have fun!

  console.log("Running cordova-" + cordova.platformId + "@" + cordova.version);
  document.getElementById("deviceready").classList.add("ready");

  // Add an event listener to the button
  document.getElementById("swap").addEventListener("click", function () {
    // Get the value of the input field with id="name_to_swap"
    const name = document.getElementById("name_to_swap").value;
    // Get the h1 element with id="name" with whichwe will swap the name
    const nameElement = document.getElementById("name");

    // Confirm that the name is not empty
    if (name) {
      // Swap the name
      nameElement.innerHTML = name;
    } else {
      // If the name is empty, open a modalto alert the user
      alert("Please enter a name");
    }
  });

  // Add an event listener to change the color of the h1 element
  document.getElementById("color_name").addEventListener("click", function () {
    // Get the value of the input field with id="color"
    const color = document.getElementById("color_wheel").value;
    // Get the h1 element with id="name" with which we will change the color
    const nameElement = document.getElementById("name");

    // Confirm that the color is not empty
    if (color) {
      // Change the color of the h1 element
      nameElement.style.color = color;
    } else {
      // If the color is empty, open a modalto alert the user
      alert("Please enter a color");
    }
  });
}
