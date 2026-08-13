load([".sub-visual", ".sub-tab"], () => {

  ///////////////////////////////////////////////////////////
  /* SUB-TAB */
  const $subTab = $(".sub-tab"),
    $subTabList = $(".sub-tab-list");
  $body.on("click", function (e) {
    if ($(e.target).closest(".sub-tab-btn").length) {
      $subTab.toggleClass("is-active");
      $subTabList.stop().slideToggle();
    } else if ($subTab.hasClass("is-active")) {
      $subTab.removeClass("is-active");
      $subTabList.stop().slideUp();
    }
  });
  $(window).on("resize", function () {
    if (window.innerWidth > 768) {
      $subTabList.show();
    } else {
      if ($subTab.hasClass("is-active")) {
        $subTabList.show();
      } else {
        $subTabList.hide();
      }
    }
  });
  /* SUB-TAB */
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
  
});
