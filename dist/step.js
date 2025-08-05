const timer_count = document.getElementById("timer_count");
const timer_count2 = document.getElementById("timer_count2");

function startTimer(duration, display) {
  let timer = duration,
    minutes,
    seconds;

  minutes = parseInt(timer / 60, 10);
  seconds = parseInt(timer % 60, 10);
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = minutes + ":" + seconds;

  const interval = setInterval(function () {
    if (--timer < 0) {
      clearInterval(interval);
      display.textContent = "00:00";
      return;
    }
    minutes = parseInt(timer / 60, 10);
    seconds = parseInt(timer % 60, 10);
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    display.textContent = minutes + ":" + seconds;
  }, 1000);
}

if (timer_count) {
  document.addEventListener("DOMContentLoaded", function () {
    const timerDuration = 60 * 15;
    startTimer(timerDuration, timer_count);
  });
}

if (timer_count2) {
  document.addEventListener("DOMContentLoaded", function () {
    const timerDuration = 60 * 15;
    startTimer(timerDuration, timer_count2);
  });
}

const dropdown = document.getElementById("dropdown_language");
const activeLang = document.getElementById("dropdown_active-language");
const langList = document.getElementById("dropdown_language-list");
const langItems = langList.querySelectorAll("li");

dropdown.addEventListener("click", function (e) {
  langList.classList.toggle("hidden");
  langList.classList.toggle("grid");

  langItems.forEach((li) => {
    li.classList.remove("font-semibold");
    if (li.dataset.language === activeLang.textContent.trim()) {
      li.classList.add("font-semibold");
    }
  });
});

langItems.forEach((li) => {
  li.addEventListener("click", function (e) {
    e.stopPropagation();
    activeLang.textContent = li.dataset.language;
    langItems.forEach((item) => item.classList.remove("font-semibold"));
    li.classList.add("font-semibold");
    langList.classList.add("hidden");
    langList.classList.remove("grid");
  });
});

document.addEventListener("click", function (e) {
  if (!dropdown.contains(e.target)) {
    langList.classList.add("hidden");
    langList.classList.remove("grid");
  }
});

const stepItems = document.querySelectorAll(".step_one-item");
const btnNext = document.getElementById("btn_stepOne-next");
const btnPrev = document.getElementById("btn_stepOne-prev");
const stepOneStart = document.getElementById("step_oneStart");
const stepOneFinish = document.getElementById("step_oneFinish");
const stepOneFinishInfo = document.getElementById("step_oneFinish-info");
const stepOneFinishCheckboxWrapper = document.getElementById(
  "step_oneFinish-checkbox-wrapper"
);
const stepOneFinishCheckboxIcon = document.getElementById(
  "step_oneFinish-checkbox-icon"
);
const stepOneFinishCheckbox = document.getElementById(
  "step_oneFinish-checkbox"
);

stepItems.forEach((item) => {
  item.addEventListener("click", function () {
    stepItems.forEach((i) => i.classList.remove("selected"));
    item.classList.add("selected");
    btnNext.removeAttribute("disabled");
  });
});

if (btnNext) {
  btnNext.addEventListener("click", function () {
    stepOneStart.classList.remove("grid");
    stepOneStart.classList.add("hidden");
    stepOneFinish.classList.remove("hidden");
    stepOneFinish.classList.add("grid");
    stepOneFinishInfo.classList.remove("hidden");
    btnPrev.classList.remove("hidden");
    btnPrev.classList.add("flex");
    btnNext.setAttribute("disabled", "true");
  });
}

if (btnPrev) {
  btnPrev.addEventListener("click", function () {
    stepOneFinish.classList.remove("grid");
    stepOneFinish.classList.add("hidden");
    stepOneStart.classList.remove("hidden");
    stepOneStart.classList.add("grid");
    btnPrev.classList.remove("flex");
    btnPrev.classList.add("hidden");
    stepOneFinishInfo.classList.add("hidden");
    btnNext.setAttribute("disabled", "true");

    stepItems.forEach((item) => {
      item.classList.remove("selected");
    });
    stepOneFinishCheckboxIcon.classList.add("hidden");
    stepOneFinishCheckboxIcon.classList.remove("block");
    stepOneFinishCheckbox.checked = false;
  });
}

if (stepOneFinishCheckboxWrapper) {
  stepOneFinishCheckboxWrapper.addEventListener("click", function () {
    stepOneFinishCheckboxIcon.classList.toggle("hidden");
    stepOneFinishCheckboxIcon.classList.toggle("block");
    btnNext.toggleAttribute("disabled");
  });
}

const termsOfPayment = document.getElementById("terms_payment");
const stepTwoConfirm = document.getElementById("step_twoConfirm");
const stepTwoNext = document.getElementById("btn_stepTwo-next");
const stepTwoPrev = document.getElementById("btn_stepTwo-prev");
const stepTwoStart = document.getElementById("step_twoStart");
const stepTwoFinish = document.getElementById("step_twoFinish");
const stepTwoStartInfo = document.getElementById("step_twoStart-info");
const stepTwoStartPrice = document.getElementById("step_twoStart-price");

if (termsOfPayment) {
  termsOfPayment.addEventListener("click", function () {
    termsOfPayment.classList.toggle("active");
  });
}

if (stepTwoConfirm) {
  stepTwoConfirm.addEventListener("click", function () {
    stepTwoConfirm.classList.toggle("active");
    stepTwoNext.toggleAttribute("disabled");
  });
}

if (stepTwoNext) {
  stepTwoNext.addEventListener("click", function () {
    stepTwoStart.classList.remove("grid");
    stepTwoStart.classList.add("hidden");
    stepTwoFinish.classList.remove("hidden");
    stepTwoFinish.classList.add("grid");
    stepTwoStartInfo.classList.add("hidden");
    stepTwoStartPrice.classList.add("hidden");
    stepTwoNext.setAttribute("disabled", "true");
    stepTwoPrev.classList.remove("hidden");
    stepTwoPrev.classList.add("flex");
  });
}

if (stepTwoPrev) {
  stepTwoPrev.addEventListener("click", function () {
    stepTwoFinish.classList.remove("grid");
    stepTwoFinish.classList.add("hidden");
    stepTwoStart.classList.remove("hidden");
    stepTwoStart.classList.add("grid");
    stepTwoStartInfo.classList.remove("hidden");
    stepTwoStartPrice.classList.remove("hidden");
    stepTwoPrev.classList.remove("flex");
    stepTwoPrev.classList.add("hidden");
    stepTwoNext.setAttribute("disabled", "true");
    termsOfPayment.classList.remove("active");
    stepTwoConfirm.classList.remove("active");
  });
}

const stepThreeUpload = document.getElementById("stepThree_upload");
const stepThreeNext = document.getElementById("btn_stepThree-next");
const stepThreeInputs = document.getElementById("stepThree_inputs");
const stepThreeStart = document.getElementById("step_threeStart");
const stepThreeFinish = document.getElementById("step_threeFinish");

if (stepThreeUpload) {
  stepThreeUpload.addEventListener("click", function () {
    stepThreeInputs.classList.toggle("hidden");
    stepThreeInputs.classList.toggle("grid");
    stepThreeNext.toggleAttribute("disabled");
  });
}

if (stepThreeInputs) {
  stepThreeNext.addEventListener("click", function () {
    stepThreeStart.classList.remove("grid");
    stepThreeStart.classList.add("hidden");
    stepThreeFinish.classList.toggle("hidden");
    stepThreeFinish.classList.toggle("grid");
  });
}

const countdownEl = document.getElementById("countdown");
const progressPath = document.querySelector(".progress");

let time = 10;
const totalTime = 10;
const totalDash = 100;

if (countdownEl) {
  const interval = setInterval(() => {
    time--;
    countdownEl.textContent = time;

    const offset = (time / totalTime) * totalDash;
    progressPath.style.strokeDashoffset = offset;

    if (time === 0) {
      clearInterval(interval);
    }
  }, 1000);
}
