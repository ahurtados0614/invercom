<?php

namespace Drupal\geolocation_provider\Plugin\GeolocationProvider;

use Drupal\Core\Url;
use Drupal\geolocation_provider\Plugin\GeolocationProviderPluginBase;

/**
 * Define the nominatim provider.
 *
 * @package Drupal\geolocation_provider\Plugin\GeolocationProvider
 *
 * @GeolocationProvider(
 *   id="nominatim_geolocation_provider",
 *   label=@Translation("Nominatim")
 * )
 */
class Nominatim extends GeolocationProviderPluginBase {

  /**
   * {@inheritdoc}
   */
  public function geolocation($data, $options = [], $to_array = FALSE) {

    $url = Url::fromUri('https://nominatim.openstreetmap.org/search', [
      'query' => array_merge([
        'q' => $data,
        'format' => 'geojson',
        'polygon' => 1,
      ], $options),
    ]);
    return $this->get($url->toString(), $to_array);
  }

  /**
   * {@inheritdoc}
   */
  public function reverse($latitude, $longitude, $to_array = FALSE) {
    $url = Url::fromUri('https://nominatim.openstreetmap.org/reverse?', [
      'query' => [
        'lat' => $latitude,
        'lon' => $longitude,
      ],
    ]);
    return $this->get($url->toString(), $to_array);
  }

  /**
   * Geolocation with a structured query.
   *
   * @param string $street
   *   The string for the street address.
   * @param string $postcode
   *   The string for the postal code.
   * @param string $city
   *   The string for the city.
   * @param array $options
   *   Query parameters options.
   * @param bool $to_array
   *   Set to TRUE to get the response as array instead of FeatureCollection.
   *
   * @return \Drupal\geolocation_provider\FeatureCollection|null
   *   A feature collection object or NULL.
   */
  public function geolocationStructured($street, $postcode, $city, $options = [], $to_array = FALSE) {
    $url = Url::fromUri('https://nominatim.openstreetmap.org/search', [
      'query' => array_merge([
        'street' => $street,
        'postcode' => $postcode,
        'city' => $city,
        'format' => 'geojson',
        'polygon' => 1,
      ], $options),
    ]);
    return $this->get($url->toString(), $to_array);
  }

}
