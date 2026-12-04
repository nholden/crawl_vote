module Types
  class CrawlSpotConnectionType < GraphQL::Types::Relay::BaseConnection

    edge_type(CrawlSpotEdgeType)

    field :are_fetched, Boolean, "Whether the app has attempted to fetch crawl spots from Google Places", null: false, resolve_each: true

    def self.are_fetched(object, context)
      object.parent.spots_fetched?
    end

  end
end
