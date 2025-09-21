<script>
    function openSite() {
      document.getElementById("letter-popup").style.display = "none";
      document.getElementById("main-content").style.display = "block";
    }

  function openSite() {
  document.getElementById("letter-popup").style.display = "none";
  document.getElementById("main-content").style.display = "block";
  
  // Change background for the whole site
  document.body.style.background = "url('https://i.pinimg.com/736x/e8/f2/f5/e8f2f5ac1446a01d37d75aa4301c554a.jpg') no-repeat center center / cover";

}


  </script>

function openSite() {
  const flap = document.querySelector(".flap");
  const main = document.getElementById("main-content");

  // animate flap opening
  flap.style.transform = "rotateX(-180deg)";

  // wait for flap animation, then show main content
  setTimeout(() => {
    document.getElementById("letter-popup").style.display = "none";
    main.style.display = "block";
    main.classList.add("show"); // optional fade-in
  }, 800); // match transition duration
}
