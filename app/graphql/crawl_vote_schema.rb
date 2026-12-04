class CrawlVoteSchema < GraphQL::Schema
  mutation(Types::MutationType)
  query(Types::QueryType)

  use GraphQL::Execution::Next
  use GraphQL::Dataloader
end
