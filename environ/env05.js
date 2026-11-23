const buttonElement = document.getElementById('changeButton');

const backgrounds = [
    'backrooms.jpg',
    'gravityfalls.png',
    '9fe73002a8798b12e5468c84274ef7a4.jpg'
];

let currentBackground = 0;

buttonElement.addEventListener('click', function () {
    document.body.style.backgroundImage ="url('" + backgrounds[currentBackground] + "')";

    currentBackground = (currentBackground + 1) % backgrounds.length;
});


let environmentTitle = "Everfree Forest"
let environmentElements = ["Butterflies", "Rainbow Dash", "Twilight Sparkle"]

let following = false;

$("#title-button").click( function(){
    if ($("#environment-output").html() === "") {
        $("#environment-output").html(
            "<h2>" + environmentTitle + "</h2>"
        );
    } else {
        $("#environment-output").html("");
    }
});

$("#elements-button").click( function(){
    if ($("#environment-output").html() === "") {
        let output = "<ul>";

        environmentElements.forEach(function(element) {
            output += "<li>" + element + "</li>";
        });

        output += "</ul>";

        $("#environment-output").html(output);
    } else {
        $("#environment-output").html("");
    }
});

function change(){
    document.getElementById("text").style.display = "none";
}

$("#ts").hover(
    function () {
        $("#thought").stop(true, true).slideDown(300);
    },

    function () {
        $("#thought").stop(true, true).slideUp(300);
    }
);

$("#rd").hover(
    function () {
        $("#remark").stop(true, true).slideDown(300);
    },

    function () {
        $("#remark").stop(true, true).slideUp(300);
    }
);

$("#butterflies").hover(
    function () {
        $("#sigh").stop(true, true).slideDown(300);
    },

    function () {
        $("#sigh").stop(true, true).slideUp(300);
    }
);

$(document).keydown(function(event) {
    if (event.key === "" || event.code === "Space") {
        event.preventDefault();

        following = !following;
        $("#butterflies").toggleClass("following");
    }
});

$(document).mousemove(function (event) {
    if (following === true) {
        $("#butterflies").css({
            left: event.pageX - $("#scene").offset().left + 30,
            top: event.pageY - $("#scene").offset().top + 30
        })
    }
});
