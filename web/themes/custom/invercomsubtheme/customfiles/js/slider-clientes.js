(function ($, Drupal, once) {
  Drupal.behaviors.clientesSlider = {
    attach: function (context, settings) {
      $(once('clientesSliderInit', '#content_clien_slider', context)).each(function () {
        var $slider = $(this);

        let url = 'api/clientes';
        
        fetch(url)
          .then(res => res.json())
          .then(dato => {
            let itemAcumClients = '';
            for (let index = 0; index < dato.length; index++) {
              itemAcumClients += dato[index].item;
            }

            // Si la API devuelve pocos elementos (menos de 5), Slick no clona bien por defecto.
            // Opcionalmente puedes duplicar los elementos en el string si necesitas forzar el loop con pocos registros:
            // if (dato.length > 0 && dato.length < 5) { itemAcumClients += itemAcumClients; }

            // 1. Desmontar si ya estaba inicializado
            if ($slider.hasClass('slick-initialized')) {
              $slider.slick('unslick');
            }

            // 2. Inyectar HTML
            $slider.html(itemAcumClients);

            // 3. Inicializar con Autoplay forzado y configuración de 5 en adelante
            $slider.slick({
              dots: false,
              infinite: true,
              autoplay: true,           // Auto start activo
              autoplaySpeed: 1500,      // Velocidad de transición automática
              pauseOnHover: true,       // Pausa al pasar el ratón (recomendado)
              arrows: false,
              accessibility: false,
              speed: 1000,
              slidesToShow: 5,          // Muestra 5 elementos en pantallas grandes
              slidesToScroll: 2,        // Se desplaza de 2 en 2
              responsive: [
                { 
                  breakpoint: 1500, 
                  settings: { slidesToShow: 5, slidesToScroll: 3, infinite: true } 
                },
                { 
                  breakpoint: 1200, 
                  settings: { slidesToShow: 3, slidesToScroll: 3, infinite: true } 
                },
                { 
                  breakpoint: 992, 
                  settings: { slidesToShow: 3, slidesToScroll: 1 } 
                },
                { 
                  breakpoint: 767, 
                  settings: { slidesToShow: 2, slidesToScroll: 1 } 
                },
                { 
                  breakpoint: 480, 
                  settings: { slidesToShow: 1, slidesToScroll: 1 } 
                }
              ]
            });
          })
          .catch(error => console.error("Error al cargar los clientes:", error));
      });
    }
  };
})(jQuery, Drupal, once);