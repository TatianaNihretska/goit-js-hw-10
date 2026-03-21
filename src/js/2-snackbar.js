// Описаний у документації
import iziToast from "izitoast";
// Додатковий імпорт стилів
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector(".form");

function createPromise(delay, result) {
  const promise = new Promise((res, rej) => {
    setTimeout(() => {
      if (result) {
        res(delay);
      } else {
        rej(delay);
      }
    }, delay);
  });
  return promise;
}
form.addEventListener("submit", event => {
  event.preventDefault();

const delay = Number(form.elements.delay.value);
  const state = form.elements.state.value === "fulfilled";

 createPromise(delay, state)
    .then(delay => {
      iziToast.success({
        title: "Success",
        message: `✅ Fulfilled promise in ${delay}ms`,
        position: "topRight",
      });
    })
    .catch(delay => {
      iziToast.error({
        title: "Error",
        message: `❌ Rejected promise in ${delay}ms`,
        position: "topRight",
      });
    });

  form.reset();
});

/*const NOTIFICATION_DELAY = 3000;
let timeoutId = null;
const notification = document.querySelector('.js-alert');

setTimeout(showNotification, 3000);
timeoutId = setTimeout(hideNotification, 6000);

notification.addEventListener('click', () => {
hideNotification();
clearTimeout(timeoutId);
});



setInterval(() => {
 showNotification();
 setTimeout(hideNotification, 2000);
}, 10000);



function showNotification() {
 console.log('SHOW');
 notification.classList.add('is-visible');
}

function hideNotification() {
   console.log('HIDE');
  notification.classList.remove('is-visible');
} */
