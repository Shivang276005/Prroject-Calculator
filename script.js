let operands = '';
const display = document.querySelector('.display');
function calculate(n){
  operands += n;
  display.textContent = operands;
}
function result(){
  try {
    operands = eval(operands).toString();
    // Researched and Learned about Function which I'll implement in amazon project
    display.textContent = operands;
  } catch {
    display.textContent = "Error";
    operands = '';
  }
}
function clearDisplay(){
operands = '';
display.textContent = '';
}
function backspace(){
  operands = operands.slice(0,-1);
  display.textContent = operands;
}

// For keyboard =>789 eventListener
document.addEventListener('keydown',(event) => {
  const key = event.key;
  if((key >= '0' && key<= '9') || key ==='.'){
    calculate(key);
  }
  else if(key === '+') calculate('+');
  else if(key === '-') calculate('-');
  else if(key === '*') calculate('*');
  else if(key === '/') calculate('/');
  
  else if(key === 'Enter' || key === '=') result();
  else if(key === 'Backspace') backspace();
  else if(key === 'Escape' || key === 'Delete') clearDisplay();
});