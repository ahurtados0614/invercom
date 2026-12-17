(function (window) {
    'use strict';

    if (
        window.InvercomJQ &&
        typeof window.InvercomJQ.noConflict === 'function'
    ) {
        // Restauramos las referencias originales de Drupal.
        window.InvercomJQ.noConflict(true);

        console.log('Invercom: jQuery aislado correctamente.');
        console.log('Drupal jQuery:', window.jQuery.fn.jquery);
    }

})(window);