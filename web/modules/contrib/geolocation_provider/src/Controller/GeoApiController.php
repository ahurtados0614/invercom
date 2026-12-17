<?php

namespace Drupal\geolocation_provider\Controller;

use Drupal\Core\Controller\ControllerBase;
use GuzzleHttp\ClientInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Serializer\Serializer;

/**
 * Controller for fetching geo API data.
 */
class GeoApiController extends ControllerBase {

  /**
   * The HTTP client.
   *
   * @var \GuzzleHttp\ClientInterface
   */
  protected $httpClient;

  /**
   * The serializer service.
   *
   * @var \Symfony\Component\Serializer\Serializer
   */
  protected $serializer;

  /**
   * Constructs a GeoApiController object.
   *
   * @param \GuzzleHttp\ClientInterface $http_client
   *   The HTTP client.
   * @param \Symfony\Component\Serializer\Serializer $serializer
   *   The Serializer to turn object into JSON and vice versa.
   */
  public function __construct(ClientInterface $http_client, Serializer $serializer) {
    $this->httpClient = $http_client;
    $this->serializer = $serializer;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('http_client'),
      $container->get('serializer')
    );
  }

  /**
   * Fetches department information from the French government geo API.
   *
   * @param string $depCode
   *   The department code (e.g., "38").
   *
   * @return \Symfony\Component\HttpFoundation\JsonResponse
   *   JSON response with department data.
   */
  public function getDepartmentInfo($depCode) {
    $response = $this->httpClient->get("https://geo.api.gouv.fr/departements/{$depCode}?fields=nom");

    $data = $this->serializer->decode($response->getBody(), 'json');

    return new JsonResponse($data);
  }

}
