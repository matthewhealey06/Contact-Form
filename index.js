const nameInput = document.getElementById('nameInp')
const emailInput = document.getElementById('emailInp')
const messageInput = document.getElementById('messageInp')
const submit = document.getElementById('submit')

      emailjs.init({
        publicKey: "UqVx5SW3p5huL43gG",
      });


submit.addEventListener('click', function(){
let templateParams = {
  name: nameInput.value,
  email: emailInput.value,
  message: messageInput.value
};

emailjs.send('service_it2cs19', 'template_rxcelhr', templateParams)
.then(
  (response) => {
    console.log('SUCCESS!', response.status, response.text);
    nameInput.value = ''
    emailInput.value = ''
    messageInput.value = ''
    submit.textContent = 'SENT'
  },
  (error) => {
    console.log('FAILED...', error);
  },
);
})

