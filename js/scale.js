const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;
const PERCENT_DIVISOR = 100;

const scaleSmallerElement = document.querySelector('.scale__control--smaller');
const scaleBiggerElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewElement = document.querySelector('.img-upload__preview img');

const getScale = () => parseInt(scaleValueElement.value, 10);

const setScale = (value) => {
  scaleValueElement.value = `${value}%`;
  previewElement.style.transform = `scale(${value / PERCENT_DIVISOR})`;
};

const changeScale = (step) => {
  const newScale = Math.min(Math.max(getScale() + step, SCALE_MIN), SCALE_MAX);
  setScale(newScale);
};

const resetScale = () => setScale(SCALE_DEFAULT);

scaleSmallerElement.addEventListener('click', () => changeScale(-SCALE_STEP));
scaleBiggerElement.addEventListener('click', () => changeScale(SCALE_STEP));

resetScale();

export { resetScale };
