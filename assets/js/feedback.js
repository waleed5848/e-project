const rating = document.querySelector('.rating');
const child = document.querySelectorAll('.child');
const feedback_section = document.querySelector('.feedback-section');
const btn = document.querySelector('#btn');

let icon;
rating.addEventListener('click', (event) => {

   icon = event.target.parentNode;

   for(let i=0; i<child.length; i++){
      console.log(child[i])
      child[i].classList.remove('active');
   }

   if(!icon.classList.contains('active')){
       icon.classList.add('active');
   }
    // console.log(event.target.parentNode);
})

btn.addEventListener('click', () => {
       const textarea = document.querySelector('.textinput');
       const textareaValue = textarea.value.trim();
       const errorMessage = document.querySelector('.error-message');

       // Clear previous error state
       errorMessage.innerText = '';
       textarea.classList.remove('invalid');

       // Validation checks
       if (!icon) {
           errorMessage.innerText = 'Please select a rating.';
           return;
       }
       if (!textareaValue) {
           errorMessage.innerText = 'Please provide feedback.';
           textarea.classList.add('invalid');
           return;
       }
       if (textareaValue.length < 10) {
           errorMessage.innerText = 'Feedback must be at least 10 characters long.';
           textarea.classList.add('invalid');
           return;
       }

       // If validation passes, proceed with feedback submission
       const user_feedback = icon.children[1].innerText;
       const user_feedback_icon = icon.children[0].innerText;

       feedback_section.innerHTML = `
           <div class="response-screen">
               <p>${user_feedback_icon}</p>
               <h3>Your Feedback: ${user_feedback}</h3>
               <p>💖 Thank You for your response</p>
               <div class="feedback-button">
                   <a href="index.html">Back</a>
               </div>
           </div>
       `;
   });