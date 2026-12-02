let display = document.getElementById ("display")
let num_buttons = document.getElementsByClassName ("num_key")
let op_buttons = document.getElementsByClassName ("op_key")

let expression = ""
let currentValue = ""



function type( number){
    if( !currentValue){
    currentValue = number
    return currentValue
  } 
  currentValue += number 
  return currentValue
}

function typeOperator ( operator ){
  expression += currentValue
  currentValue = ""
  for (op of op_buttons){
    if (op.innerHTML == expression [expression.length -1]){
    const newExp = expression.substring(0, expression.length -1)
    expression = newExp + operator
    return
     }
  }

  expression += operator
  currentValue = ""

}




function updateDisplay(exp, cv){
    display.innerHTML = `
   <p id="exp_value">${exp}</p> <p id="cv_value">${cv}</p>
    
    `
}

for(let i = 0; i < num_buttons.length; i ++){

    num_buttons[i].addEventListener("click", () => {
      type(num_buttons [i].innerHTML)
     updateDisplay(expression, currentValue)
    })

}

function clearAll(){
 
  currentValue = ""
  expression = ""
  updateDisplay(expression, currentValue)
}

for (let i = 0; i <op_buttons.length; i++){
   op_buttons [i].addEventListener("click", () =>{
    typeOperator(op_buttons [i].innerHTML)
    updateDisplay(expression, currentValue)
  })
}
   
 









function del(){
  const newCV = currentValue.substring (0, currentValue.length -1)
  currentValue = newCV
  updateDisplay(expression, currentValue)
}






function dot (){
  
  if(currentValue ==""){
    currentValue = "0."
   updateDisplay(expression, currentValue)
   return
  }
  
  
  if(currentValue.includes(".")){
    return 
  }
  currentValue += "."
  updateDisplay(expression, currentValue)
}



function switchSign(){
  currentValue = eval ("-1 *" + currentValue)
  updateDisplay (expression, currentValue)
}



function calculate(){
    expression += currentValue
    const result = eval (expression)
    currentValue = result 
  expression = ""
  updateDisplay(expression, currentValue)
}

function percentage(){
  currentValue = eval(currentValue + "/100")
  updateDisplay(expression, currentValue)
}

