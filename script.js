const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemInput2 = document.getElementById('item-input-2');
const hiddenEditItemLink = document.getElementById('hiddenEditItemLink-Input');
const hiddenIDNumber = document.getElementById('item-input-hiddenIdNumer');
const itemList = document.getElementById('item-list');
const clearBtn = document.getElementById('clear-Btn');
const itemFilter = document.getElementById('filter');
const titleHeader = document.getElementById('title');
//const formBtn = itemForm.querySelector('button');
const formBtn = document.getElementById('addButton');
const editBtn = document.getElementById('editButton');

let isEditMode = false;

function hideEditButton() {
 // editBtn.style.display = "none";
 if (isEditMode !== true) {
  editBtn.style.display = "none";
 } else {
  editBtn.style.display = "block";
 }
}



function generateIdNumber() {
  // Get the array from localStorage
  const storedArray = JSON.parse(localStorage.getItem("itemsv2")) || [];

  // Get last ID and add 1
  let newId = 1; // Default starting ID
  

  if (storedArray.length > 0) {
    const lastId = Number(storedArray[storedArray.length - 1].id);
    newId = lastId + 1;
    console.log("Last ID",lastId);
  }
  
    return newId; 
}


//let newID = generateIdNumber();
//console.log("New ID",newID);





function displayItems() {
  const itemsFromStorage = getItemsFromStorage();
  itemsFromStorage.forEach((items) => addItemToDOM(items.id, items.item, items.item2));

  //Display the New Session ID inside the hiddenIDNumber hidden input type after page refresh so it will not dissapear evertime you pafe refresh
  hiddenIDNumber.value = generateIdNumber();
  
  checkUI();
}


//add item on the list
function onAddItemSubmit(e) {
  e.preventDefault();

  //Generate the New Session ID to display inside the hiddenIDNumber hidden input type
  let newID = generateIdNumber();
  let nextId = newID + 1;

  const newId = newID;
  const newItem = itemInput.value;
  const newItem2 = itemInput2.value;

  // Validate Input
  if (newItem === '') {
    alert('Please add an item');
    return;
  }

  else if (newItem2 === '') {
    alert('Please add an item 2');
    return;
  }



  // Create item DOM element
  addItemToDOM(newId, newItem, newItem2);

  // Add item to local storage
  addItemToStorage(newId, newItem.trim(), newItem2.trim());

  checkUI();

  //itemInput.value = '';
  //itemInput2.value = '';

  //Display the last Session ID on top
  document.getElementById("sessionId").textContent = newID;
 
  itemInput.value = itemInput2.value = '';
  hiddenIDNumber.value = nextId;
}


//Updates Items on the list
function updateItem(e) {

  const id = hiddenIDNumber.value
  const newItem = itemInput.value;
  const newItem2 = itemInput2.value;
  
  console.log(id);

///////////////////////////////////////////////////////////////////////////
const items = itemList.querySelectorAll('li');

const target = Array.from(items).find(item => {
  return parseInt(item.textContent.trim().split(" ")[0]) == id
 
});
target.firstChild.textContent = `${id} ${newItem} ${newItem2}`;
console.log(target); 

// ALTERNATE CODE 
/* items.forEach(item => {
  // Get the first number in the text
  let number = parseInt(item.textContent.trim().split(" ")[0]);

  if (number == id) {
    console.log("Found:", item.textContent); // "2 blu yellow"
  }
}); */
////////////////////////////////////////////////////////////////////////////


  //let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  let tasks = JSON.parse(localStorage.getItem('itemsv2'));
 
  const taskToUpdate = tasks.find(task => task.id === Number(id));
    if (taskToUpdate) {
    taskToUpdate.item = newItem;
    taskToUpdate.item2 = newItem2;
  }

  //change the color of the selected item back to default black
  itemList.querySelectorAll('li').forEach((i) => i.classList.remove('edit-mode'));

  //item.classList.add('edit-mode');

  localStorage.setItem('itemsv2', JSON.stringify(tasks));
  //localStorage.setItem('itemsv2', JSON.stringify(itemsFromStorage));

  //once the edit button is click the add button will re-appear and hide the edit button
  document.getElementById("addButton").style.display = "block";
  editBtn.style.display = "none";

  itemInput.value = itemInput2.value = '';

}



// function lastIdNumber() { ----------------------------------------------------------------------
//   let lastIdNumber = itemsFromStorage[itemsFromStorage.length - 1].id;
// }

//view the last id# in the array
function lastIdNumber() {
  let store = getItemsFromStorage();
  
  //let lastId = store[store.length - 1].id; //alternate code
  let lastId = store.length > 0 ? store[store.length - 1].id : null;
  //console.log(lastId); // This will log the last ID to the console
  return lastId;
}

let ewanko = lastIdNumber();
console.log(ewanko);

// Call the function to run it --------------------------------------------------------------------




/*
function createButton(classes1) { 
  const button = document.createElement('button');
  button.className = classes1;
  const icon = createIcon('fa-solid fa-xmark');
  button.appendChild(icon);
  return button;
}

function createIcon(classes) {
  const icon = document.createElement('i');
  icon.className = classes;
  return icon;
}

extra
*/

//Adding Item
function addItemToDOM(id, items, items2) {
  // Create list item
  const li = document.createElement('li');
  //li.appendChild(document.createTextNode(NewItem));
  li.appendChild(document.createTextNode(id+ " " +items+ " " + items2));

  const edit = createEditlink('edit-item btn-link text-red');
  li.appendChild(edit);

  const button = createButton('remove-item btn-link text-red');
  li.appendChild(button);

  // Add li to the DOM
  itemList.appendChild(li);
}


function createButton(classes) {
  const button = document.createElement('button');
  button.className = classes;

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-xmark';
  button.appendChild(icon);

  return button;
}

function createEditlink(classes1) {
  const button = document.createElement('button');
  button.className = classes1;

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-pen-to-square';
  button.appendChild(icon);

  return button;


 // const pLink = document.createElement('a');
 // const textNode = document.createTextNode('edit');
 // pLink.href = "#"; 
     // pLink.textContent = "Visit Example";  
 // pLink.target = "_blank"; 
     //pLink.className = 'text-red'
 // pLink.className = classes1;
 // pLink.appendChild(textNode);
 // return pLink;
}


/*Adding To Storage alternative code-------------------------------------------------
function addItemToStorage(item1, item2) {
  // Retrieve the stored items, or initialize an empty array if none exist
  let itemsFromStorage = JSON.parse(localStorage.getItem('items')) || [];

  
  const combinedItem = `${item} ${item2}`;
  // Add new item to array
  itemsFromStorage.push(combinedItem);

  // Save the updated array back to localStorage
  localStorage.setItem('items', JSON.stringify(itemsFromStorage));
}
---------------------------------------------------------- -------------------------*/


// Adding To Storage
function addItemToStorage(id, item, item2) {
  const itemsFromStorage = getItemsFromStorage()

// if using an object inside an array
//const combinedItem = item;
//itemsFromStorage.push(combinedItem);

  // Add new item to array
  itemsFromStorage.push({ id, item, item2 });

  // Convert to JSON string ans set to local storage
  localStorage.setItem('itemsv2', JSON.stringify(itemsFromStorage));
 
}



/* function to show what element is clicked in itemList area
function removeItem(e) {
  console.log(e.target);
}
*/


// Get Item from Storage 
function getItemsFromStorage() {
  let itemsFromStorage;

  if (localStorage.getItem('itemsv2') === null) {
    itemsFromStorage = [];
  } else {
    itemsFromStorage = JSON.parse(localStorage.getItem('itemsv2'));
  }
  return itemsFromStorage
  }


function onClickItem(e) {
  if (e.target.parentElement.classList.contains('remove-item')) {
    removeItem(e.target.parentElement.parentElement);
  } else if (e.target.parentElement.classList.contains('edit-item')) {
    setItemToEdit(e.target.parentElement.parentElement);
  } 
}



 /////////////////////////////////////////////////////////////////////////////////////////////
function setItemToEditValue(mama) {
  let itemValue = mama;
  console.log(itemValue)
}
 /////////////////////////////////////////////////////////////////////////////////////////////


function setItemToEdit(item) {
  isEditMode = true;
  hideEditButton()
 
  /////////////////////////////////////////////////////////////////////////////////////////////
  setItemToEditValue(item);
   /////////////////////////////////////////////////////////////////////////////////////////////

  //change the text color of the selected item on the list
  itemList.querySelectorAll('li').forEach((i) => i.classList.remove('edit-mode'));

  item.classList.add('edit-mode');
  //alternate way to change style withut setting value to css page
  //item.style.color = '#ccc';
  
  //formBtn.style.backgroundColor = '#228B22';
  //only get the text content of this li List

  itemValue = item.textContent;
  // Split the value of setItemToEdit(item) to 3 and set to searchId, searchItem, searchItem2
  const [searchId, searchItem, searchItem2] = itemValue.split(' ');
  //alternate way to split the value of setItemToEdit(item)
  //const [searchId, searchItem, searchItem2] = item.textContent.split(' ');

  hiddenIDNumber.value = searchId;
  itemInput.value = searchItem;
  itemInput2.value = searchItem2;

  document.getElementById("addButton").style.display = "none";
  //editBtn.style.display = "block";

  editBtn.style.backgroundColor = '#228B22';
  editBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update Item';

  //code to console.log the above code - const [searchId, searchItem, searchItem2] = item.split(' ');
  //console.log({ searchId, searchItem, searchItem2 });

  }



//remove selected item from list
function removeItem(item) {
 
 if (confirm('Are you sure')) {
  //Remove item from DOM
  item.remove();

  //Remove item from storage
  removeItemFromStorage(item.textContent);
 
  checkUI();
 }
}

function removeItemFromStorage(item) {
  let itemsFromStorage = getItemsFromStorage();
 
  //I only used the searchId the rest searchItem, searchItem2 is not
  const [searchId, searchItem, searchItem2] = item.split(' ');

  //code to console.log the above code - const [searchId, searchItem, searchItem2] = item.split(' ');
  // console.log({ searchId, searchItem, searchItem2 });

  // Filter out item to be removed
  //itemsFromStorage = itemsFromStorage.filter((i) => i.item !== item);

  //Compare obj.id and searchId if true
  itemsFromStorage = itemsFromStorage.filter((obj) => 
     Number(obj.id) !== Number(searchId) 
     // && obj.item.toLowerCase() !== searchItem 
     // && obj.item2.toLowerCase() !== searchItem2
  );


  //Re-set to localstorage
 localStorage.setItem('itemsv2', JSON.stringify(itemsFromStorage));
 //const lastItem = data[data.length - 1];
 //console.log("asas",lastItem);
}

//clear all items from list
function clearItems() {
  if (confirm('Are you sure')) {
   while (itemList.firstChild) {
     itemList.removeChild(itemList.firstChild);
   }

   //Clear from Storage
   localStorage.removeItem('itemsv2');
  }

  // Resetting the hiddenIDNumber hidden text input back to value of 1 by calling the generateIdNumber() function
  hiddenIDNumber.value = generateIdNumber();

  checkUI();
}

//filter items on the list
function filterItems(e) {
  const items = itemList.querySelectorAll('li');
  const text = e.target.value.toLowerCase();

  items.forEach((item) => {
    const itemName = item.firstChild.textContent.toLowerCase();

    if (itemName.indexOf(text) != -1) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }

 }); 
}

//Check the updated UI
function checkUI() {
  const items = itemList.querySelectorAll('li');
  if (items.length === 0) {
    clearBtn.style.display = 'none';
    itemFilter.style.display = 'none';
  } else {
    clearBtn.style.display = 'block';
    itemFilter.style.display = 'block';
  }
}


//function deleteLocaltorage {
  //localStorage.clear();
//}
//test lang


/*
function createButton(classes1) {
  const button = document.createElement('button');
  button.className = classes1;
  const icon = createIcon('fa-solid fa-xmark');
  button.appendChild(icon);
  return button;
}

function createIcon(classes) {
  const icon = document.createElement('i');
  icon.className = classes;
  return icon;
}
*/

// Initialize app
function init() {
// Event Listeners
itemForm.addEventListener('submit', onAddItemSubmit);
itemList.addEventListener('click', onClickItem);
clearBtn.addEventListener('click', clearItems);
itemFilter.addEventListener('input', filterItems);
document.addEventListener('DOMContentLoaded',displayItems);
document.addEventListener('DOMContentLoaded',hideEditButton);
editBtn.addEventListener('click', updateItem);

checkUI();
}

init();
