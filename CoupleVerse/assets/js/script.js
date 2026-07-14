console.log("Welcome to CoupleVerse 🌌");
const relationshipStart = new Date("2026-06-03T00:00:00");

function updateRelationshipCounter() {

    const currentDate = new Date();

    let years =
        currentDate.getFullYear() -
        relationshipStart.getFullYear();

    let months =
        currentDate.getMonth() -
        relationshipStart.getMonth();

    let days =
        currentDate.getDate() -
        relationshipStart.getDate();

    if (days < 0) {

        months--;

        const previousMonth =
            new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                0
            );

        days += previousMonth.getDate();
    }

    if (months < 0) {

        years--;

        months += 12;
    }

    const millisecondsPassed =
        currentDate - relationshipStart;

    const hours =
        Math.floor(
            millisecondsPassed /
            (1000 * 60 * 60)
        ) % 24;

    document.getElementById("years").textContent = years;

    document.getElementById("months").textContent = months;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;
}

updateRelationshipCounter();

setInterval(updateRelationshipCounter, 60000);
const enterButton = document.getElementById("enterButton");

enterButton.addEventListener("click", function () {

    document
        .getElementById("counter")
        .scrollIntoView({
            behavior:"smooth"
        });

});