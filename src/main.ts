const button = document.getElementById('clickBtn') as HTMLButtonElement;
const output = document.getElementById('output') as HTMLHeadingElement;

button.addEventListener('click', () => {
  output.textContent = 'Hello World';
});
