window.onload = function () {
    $("#tema").click(function () {
        alert("gola")
        $("body").toggleClass("modo-gala");

    });
    $(".equipos>h2").click(function () {
        $(this).next(".contenido").slideToggle(300);
    })
    $("video").click(function () {
        alert("Cargando previa del partido...");
    })
    $("img").dblclick(function () {
        let inf = "La extension de la foto grafia es: ";
        alert($(this).attr("src").slice(18, 25));
    })
    $("header>h1").mouseenter(function () {
        $(this).css("color", "red");
    })
    $("header>h1").mouseleave(function () {
        $(this).css("color", "");
    })
    $("#def1").click(function () {
        definir(1);
    })
    $("#def2").click(function () {
        definir(2);
    })
    $("#defF").click(function () {
        definir(3);
    })
    $("#rest1").click(function () {
        resultado(1);
    })
    $("#rest2").click(function () {
        resultado(2);
    })
    $("#restF").click(function () {
        resultado(3);
    })
    $("#act1").click(function () {
        $("#equipo1").text($("#text").val());
    })
    $("#campeon").click(function () {

        let info = "CAMPEOOOON: " + $("#text").val();
        $("#proximoCampeon").text(info);
    })

}
//Funcion de definicion de los partidos
function definir(objetivo) {
    let pedroSanxhez = $("#text").val();

    switch (objetivo) {
        case 1:
            $("#primero>b").text(pedroSanxhez);
            break;
        case 2:
            $("#segundo>b").text(pedroSanxhez);
            break;
        case 3:
            $("#final>b").text(pedroSanxhez);
            break;
    }
}
function resultado(objetivo) {
    let pedroSanxhez = $("#text").val();

    switch (objetivo) {
        case 1:
            $("#primero").append(pedroSanxhez);
            break;
        case 2:
            $("#segundo").append(pedroSanxhez);
            break;
        case 3:
            $("#final").append(pedroSanxhez);
            break;
    }

}

