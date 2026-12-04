module Types
  class VoteConnectionType < GraphQL::Types::Relay::BaseConnection

    edge_type(VoteEdgeType)

    field :total_count, Integer, "How many votes the crawl spot has received", null: false, resolve_each: true

    def self.total_count(object, context)
      object.parent.votes_count
    end

    field :are_any_by_current_user, Boolean, "Whether the current user has voted for the crawl spot", null: true, resolve_each: true

    def self.are_any_by_current_user(object, context)
      object.items.where(user_uuid: context[:current_user_uuid]).any?
    end

  end
end
