
(function ($) {
    'use strict';

    /**
     * Plugin para comprobar si un elemento está visible
     * dentro del viewport del navegador.
     */

    $.fn.visible = function (partial) {

        var $t = $(this),
            $w = $(window),
            viewTop = $w.scrollTop(),
            viewBottom = viewTop + $w.height(),
            _top = $t.offset().top,
            _bottom = _top + $t.height(),
            compareTop = partial === true ? _bottom : _top,
            compareBottom = partial === true ? _top : _bottom;

        return (
            compareBottom <= viewBottom &&
            compareTop >= viewTop
        );
    };

    // Animación de testimonios.
    $(window).on('scroll.invercomTestimonials', function () {

        $(
            ".testimonial-author .author-one, " +
            ".testimonial-author .author-two, " +
            ".testimonial-author .author-three, " +
            ".testimonial-author .author-four, " +
            ".testimonial-author .author-five, " +
            ".testimonial-avatar .avatar-one, " +
            ".testimonial-avatar .avatar-two, " +
            ".testimonial-avatar .avatar-three, " +
            ".testimonial-avatar .avatar-four, " +
            ".testimonial-avatar .avatar-five, " +
            ".testimonial-avatar .avatar-six"
        ).each(function (i, el) {

            var $el = $(el);

            if ($el.visible(true)) {
                $el.addClass('now-in-view');
            } else {
                $el.removeClass('now-in-view');
            }

        });

    });

})(window.InvercomJQ);
