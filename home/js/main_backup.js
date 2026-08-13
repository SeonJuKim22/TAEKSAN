///////////////////////////////////////////////////////////
/* MAIN-VISUAL */
$(".visual-slick").on("init", function (event, slick) {
  $(".visual-slide").eq(0).addClass("visual-on");
});
$(".visual-slick").on("beforeChange", function (event, slick, currentSlide, nextSlide) {
    $(".visual-slide").removeClass("visual-on");
    $(".visual-slide").eq(nextSlide).addClass("visual-on");
  }
);
$(".visual-txt-slick").on("init", function (event, slick) {
  $(".visual-txt-slide").eq(0).addClass("visual-on");
});
$(".visual-txt-slick").on("beforeChange", function (event, slick, currentSlide, nextSlide) {
    $(".visual-txt-slide").removeClass("visual-on");
    $(".visual-txt-slide").eq(nextSlide).addClass("visual-on");
  }
);
$(".visual-slick").slick({
  asNavFor: '.visual-txt-slick',
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplaySpeed: 5000,
  speed: 800,
  autoplay: true,
  arrows: false,
  fade: true,
  pauseOnHover: false,
  pauseOnFocus: false,
});
$(".visual-txt-slick").slick({
  asNavFor: '.visual-slick',
  slidesToShow: 1,
  slidesToScroll: 1,
  adaptiveHeight: true,
  speed: 800,
  fade: true,
  arrows: false,
  dots: true,
  appendDots: $(".visual-dot"),
  pauseOnHover: false,
  pauseOnFocus: false,
});
/* MAIN-VISUAL */
///////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////
/* LIBRARY */
Splitting();

AOS.init({
  easing: "ease-out-quad",
  duration: 800,
  once: true,
});
/* LIBRARY */
///////////////////////////////////////////////////////////