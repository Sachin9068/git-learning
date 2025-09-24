
// function timing(){

// const timer = document.getElementById('root');
// const now = new Date();
// const indiantime = now.toLocaleTimeString();
// timer.innerHTML = indiantime;

// }

// setInterval(timing,1000);

// // while(){
// //  timing();
// // }

// const timer = document.getElementById('root');
// timer.style.fontSize = "100px";
// timer.style.display = "flex";
// timer.style.height = "100vh"
// timer.style.justifyContent = "center";
// timer.style.alignItems = "center";


// const id = document.querySelector('#first');
// const id2 = document.querySelector('.header2');
// id2.innerHTML = "Mai hu..."


// function attach(content){
// const elment = document.createElement('li');
// elment.innerHTML = content;
// const parent = document.getElementById('third');
// // parent.appendChild(elment);
// parent.append(elment)
// }

// attach('ts');
// attach('nodejs')

// const elment = document.createTextNode("hello sachin");
// const parent = document.getElementById("third");
// parent.append(elment);


// const elment = document.createAttribute("id");
// elment.value = "first";

// const li = document.querySelector('li');
// li.setAttributeNode(elment);
// // const parent = document.getElementById("third");
// // parent.children[1].setAttributeNode(elment);

// // const elment = document.getElementById('third');
// // console.log(elment.getAttribute('id '));


// // const parent = document.getElementById('third');
// // const elment = document.createElement('li');
// // elment.innerHTML = "ts";

// // // parent.prepend(elment);
// // // parent.append(elment)

// // const child2 =  parent.children[1];
// // parent.insertBefore(elment,child2); 

// // const parent = document.getElementById('third');
// // // parent.innerHTML += "ts"

// // const elment = document.createElement('div');
// // elment.innerHTML = "hello coder";

// // parent.insertAdjacentElement("beforebegin" , elment)


// // const parent = document.getElementById('third');


// document.getElementById('red').addEventListener('click',()=>{
//     document.body.style.backgroundColor = "red"
// });

// document.getElementById('blue').addEventListener('click',()=>{
//     document.body.style.backgroundColor = "blue"
// });

// document.getElementById('green').addEventListener('click',()=>{
//     document.body.style.backgroundColor = "green"
// });

// document.getElementById('purple').addEventListener('click',()=>{
//     document.body.style.backgroundColor = "purple"
// });

// const root = document.getElementsByClassName('root');


// const buttons = document.querySelectorAll('button');
// const body = document.body;
// buttons.forEach((button)=>{

//     button.addEventListener('click',()=>{
//     body.style.backgroundColor = button.id;
//     });

// })


// const grandparent = document.getElementsByClassName('grandparent');
// const parent = document.getElementsByClassName('parent');
// const child = document.getElementsByClassName('child');

// //event bubbling and event capturing

// child.addEventListener('click',()=>{
//     console.log("child")
// })

// parent.addEventListener('click',()=>{
//     console.log("parent")
// })

// grandparent.addEventListener('click',()=>{
//     console.log("grandparent")
// })


// const roots = document.getElementsByClassName('root');
// const body = document.body;
// roots.addEventListener('click',(event)=>{
 
//     body.style.backgroundColor = event.target.id;


// })


const form = document.querySelector('from');
form.addEventListener('click',(event)=>{
    console.log(event.target)
})