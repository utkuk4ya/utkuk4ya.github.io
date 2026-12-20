(function () {
  "use strict";

  // Optional profile photo: shows assets/photo.jpg if it exists, otherwise the monogram stays.
  var avatar = document.getElementById("avatar");
  if (avatar) {
    var img = new Image();
    img.alt = "Portrait of Utku Kaya";
    img.decoding = "async";
    img.onload = function () {
      avatar.appendChild(img);
      avatar.classList.add("has-photo");
    };
    img.src = "assets/photo.jpg";
  }
})();
