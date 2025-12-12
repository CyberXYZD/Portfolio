var tablinks = document.getElementsByClassName('tab_links');
var tabcontents = document.getElementsByClassName('tab-content');

function opentab(tabname, event) {
    // 1. Remove active class from all Tab Buttons (The Switch)
    for (let tablink of tablinks) {
        tablink.classList.remove("active-link");
    }

    // 2. Hide all Tab Content
    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    // 3. Activate the clicked Tab Button (Visual Switch ON)
    event.currentTarget.classList.add("active-link");

    // 4. Show the corresponding Content
    document.getElementById(tabname).classList.add("active-tab");
}
