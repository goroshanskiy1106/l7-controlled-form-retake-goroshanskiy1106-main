import axios from 'axios';

const taskRegex = /^\p{Lu}.+/u;
const deadlineRegex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4} ([01][0-9]|2[0-3]):[0-5][0-9]$/;

const validateTask = (value) => taskRegex.test(value);
const validateDeadline = (value) => deadlineRegex.test(value);

const setInputState = (input, isValid) => {
  input.classList.toggle('input-valid', isValid);
  input.classList.toggle('input-invalid', !isValid);
};

const toggleButtonAnimation = (button, isValid) => {
  button.classList.toggle('bounce-animation', isValid);
};

const showSuccessModal = () => {
  const modal = document.getElementById('successModal');
  const modalBackdrop = document.getElementById('modalBackdrop');

  modal.classList.add('show');
  modal.style.display = 'block';
  modalBackdrop.classList.add('show');
  modalBackdrop.style.display = 'block';

  setTimeout(() => {
    modal.classList.remove('show');
    modal.style.display = 'none';
    modalBackdrop.classList.remove('show');
    modalBackdrop.style.display = 'none';
  }, 3000);
};

const createForm = () => {
  const form = document.createElement('form');
  form.innerHTML = `
    <div class="mb-3">
      <label for="task" class="form-label">Задача</label>
      <input autocomplete="off" type="text" name="task" class="form-control" id="task" placeholder="Введите задачу">
    </div>
    <div class="mb-3">
      <label for="deadline" class="form-label">Крайний срок</label>
      <input autocomplete="off" type="text" name="deadline" class="form-control" id="deadline" placeholder="Введите дату и время">
    </div>
    <button type="submit" class="btn btn-primary" id="submit-btn">Добавить задачу</button>
  `;

  return form;
};

export default () => {
  const container = document.querySelector('.container');
  const title = container.querySelector('h2');
  const form = createForm();

  title.insertAdjacentElement('afterend', form);

  const taskInput = form.querySelector('#task');
  const deadlineInput = form.querySelector('#deadline');
  const submitButton = form.querySelector('#submit-btn');

  const applyValidationStates = () => {
    const isTaskValid = validateTask(taskInput.value);
    const isDeadlineValid = validateDeadline(deadlineInput.value);
    const isFormValid = isTaskValid && isDeadlineValid;

    setInputState(taskInput, isTaskValid);
    setInputState(deadlineInput, isDeadlineValid);
    toggleButtonAnimation(submitButton, isFormValid);

    return isFormValid;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const isFormValid = applyValidationStates();

    if (!isFormValid) {
      return;
    }

    await axios.post('/tasks', {
      task: taskInput.value,
      deadline: deadlineInput.value,
    });

    showSuccessModal();
  });
};
