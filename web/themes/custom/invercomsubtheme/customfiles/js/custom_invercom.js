document.addEventListener("DOMContentLoaded", function () {
    itemMainSlider();
    itemServicesSlider();
});

function itemMainSlider() {
    let url = '/api/main-slider';

    fetch(url)
        .then(res => res.json())
        .then(dato => {
            if (!dato || dato.length === 0) return;

            let itemsAcum = '<div class="slider-active" style="background: #141b22;">';

            for (let index = 0; index < dato.length; index++) {
                const element = dato[index];

                // 1. Decodificamos las entidades HTML de forma segura
                function decodeHtml(html) {
                    let txt = document.createElement("textarea");
                    txt.innerHTML = html;
                    return txt.value;
                }

                let decodedHtml = decodeHtml(element.item);

                // 2. Parseamos el HTML decodificado
                let parser = new DOMParser();
                let doc = parser.parseFromString(decodedHtml, 'text/html');

                // 3. Buscamos el <span> e insertamos la imagen decorativa dentro de él
                let spans = doc.querySelectorAll('span');
                spans.forEach(span => {
                    let img = document.createElement('img');
                    img.src = '/themes/custom/invercomsubtheme/img/slider/line-s.png';
                    img.alt = 'icon01';
                    span.appendChild(img);
                });

                // 4. Limpiamos etiquetas <p> innecesarias dentro del h2
                let h2Elements = doc.querySelectorAll('h2');
                h2Elements.forEach(h2 => {
                    let innerP = h2.querySelector('p');
                    if (innerP) {
                        h2.innerHTML = innerP.innerHTML;
                    }
                });

                let itemHtmlModificado = doc.body.innerHTML;

                // 5. Construimos el slide individual
                itemsAcum += `<div class="single-slider slider-bg d-flex align-items-center" style="background-image: url('${element.imagen}'); background-size: cover;">`;
                itemsAcum += itemHtmlModificado;
                itemsAcum += '</div>';
            }
            itemsAcum += '</div>';

            // Inyectamos dentro del contenedor seguro
            const container = document.getElementById("home");
            if (container) {
                container.innerHTML = itemsAcum;

                // Inicializamos Slick usando el jQuery nativo de Drupal y verificando que el método exista
                setTimeout(function () {
                    const $invercom = window.InvercomJQ;

                    if ($invercom && typeof $invercom.fn.slick === 'function' && $invercom('.slider-active').length) {
                        $invercom('.slider-active').not('.slick-initialized').slick({
                            dots: false,
                            infinite: true,
                            speed: 1000,
                            autoplay: true,
                            fade: true,
                            arrows: true,
                            prevArrow: '<button type="button" class="slick-prev slick-arrow"><i class="fa fa-angle-left"></i></button>',
                            nextArrow: '<button type="button" class="slick-next slick-arrow"><i class="fa fa-angle-right"></i></button>',
                            responsive: [
                                {
                                    breakpoint: 768,
                                    settings: {
                                        arrows: false,
                                        dots: false
                                    }
                                }
                            ]
                        });
                    } else {
                        console.warn('Slick Slider aún no está cargado o el objeto jQuery no está disponible.');
                    }
                }, 200);
            }
        })
        .catch(error => console.error('Error cargando el slider:', error));
}
//menu principal
(function ($, Drupal) {
    "use strict";

    Drupal.behaviors.invercomGeneralBehavior = {
        attach: function (context, settings) {

            // Inicialización estricta de MeanMenu (Solo si no ha sido inicializado en la página)
            if (typeof $.fn.meanmenu === 'function') {
                if ($('.mean-container').length === 0) {
                    $('#mobile-menu', context).not('.mean-processed').addClass('mean-processed').meanmenu({
                        meanMenuContainer: '.mobile-menu',
                        meanScreenWidth: "992"
                    });
                }
            }

            // Sticky Header seguro
            $(window).off('scroll.sticky').on('scroll.sticky', function () {
                var scroll = $(window).scrollTop();
                if (scroll < 200) {
                    $("#header-sticky").removeClass("sticky-menu");
                } else {
                    $("#header-sticky").addClass("sticky-menu");
                }
            });

            // Offcanvas menu triggers
            $(".menu-tigger", context).not('.tigger-processed').addClass('tigger-processed').on("click", function () {
                $(".offcanvas-menu, .offcanvas-overly").addClass("active");
                return false;
            });

            $(".menu-close, .offcanvas-overly", context).not('.close-processed').addClass('close-processed').on("click", function () {
                $(".offcanvas-menu, .offcanvas-overly").removeClass("active");
            });

        }
    };

})(jQuery, Drupal);

function itemServicesSlider() {
    let url = '/api/slider-services';

    fetch(url)
        .then(res => res.json())
        .then(dato => {
            if (!dato || dato.length === 0) return;

            // Construimos los elementos del slider manteniendo la clase class-active en el row
            let itemsAcum = '<div class="row justify-content-center align-items-center class-active">';

            for (let index = 0; index < dato.length; index++) {
                itemsAcum += dato[index].item;
            }
            itemsAcum += '</div>';

            const container = document.getElementById("services_area");
            if (container) {
                // Reemplazamos o limpiamos el contenedor para evitar duplicidades
                container.innerHTML = `
                    <div class="row justify-content-center align-items-center">
                        <div class="col-lg-6">
                            <div class="section-title center-align mb-50 wow fadeInDown animated" data-animation="fadeInDown" data-delay=".4s">
                                <h5><i class="fa-light fa-invercom-windows"></i> Conócenos</h5>
                                <h2>Construimos <span>confianza</span>, impulsamos proyectos.</h2>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="section-title center-align mb-50 wow fadeInDown animated" data-animation="fadeInDown" data-delay=".4s">
                                <p>
                                   En INVERCOM (Inversiones Comerciales) desarrollamos soluciones integrales en obras civiles y alquiler de maquinaria amarilla, acompañando cada proyecto desde su planificación hasta su ejecución y entrega final. Nos distinguimos por nuestro compromiso, rigor técnico y altos estándares de calidad, garantizando una gestión eficiente de los recursos y el cumplimiento de los cronogramas establecidos. Trabajamos para ofrecer soluciones confiables, optimizar los procesos constructivos y generar valor en cada proyecto, contribuyendo al crecimiento y desarrollo de nuestros clientes.
                                </p>
                            </div>
                        </div>
                    </div>
                    ${itemsAcum}
                `;

                // Inicializamos Slick con un pequeño respiro de tiempo asegurando que el DOM absorba los elementos
                setTimeout(function () {
                    const $invercom = window.InvercomJQ;

                    if ($invercom && typeof $invercom.fn.slick === 'function' && $invercom('.class-active').length) {
                        $invercom('.class-active').not('.slick-initialized').slick({
                            dots: false,
                            infinite: true,
                            speed: 1000,
                            autoplay: true,
                            arrows: true,
                            slidesToShow: 4,
                            slidesToScroll: 1,
                            prevArrow: '<button type="button" class="slick-prev slick-arrow"><i class="fa fa-angle-left"></i></button>',
                            nextArrow: '<button type="button" class="slick-next slick-arrow"><i class="fa fa-angle-right"></i></button>',
                            responsive: [
                                {
                                    breakpoint: 1200,
                                    settings: { slidesToShow: 3, slidesToScroll: 1 }
                                },
                                {
                                    breakpoint: 992,
                                    settings: { slidesToShow: 2, slidesToScroll: 1 }
                                },
                                {
                                    breakpoint: 768,
                                    settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false }
                                }
                            ]
                        });
                    } else {
                        console.warn('Slick Slider para servicios aún no está disponible.');
                    }
                }, 200);
            }
        })
        .catch(error => console.error('Error cargando el slider de servicios:', error));
}