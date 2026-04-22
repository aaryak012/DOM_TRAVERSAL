// 1. Set background of #bg-box to "aliceblue"
function changeBg() {
    document.getElementById('bg-box').style.backgroundColor = "aliceblue";
}

// 2. Arrow function sum(a, b)
const sum = (a, b) => {
    return a + b;
};

// 3. Change text of #btn-text to "Loaded"
function updateBtn() {
    document.getElementById('btn-text').innerText = "Loaded";
}

// 4. Object user with id: 55, return id
function getUserID() {
    const user = {
        id: 55
    };
    return user.id;
}

// 5. Remove #trash-me from DOM
function trashElement() {
    const el = document.getElementById('trash-me');
    if (el) el.remove();
}

// 6. Append <p>Hello World</p> to #text-container
function addText() {
    const p = document.createElement('p');
    p.innerText = "Hello World";
    document.getElementById('text-container').appendChild(p);
}

// 7. Change font-family of #font-box to "Courier New"
function setCourier() {
    document.getElementById('font-box').style.fontFamily = "Courier New";
}

// 8. Arrow function greet(time) -> "Good [time]"
const greet = (time) => {
    return `Good ${time}`;
};

// 9. Add class "active" to #active-box
function makeActive() {
    document.getElementById('active-box').classList.add('active');
}

// 10. Object counter, method inc()
const counter = {
    val: 1,
    inc() {
        this.val++;
    }
};

// 11. Return text content of h3 inside #q11
function readTitle() {
    const container = document.getElementById('q11');
    const title = container.querySelector('h3');
    return title.innerText;
}

// 12. Append <li>Done</li> to #todo-list
function addLi() {
    const li = document.createElement('li');
    li.innerText = "Done";
    document.getElementById('todo-list').appendChild(li);
}

// 13. Set data-status="saved" on #data-box
function setAttr() {
    document.getElementById('data-box').setAttribute('data-status', 'saved');
}

// 14. Arrow function toUpper(str)
const toUpper = (str) => {
    return str.toUpperCase();
};

// 15. Object library, array books, return length
function getLibraryCount() {
    const library = {
        books: ["A", "B"]
    };
    return library.books.length;
}

// 16. Set visibility of #invisible-box to "hidden"
function hideVis() {
    document.getElementById('invisible-box').style.visibility = "hidden";
}

// 17. Set border-radius of #circle-box to "50%"
function makeCircle() {
    document.getElementById('circle-box').style.borderRadius = "50%";
}

// 18. Arrow function isEven(n)
const isEven = (n) => {
    return n % 2 === 0;
};

// 19. Prepend "Note: " to #prefix-text
function addPrefix() {
    const el = document.getElementById('prefix-text');
    el.innerText = "Note: " + el.innerText;
}

// 20. Object profile, update role to "admin"
function updateRole() {
    const profile = { role: "guest" };
    profile.role = "admin";
    return profile.role;
}

// 21. Remove class "dirty" from #clean-box
function cleanClass() {
    document.getElementById('clean-box').classList.remove('dirty');
}

// 22. Arrow function getAbs(n)
const getAbs = (n) => {
    return Math.abs(n);
};

// 23. Color first child span of #span-parent to "red"
function colorFirst() {
    const parent = document.getElementById('span-parent');
    // querySelector selects the first match
    parent.querySelector('span').style.color = "red";
}

// 24. Set title attribute of #tooltip-box to "Hovered!"
function addTooltip() {
    document.getElementById('tooltip-box').title = "Hovered!";
}

// 25. Return Object.keys() of {x:1, y:2}
function getKeys() {
    const data = { x: 1, y: 2 };
    return Object.keys(data);
}