window.addEventListener('load', () => {
    let passed = 0;

    const runTest = (id, checkFn) => {
        const box = document.getElementById(id);
        try {
            if (checkFn()) {
                box.classList.add('pass');
                passed++;
            } else {
                box.classList.add('fail');
            }
        } catch (e) {
            console.error(`Error in ${id}:`, e);
            box.classList.add('fail');
        }
    };

    // 1. Background
    changeBg();
    runTest('q1', () => getComputedStyle(document.getElementById('bg-box')).backgroundColor === "rgb(240, 248, 255)"); // aliceblue

    // 2. Sum
    runTest('q2', () => {
        const res = sum(10, 20);
        document.getElementById('q2-out').innerText += res;
        return res === 30;
    });

    // 3. Button Text
    updateBtn();
    runTest('q3', () => document.getElementById('btn-text').innerText === "Loaded");

    // 4. Object ID
    runTest('q4', () => {
        const res = getUserID();
        document.getElementById('q4-out').innerText = res;
        return res === 55;
    });

    // 5. Remove Element
    trashElement();
    runTest('q5', () => document.getElementById('trash-me') === null);

    // 6. Create Paragraph
    addText();
    runTest('q6', () => {
        const p = document.getElementById('text-container').querySelector('p');
        return p && p.innerText === "Hello World";
    });

    // 7. Font Family
    setCourier();
    runTest('q7', () => {
        const font = getComputedStyle(document.getElementById('font-box')).fontFamily;
        return font.includes("Courier");
    });

    // 8. Greeting
    runTest('q8', () => {
        const res = greet("Morning");
        document.getElementById('q8-out').innerText = res;
        return res === "Good Morning";
    });

    // 9. Add Class
    makeActive();
    runTest('q9', () => document.getElementById('active-box').classList.contains('active'));

    // 10. Object Increment
    runTest('q10', () => {
        counter.inc();
        const res = counter.val;
        document.getElementById('q10-out').innerText = res;
        return res === 2; // Started at 1
    });

    // 11. Read Text
    runTest('q11', () => {
        const res = readTitle();
        document.getElementById('q11-out').innerText = res;
        return res === "11. Read Text";
    });

    // 12. Add List Item
    addLi();
    runTest('q12', () => document.getElementById('todo-list').children.length === 2);

    // 13. Data Attribute
    setAttr();
    runTest('q13', () => document.getElementById('data-box').getAttribute('data-status') === "saved");

    // 14. To Upper
    runTest('q14', () => {
        const res = toUpper("test");
        document.getElementById('q14-out').innerText = res;
        return res === "TEST";
    });

    // 15. Array Length
    runTest('q15', () => {
        const res = getLibraryCount();
        document.getElementById('q15-out').innerText = res;
        return res === 2;
    });

    // 16. Visibility
    hideVis();
    runTest('q16', () => getComputedStyle(document.getElementById('invisible-box')).visibility === "hidden");

    // 17. Border Radius
    makeCircle();
    runTest('q17', () => getComputedStyle(document.getElementById('circle-box')).borderRadius === "50%"); // Browser might convert to px, but usually 50% works in check if set directly

    // 18. Is Even
    runTest('q18', () => {
        const res = isEven(4);
        document.getElementById('q18-out').innerText = res;
        return res === true;
    });

    // 19. Prepend Text
    addPrefix();
    runTest('q19', () => document.getElementById('prefix-text').innerText.startsWith("Note:"));

    // 20. Update Role
    runTest('q20', () => {
        const res = updateRole();
        document.getElementById('q20-out').innerText = res;
        return res === "admin";
    });

    // 21. Remove Class
    cleanClass();
    runTest('q21', () => !document.getElementById('clean-box').classList.contains('dirty'));

    // 22. Abs Value
    runTest('q22', () => {
        const res = getAbs(-50);
        document.getElementById('q22-out').innerText = res;
        return res === 50;
    });

    // 23. First Child Color
    colorFirst();
    runTest('q23', () => {
        const span = document.getElementById('span-parent').querySelector('span');
        return getComputedStyle(span).color === "rgb(255, 0, 0)";
    });

    // 24. Tooltip
    addTooltip();
    runTest('q24', () => document.getElementById('tooltip-box').title === "Hovered!");

    // 25. Object Keys
    runTest('q25', () => {
        const res = getKeys();
        document.getElementById('q25-out').innerText = res;
        return Array.isArray(res) && res.includes('x') && res.includes('y');
    });

    // Update Score
    document.getElementById('pass-count').innerText = passed;
});