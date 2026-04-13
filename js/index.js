$(function () {
  let total = $(".images li").length;

  let i = 0;
  let stop;

  fade();
  start();
  function fade() {
    $(".images li").removeClass("zoom").stop(true, true).fadeOut();
    $(".images li").eq(i).fadeIn();

    setTimeout(function () {
      $(".images li").eq(i).addClass("zoom");
    }, 50);

    $("#visual .dots ul li").removeClass("on");
    $("#visual .dots ul li").eq(i).addClass("on");
  }

  function start() {
    stop = setInterval(function () {
      $(".leftarr").css({ color: "#fff" });
      $(".rightarr").css({ color: "#fff" });

      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      fade();
    }, 4000);
  }

  $(".play_wrap").on("click", function () {
    $(this).find(".pause").toggle();
    $(this).find(".play").toggle();
    $(this).toggleClass("active");

    if ($(this).find(".play").is(":visible")) {
      clearInterval(stop);
    } else {
      start();
    }
  });

  $(".rightarr").on("click", function () {
    $(this).css({ color: "green" });
    $(".leftarr").css({ color: "#fff" });
    i++;
    if (i == total) {
      i = 0;
    }
    fade();
  });

  $(".leftarr").on("click", function () {
    $(this).css({ color: "green" });
    $(".rightarr").css({ color: "#fff" });
    i--;
    if (i < 0) {
      i = total - 1;
    }
    fade();
  });

  let se = $("#visual .text").offset().top;
  let sc = false;

  let co02Start = false;
  let co02Stop;

  let co02End = $("#co02").offset().top + $("#co02").outerHeight() + 50;
  let nature = false;

  $(window).on("scroll", function () {
    let pos = $(this).scrollTop();

    if (pos >= se && !sc) {
      sc = true;
      let num01 = 0;
      let num02 = 50;
      let num03 = 100;

      let end01 = 350;
      let end02 = 207;
      let end03 = 206;

      let count = 0;
      let timer = setInterval(function () {
        count++;
        num01++;
        num02 += 2;
        num03 += 2;
        $(".text li:nth-child(1) span.product").text(num01);
        $(".text li:nth-child(2) span.trees").text(num02);
        $(".text li:nth-child(3) span.people").text(num03);

        if (count >= 100) {
          $(".text li:nth-child(1) span").text(end01);
          $(".text li:nth-child(2) span").text(end02);
          $(".text li:nth-child(3) span").text(end03);
          clearInterval(timer);
        }
      }, 20);
    }

    let vh = $(window).height();
    if (pos >= vh) {
      $("header").css({ "background-color": "#fff" });
      $("header").css({ color: "#000" });
    }

    if (pos >= 500) {
      $("#container #co01 .ul01 li img").addClass("move");
      $("#container #co01 .ul01 li .text").addClass("move");
    }

    if (pos >= 1200) {
      $("#container #co01 .ul02 li img").addClass("move");
      $("#container #co01 .ul02 li .text").addClass("move");
    }

    if (pos >= co02End && !nature) {
      nature = true;
      $(".nature span").addClass("on");
    }
  });

  if (window.innerWidth > 1199) {
    co02Stop = setInterval(function () {
      let moveW = $("#co02 .wrap .box ul:first-child").outerWidth(true);

      $("#co02 .wrap .box").animate(
        { "margin-left": -moveW },
        800,

        function () {
          $("#co02 .wrap .box ul:first-child").appendTo("#co02 .wrap .box");

          $("#co02 .wrap .box").css({ "margin-left": "0" });
        },
      );
    }, 4000);
  }

  $(".button").on("click", function () {
    let moveW = $("#co02 .wrap .box ul").outerWidth(true);
    $("#co02 .wrap .box")
      .stop(true, true) // 기존 애니메이션 제거
      .animate(
        {
          marginLeft: -moveW,
        },
        800,
        function () {
          $("#co02 .wrap .box ul:first-child").appendTo("#co02 .wrap .box");

          $("#co02 .wrap .box").css({
            marginLeft: 0,
          });
        },
      );
  });
});
