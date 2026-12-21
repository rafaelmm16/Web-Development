$(function () {
  // 1. Seletores e estilos
  $("#btn-style-headings").on("click", function () {
    $(".heading-demo").css("color", "#34d399");
    $("#unic").css("color", "#60a5fa");
  });

  $("#btn-toggle-headings").on("click", function () {
    $(".heading-demo").slideToggle(250);
  });

  $("#btn-reset-headings").on("click", function () {
    $(".heading-demo").stop(true, true).show().css("color", "");
  });

  // 2. Encadeamento de animações
  $("#green").on("click", function () {
    $(".msg-item")
      .stop(true, true)
      .removeClass("highlight-purple")
      .addClass("highlight-green")
      .fadeOut(350)
      .delay(250)
      .fadeIn(400);
  });

  $("#purple").on("click", function () {
    $(".msg-item")
      .stop(true, true)
      .removeClass("highlight-green")
      .addClass("highlight-purple")
      .fadeOut(350)
      .delay(250)
      .fadeIn(400);
  });

  // 3. Slideshow corrigido (IDs únicos #img-1, #img-2, #img-3)
  $(".slide-link").on("click", function (e) {
    e.preventDefault();
    const target = $(this).data("target");

    $(".slide-link").removeClass("active");
    $(this).addClass("active");

    $(".slide-stage img").stop(true, true).hide();
    $(target).fadeIn(280);
  });
});
