const toggleChatboxBtn = document.querySelector(".js-chatbox-toggle");
const chatbox = document.querySelector(".js-chatbox");
const chatboxMsgDisplay = document.querySelector(".js-chatbox-display");
const chatboxForm = document.querySelector(".js-chatbox-form");

// Use to create chat bubble when user submits text
// Appends to display
const createChatBubble = (input) => {
  const chatSection = document.createElement("p");
  chatSection.textContent = input;
  chatSection.classList.add("chatbox__display-chat");

  chatboxMsgDisplay.appendChild(chatSection);
};

// Toggle the visibility of the chatbox element when clicked
// And change the icon depending on visibility
toggleChatboxBtn.addEventListener("click", () => {
  chatbox.classList.toggle("chatbox--is-visible");
});

//   if (chatbox.classList.contains("chatbox--is-visible")) {
//     toggleChatboxBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
//   } else {
//     toggleChatboxBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
//   }
//

// Form input using method createChatBubble
// To append any user message to display
chatboxForm.addEventListener("submit", (e) => {
  const chatInput = document.querySelector(".js-chatbox-input").value;

  createChatBubble(chatInput);

  e.preventDefault();
  chatboxForm.reset();
});

const button = document.querySelector(".scroll-btn");

// const displayButton = () => {
//   window.addEventListener("scroll", () => {
//     console.log(window.scrollY);

//     if (window.scrollY > 100) {
//       button.style.display = "block";
//     } else {
//       button.style.display = "none";
//     }
//   });
// };

const scrollToTop = () => {
  button.addEventListener("click", () => {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    console.log(event);
  });
};

// displayButton();
scrollToTop();

// top-recuriter-slider start
$(".top-recuriter-slider").slick({
  dots: false,
  arrows: false,
  infinite: true,
  autoplay: true,
  // speed: 300,
  slidesToShow: 5,
  slidesToScroll: 1,
  speed: 6000,
  autoplaySpeed: 1,
  autoplay: true,
  cssEase: "linear",
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
});

// top-recuriter-slider end

// category-slider  start
$(".category-slider").slick({
  dots: false,
  arrows: true,
  infinite: true,
  speed: 300,
  autoplay: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  // cssEase: "linear",
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

// category-slider end

// product slider jas start

$(".slider-for").slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: ".slider-nav",
});
$(".slider-nav").slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  asNavFor: ".slider-for",
  dots: true,
  centerMode: true,
  focusOnSelect: true,
});
// product slider jas end

// simple slick slider start
$(".regular").slick({
  dots: true,
  infinite: true,
  speed: 300,
  autoplay: true,
  slidesToShow: 3,
  slidesToScroll: 3,
});

// simple slick slider end

// wow animation js

$(function () {
  new WOW().init();
});

// responsive menu js

$(function () {
  $("#menu").slicknav();
});

// slick slider in tabs js start

function openCity(evt, cityName) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace("active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += "active";
}

// slick slider in tabs js end

// search button js

(function ($) {
  $.fn.searchBox = function (ev) {
    var $searchEl = $(".search-elem");
    var $placeHolder = $(".placeholder");
    var $sField = $("#search-field");

    if (ev === "open") {
      $searchEl.addClass("search-open");
    }

    if (ev === "close") {
      $searchEl.removeClass("search-open"),
        $placeHolder.removeClass("move-up"),
        $sField.val("");
    }

    var moveText = function () {
      $placeHolder.addClass("move-up");
    };

    $sField.focus(moveText);
    $placeHolder.on("click", moveText);

    $(".submit").prop("disabled", true);
    $("#search-field").keyup(function () {
      if ($(this).val() != "") {
        $(".submit").prop("disabled", false);
      }
    });
  };
})(jQuery);

$(".search-btn").on("click", function (e) {
  $(this).searchBox("open");
  e.preventDefault();
});

$(".close").on("click", function () {
  $(this).searchBox("close");
});

$(".live-chats").click(function () {
  $(".live-chats").toggleClass("live-chat-visible");
});
$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll >= 350) {
    $(".live-chats").css("display", "block");
  } else {
    $(".live-chats").css("display", "none");
  }
});

// const _PRG = document.getElementById("p"),
//   _OUT = document.querySelector("[for=p]"),
//   K = 5,
//   TMAX = K * _PRG.value;

// function load(t = 0) {
//   if (t <= TMAX) {
//     if (t % K === 0) _OUT.value = _PRG.value = t / K;
//     requestAnimationFrame(load.bind(this, t + (Math.random() > -2)));
//   }
// }

// load();

// var str = location.href.toLowerCase();
// $("#menu>li>a").each(function () {
//   if (str.indexOf(this.href.toLowerCase()) > -1) {
//     $("#menu li.active").removeClass("active");
//     $(this).parent().addClass("active");
//     console.log('asd')
//   }else{
//     $("#menu li.active").removeClass("active");
//   }
// });


