import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


document.querySelector('#app').innerHTML = `
  <div class="container d-flex justify-content-center align-items-center min-vh-100">
    <div class="mw-75 border border-black rounded p-5">
      <h1>WEB GENERATOR PASSWORD RANDOM</h1>
      <form class="form-input d-flex flex-column gap-3" action="" method="">
        <label for="lengthPassword" class="text-uppercase fw-bold">Panjang Password:</label>
        <input class="form-control form-control-lg" type="number" id="lengthPassword">
        <label for="password" class="text-uppercase fw-bold">Password:</label>
        <input class="form-control form-control-lg" type="password" id="password">
        <button class="w-auto btn btn-dark rounded text-light fw-bold text-uppercase">Generate Password</button>
        <button class="w-auto btn btn-primary rounded text-light fw-bold text-uppercase">Save Password</button>
      </form>
    </div>
  </div>
`

// setupCounter(document.querySelector('#counter'));
