export const umlClass=`classDiagram
  class Order {
    +add(item)
    +total() int
  }
  class LineItem {
    +int sku
    +int quantity
    +int price
  }
  class OrderService {
    +placeOrder()
  }
  class Repository {
    <<interface>>
    +save(order)
  }
  Order "1" *-- "0..*" LineItem : owns
  OrderService --> Repository : uses
  OrderService --> Order : creates`;
export const umlSequence=`sequenceDiagram
  actor Customer
  participant Service as Order Service
  participant Repo as Order Repository
  participant Payment as Payment Adapter
  Customer->>Service: Place order
  Service->>Repo: Save pending order
  Service->>Payment: Authorize with key
  alt Authorized
    Payment-->>Service: Accepted
    Service->>Repo: Confirm order
    Service-->>Customer: Order confirmation
  else Declined
    Payment-->>Service: Declined
    Service->>Repo: Mark payment failed
    Service-->>Customer: Payment unsuccessful
  end`;
