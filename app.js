// DOM Manipulation............
// inlinestyling,creating,modifying,Adding/append,removing,attributes,parentNode travel, child node travel, sibiling node travel...





// inline styling...........

// const title = document.querySelector('#main-heading');
// title.style.color = 'red';
// console.log(title);


// const listItems= document.querySelectorAll('.list-items');

// for(i=0; i<listItems.length; i++)
// {
//     listItems[i].style.fontSize = '2rem'; 
// }

// console.log(listItems);


// CREATING ELEMENTS..........

// const ul= document.querySelector('ul');
// const li= document.createElement('li');
// ul.append(li); //adding elements

// modifying elements............
// const firstListItem= document.querySelector('.list-items');
// console.log(firstListItem.innerText);
// console.log(firstListItem.textContent);
// console.log(firstListItem.innerHTML);


// ADDING ELEMENTS & MODIFYING THE ADDED ELEMENTS...........
// const ul = document.querySelector('ul');
// const li = document.createElement('li');
// ul.append(li);             //adding element

//  li.innerText='Harshitha'; //adding the element as Harshitha


// //  MODIFYING ATTRIBUTES & CLASSES...........
// li.setAttribute('id','main-heading');

// // REMOVING ATTRIBUTES
// li.removeAttribute('id');


// const title= document.querySelector('main-heading');
// console.log(title.getAttribute('id'));


// conti...
// const ul = document.querySelector('ul');
// const li = document.createElement('li');
// ul.append(li);             //adding element
// li.innerText='Harshi';
// //li.classList.add('list-items'); //so Harshi will have the same class like other li elements
// li.removeAttribute('list-items');
// console.log(li.classList.contains('list-items')); 


// Parent Node Tranversal..........

//  const ul= document.querySelector('ul');
// console.log(ul);
// console.log(ul.parentNode); --> any parent
// console.log(ul.parentElement); --> only HTML element

// console.log(ul.parentNode.parentNode); //grand parent
// console.log(ul.parentElement.parentElement); //grand parent

// const html= document.documentElement;
// // console.log(html);
// console.log(html.parentNode); //null
// console.log(html.parentElement); //null



// Child Node Tranversal............

// let ul= document.querySelector('ul');
// console.log(ul.childNodes);
// console.log(ul.firstChild );
// console.log(ul.lastChild);  

// ul.childNodes[1].style.backgroundColor= 'lightblue'; //it will not work because childNodes is a node list and we cannot apply styling to a node list directly. We need to loop through the node list and apply styling to each node individually.
// ul.childNodes[3].style.backgroundColor='red';

// Sibling Node Tranversal............
// const ul= document.querySelector('ul');
// console.log(ul);
// console.log(ul.previousSibling); //it will give us the previous sibling of the ul element which is a text node (newline character) and it will not work because we cannot apply styling to a text node directly. We need to loop through the node list and apply styling to each node individually.
// console.log(ul.nextSibling); //it will give us the next sibling of the ul element which is a text node (newline character) and it will not work because we cannot apply styling to a text node directly. We need to loop through the node list and apply styling to each node individually.

// const div=document.querySelector('div');
// console.log(div);
// console.log(div.childNodes);
// console.log(div.previousElementSibling);
// console.log(div.nextElementSibling);