const BACKEND="http://127.0.0.1:5000" //http://127.0.0.1:5000
let expr="";
let justCalculated=false;

function updateDisplay(){
    const exprEl=document.getElementById("expression");
    exprEl.textContent=expr
       .replace(/\*/g,"x")
       .replace(/\//g,"÷") || "0";
}
function setStatus(msg,isError=false){
    const s = document.getElementById("status");
    s.textContent=msg;
    s.style.color=isError ? "#e06c8a" : "b07cc6";
}
function setResult(val){
    document.getElementById("result").textContent = val ? `=${val}`:"";
}
function appendToExpr(char){
    if(justCalculated && !isOperator(char)){
        expr="";
        setResult("");
    }
    justCalculated=false;
    expr+=char;
    updateDisplay();
    setResult("");
    setStatus("");
}

function clearAll(){
    expr="";
    justCalculated = false;
    updateDisplay();
    setResult("");
    setStatus("");
}

function deleteLast(){
    expr=expr.slice(0,-1);
    updateDisplay();
}

function isOperator(c){
    return ['+','-','*',"/"].includes(c);
}

async function calculate(){
    if(!expr) return;
    const parsed=parsedExpression(expr);
    if(!parsed){
        setStatus("✖️ Invalid Expression", true);
        return;
    }

    const {num1,operator,num2}=parsed;
    try{
        setStatus("Calculating...");

        const response = await fetch(`${BACKEND}/calculate`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({num1, operator, num2})
        });
        const data = await response.json();
        if(!response.ok){
            setStatus(`✖️ ${data.error}`, true);
            return;
        }
        const result = parseFloat(data.result.toFixed(10));
        setResult(result);
        expr=String(result);
        updateDisplay();
        justCalculated=true;
        setStatus("Done! 🌸");
    } catch(err){
        setStatus("✖️ Cannot reach server. Is Flask running?",true);
        console.error(err);
    }
}
function parsedExpression(expr){
    const match = expr.match(/^(-?[\d.]+)([+\-*\/%])(-?[\d.]+)$/);
    if(!match) return null;
    return {
        num1: parseFloat(match[1]),
        operator: match[2],
        num2: parseFloat(match[3])
    };
}
document.addEventListener("keydown", e=> {
    if("0123456789.".includes(e.key)) appendToExpr(e.key);
    else if("+-/*".includes(e.key))  appendToExpr(e.key);
    else if (e.key==="Enter" || e.key==="=")  calculate();
    else if (e.key==="Backspace")  deleteLast();
    else if (e.key ==="Escape")   clearAll();
});