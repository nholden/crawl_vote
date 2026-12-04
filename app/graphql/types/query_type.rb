module Types
  class QueryType < Types::BaseObject

    field :crawl, CrawlType, null: true, resolve_static: true do
      description "Find a Crawl by token"
      argument :token, String, required: true
    end

    def self.crawl(context, token:)
      Crawl.find_by_token(token)
    end

  end
end
