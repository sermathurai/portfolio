var typed=new Typed(".text", {
    strings:["Frontend Developer", "Python Developer","Python-Full Stack Developer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
})


  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {

      // Optional: same card-la irukura tags mattum reset panna
      tag.parentElement.querySelectorAll('.tag')
        .forEach(t => t.classList.remove('active'));

      // Clicked one active
      tag.classList.add('active');
    });
  });


emailjs.init("wurDWB3CnV_UnDYMS");

document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {

    event.preventDefault();

    emailjs.sendForm(
      "service_ahb48cd",
      "template_dn2zutq",
      this
    )

    .then(() => {
      alert("Message Sent Successfully!");
      this.reset();
    })

    .catch((error) => {
      alert("Failed to send message!");
      console.log(error);
    });

  });